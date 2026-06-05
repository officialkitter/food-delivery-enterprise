const { supabase, getMongoInstance } = require('../config/database');
const { evaluateDeliverySurcharge } = require('../utils/spatialMath');

// Great-Circle Spherical Trigonometry Constant Metrics
const EARTH_RADIUS_KM = 6371.0;

/**
 * Internal Mathematical Helper Utility
 * Calculates the absolute great-circle distance between two coordinate pairs.
 */
function calculateServerSideHaversine(lat1, lon1, lat2, lon2) {
  const toRadians = (degree) => (degree * Math.PI) / 180;
  
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
    
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

/**
 * Endpoint 4: Geofence Bounds Security Interceptor
 * Evaluates raw GPS parameters submitted by the client application against database vendor tables
 * to guarantee that orders are rejected instantly if delivery bounds are violated.
 */
exports.validateDeliveryBounds = async (req, res) => {
  try {
    const { userLocation, vendorId, computedDistanceKm } = req.body;

    if (!userLocation || !vendorId) {
      return res.status(400).json({ 
        success: false, 
        message: 'Incomplete coordinate parameter payload strings.' 
      });
    }

    const userLat = parseFloat(userLocation.latitude);
    const userLon = parseFloat(userLocation.longitude);

    // Fetch master geo-node specifications for the requested vendor line
    const { data: vendor, error: vendorErr } = await supabase
      .from('vendors')
      .select('id, name, latitude, longitude, delivery_radius_km')
      .eq('id', vendorId)
      .single();

    if (vendorErr || !vendor) {
      return res.status(404).json({ 
        success: false, 
        message: 'Target lookup failure: requested vendor node does not exist.' 
      });
    }

    const vendorLat = parseFloat(vendor.latitude);
    const vendorLon = parseFloat(vendor.longitude);
    const maxAllowedRadius = parseFloat(vendor.delivery_radius_km || 4.0);

    // Compute tamper-proof great-circle spherical distance metric on server instances
    const serverVerifiedDistance = calculateServerSideHaversine(userLat, userLon, vendorLat, vendorLon);

    // Enforce geofence limits and flag client spoofing attempts
    if (serverVerifiedDistance > maxAllowedRadius) {
      return res.status(403).json({
        success: false,
        message: 'Logistics Boundary Violation: user destination resides outside vendor delivery zone bounds.',
        serverVerifiedDistanceKm: parseFloat(serverVerifiedDistance.toFixed(2)),
        maxAllowedRadiusKm: maxAllowedRadius
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Geofence vector tracking match validated successfully.',
      serverVerifiedDistanceKm: parseFloat(serverVerifiedDistance.toFixed(2)),
      maxAllowedRadiusKm: maxAllowedRadius
    });

  } catch (err) {
    return res.status(500).json({ 
      success: false, 
      message: 'Internal spatial validation tracking handler malfunction exception.',
      error: err.message 
    });
  }
};
/**
 * Endpoint 5: Transaction Entry Gateway
 * Receives baskets, computes server-side Haversine validation tracking parameters,
 * writes transaction metrics to Supabase, and logs unformatted customization strings to MongoDB.
 */
exports.createOrder = async (req, res) => {
  try {
    const mongoDb = getMongoInstance();
    const { 
      userId, 
      vendorId, 
      items, 
      deliveryLat, 
      deliveryLon, 
      subtotalTZS, 
      activeTier, 
      deliveryMode, 
      selectedBatchSlot,
      paymentMethod,
      customizationDataString 
    } = req.body;

    if (!userId || !vendorId || !deliveryLat || !deliveryLon || !subtotalTZS) {
      return res.status(400).json({ success: false, message: 'Incomplete transaction submission bundle parameter logs.' });
    }

    const normalizedTier = activeTier === 'BASELINE' ? 'BASIC' : (activeTier || 'BASIC');

    const { data: vendor, error: vendorErr } = await supabase
      .from('vendors')
      .select('latitude, longitude')
      .eq('id', vendorId)
      .single();

    if (vendorErr || !vendor) {
      return res.status(404).json({ success: false, message: 'Logistics target lookup error: Vendor coordinate nodes not tracked inside database instances.' });
    }

    const geofence = evaluateDeliverySurcharge(
      parseFloat(vendor.latitude),
      parseFloat(vendor.longitude),
      parseFloat(deliveryLat),
      parseFloat(deliveryLon),
      normalizedTier,
      deliveryMode || 'BATCH_SLOT'
    );

    let riskSurchargeTZS = 0;
    
    // Core Risk Mitigation: Ensure ALL subscription accounts are exempt from the cash-on-delivery surcharge
    const isSubscriptionMember = ['PREMIUM', 'ELITE', 'GOLD', 'DIAMOND_ELITE', 'PRESIDENTIAL'].includes(normalizedTier);
    if (paymentMethod === 'CASH_ON_DELIVERY' && !isSubscriptionMember) {
      riskSurchargeTZS = 2500;
    }

    const validatedGrandTotal = parseFloat(subtotalTZS) + geofence.deliveryFeeTZS + riskSurchargeTZS;

    let mongoCustomizationRef = null;
    if (mongoDb && customizationDataString) {
      const mongoOutcome = await mongoDb.collection('order_customization_strings').insertOne({
        userId,
        customizationDataString,
        timestamp: new Date()
      });
      mongoCustomizationRef = mongoOutcome.insertedId;
    }

    // Maps transactional keys strictly to snake_case schema naming definitions
    const { data: order, error: orderErr } = await supabase
      .from('orders')
      .insert([
        {
          user_id: userId,
          vendor_id: vendorId,
          items_jsonb: items,
          subtotal_tzs: parseFloat(subtotalTZS),
          delivery_fee_tzs: geofence.deliveryFeeTZS,
          risk_surcharge_tzs: riskSurchargeTZS,
          grand_total_tzs: validatedGrandTotal,
          delivery_lat: parseFloat(deliveryLat),
          delivery_lon: parseFloat(deliveryLon),
          status: 'LEDGER_AUTHORIZED',
          delivery_mode: deliveryMode || 'BATCH_SLOT',
          selected_batch_slot_display: selectedBatchSlot || null,
          payment_method: paymentMethod || 'MOBILE_MONEY_MPESA',
          mongo_customization_ref: mongoCustomizationRef ? String(mongoCustomizationRef) : null
        }
      ])
      .select()
      .single();

    if (orderErr) throw orderErr;

    return res.status(201).json({ 
      success: true, 
      data: order, 
      distanceCalculatedKm: parseFloat(geofence.distance.toFixed(2)),
      mongoReferenceId: mongoCustomizationRef
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * Endpoint 6: Automated MNO STK Push Router Prompt
 * Simulates mobile payment prompts for M-Pesa, Tigo Pesa, and Airtel.
 */
exports.processStkPush = (req, res) => {
  const { phoneDigits, balance, networkProvider } = req.body;

  if (!phoneDigits || !balance || !networkProvider) {
    return res.status(400).json({ success: false, message: 'Incomplete ledger payment parameter logs.' });
  }

  console.log(`Broadcast packet safely routed to cellular provider: [${networkProvider}] for line +255${phoneDigits} totaling ${balance} TZS`);

  return res.status(200).json({
    success: true,
    transactionStatus: 'USSD_PUSH_DISPATCHED',
    brokerReference: `WS-MNO-${Math.floor(100000 + Math.random() * 900000)}`,
    mnoHandshakeTimestamp: new Date()
  });
};

/**
 * Endpoint 7: Post-Acceptance Time-Decay Refund Degradation Terminal
 */
exports.calculateCancelValuation = async (req, res) => {
  try {
    const { orderId, activeTier } = req.body;

    if (!orderId) {
      return res.status(400).json({ success: false, message: 'Target calculation error: Missing required order identification key.' });
    }

    const { data: order, error } = await supabase
      .from('orders')
      .select('subtotal_tzs, kitchen_accepted_at')
      .eq('id', orderId)
      .single();

    if (error || !order) {
      return res.status(404).json({ success: false, message: 'Order reference trace mismatch: Line not located across database instances.' });
    }

    if (!order.kitchen_accepted_at) {
      return res.status(200).json({ success: true, refundValueTZS: order.subtotal_tzs, percentage: 100, elapsedTimeMinutes: 0 });
    }

    const elapsedMinutes = (new Date() - new Date(order.kitchen_accepted_at)) / 1000 / 60;
    let refundPercentage = 100;
    const normalizedTier = activeTier === 'BASELINE' ? 'BASIC' : (activeTier || 'BASIC');

    if (['DIAMOND_ELITE', 'PRESIDENTIAL'].includes(normalizedTier)) {
      if (elapsedMinutes > 12) {
        refundPercentage = 50; 
      }
    } else {
      if (elapsedMinutes > 5) refundPercentage = 50;
      if (elapsedMinutes > 10) refundPercentage = 0; 
    }

    const computedRefund = (parseFloat(order.subtotal_tzs) * refundPercentage) / 100;

    return res.status(200).json({
      success: true,
      refundValueTZS: computedRefund,
      percentage: refundPercentage,
      elapsedTimeMinutes: Math.floor(elapsedMinutes)
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
