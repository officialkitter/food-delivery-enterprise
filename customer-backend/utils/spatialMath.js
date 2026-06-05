/**
 * Pure Spatial Mathematics utility function implementing the Haversine formula.
 * Evaluates delivery logistics surcharges based on distance parameters,
 * active subscription modifiers, and slot batch selections.
 */
const evaluateDeliverySurcharge = (lat1, lon1, lat2, lon2, activeTier, deliveryMode) => {
  const R = 6371; // Radius of the Earth in kilometers
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
    
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  // Protect calculations against baseline geometry boundary anomalies
  if (isNaN(distance) || distance < 0) {
    return { distance: 0, deliveryFeeTZS: 0 };
  }

  // Diamond Elite and Presidential Passes unlock unlimited absolute 0 TZS free shipping
  if (activeTier === 'DIAMOND_ELITE' || activeTier === 'PRESIDENTIAL') {
    return { distance, deliveryFeeTZS: 0 };
  }

  // Determine localized geofence threshold limit based on enterprise membership tier arrays
  let freeGeofenceThresholdKm = 1.5; 
  if (activeTier === 'PREMIUM') freeGeofenceThresholdKm = 2.0;
  if (activeTier === 'ELITE') freeGeofenceThresholdKm = 3.0;
  if (activeTier === 'GOLD') freeGeofenceThresholdKm = 5.0;

  // Scheduled Batch Interval Wave Delivery under specific geofence qualifies for 0 TZS shipping
  if (deliveryMode === 'BATCH_SLOT' && distance <= freeGeofenceThresholdKm) {
    return { distance, deliveryFeeTZS: 0 };
  }

  // On-Demand overrides or outside specific thresholds activate scaled distance tracking fees from meter zero
  const BASE_FEE_PER_KM_TZS = 1200;
  const SYSTEM_METER_ZERO_BASE_FEE_TZS = 1500;
  const baseShippingCost = SYSTEM_METER_ZERO_BASE_FEE_TZS + (distance * BASE_FEE_PER_KM_TZS);

  // Apply tiered operational discount multipliers on shipping overheads for on-demand overrides
  let discountModifier = 1.0;
  if (activeTier === 'PREMIUM') discountModifier = 0.90;
  if (activeTier === 'ELITE') discountModifier = 0.85; 
  if (activeTier === 'GOLD') discountModifier = 0.70;  

  const normalizedDeliveryFee = baseShippingCost * discountModifier;
  return { distance, deliveryFeeTZS: Math.ceil(normalizedDeliveryFee) };
};

module.exports = { evaluateDeliverySurcharge };
