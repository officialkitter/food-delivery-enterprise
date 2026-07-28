const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;
const HOST = '0.0.0.0'; // Essential for local Tanzanian mobile emulator network traffic routing

// Global Core Middleware Configuration
app.use(cors());
app.use(express.json());

// Initialize Master Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("Critical System Launch Fault: Missing environment targets inside .env file.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

// --- ENTERPRISE GEOSPATIAL HELPER LOGIC ---
// Implements the math-exact Haversine formula to compute absolute geographic distance in kilometers
function calculateHaversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's Radius in Kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// --- UNIVERSAL EXPO PUSH ENGINE DISPATCHER ---
async function sendPushNotification(targetUserId, title, body) {
  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('expo_push_token')
      .eq('id', targetUserId)
      .single();

    if (error || !user?.expo_push_token || user.expo_push_token.startsWith('dev-token')) {
      console.log(`Notification skipped: No hardware token recorded for account: ${targetUserId}`);
      return;
    }

    await fetch('https://exp.host', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Accept-encoding': 'gzip, deflate',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        to: user.expo_push_token,
        sound: 'default',
        title: title,
        body: body,
      }),
    });
  } catch (err) {
    console.error("Internal Push gateway connection failure:", err.message);
  }
}

// --- SYSTEM DIAGNOSTIC ROUTE CORES ---
app.get('/', (req, res) => {
  res.json({ status: "operational", network: "Tanzania National Grid Gateway", active_port: PORT });
});

// --- CORE SYSTEM USER SETTINGS & AUTHENTICATION ENDPOINTS ---

// 1. User Sign Up Routing Engine
app.post('/api/auth/signup', async (req, res) => {
  const { email, password, fullName, preferredLanguage, preferredCurrency } = req.body;
  
  if (!email || !password || !fullName) {
    return res.status(400).json({ error: "Missing required profile parameters." });
  }

  try {
    const { data: authData, error: authError } = await supabase.auth.signUp({ email, password });
    if (authError) throw authError;

    if (authData?.user) {
      const { error: profileError } = await supabase
        .from('users')
        .insert([{ 
          id: authData.user.id, 
          email, 
          full_name: fullName,
          preferred_language: preferredLanguage || 'sw',
          preferred_currency: preferredCurrency || 'TZS'
        }]);

      if (profileError) throw profileError;
    }

    res.status(201).json({ message: "Registration successful!", userId: authData.user?.id });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 2. User Sign In Routing Engine
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: "Credentials inputs required." });

  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;

    const { data: profile } = await supabase
      .from('users')
      .select('role, full_name, preferred_language, preferred_currency')
      .eq('id', data.user.id)
      .single();

    res.json({
      message: "Login verified successfully",
      token: data.session.access_token,
      user: {
        id: data.user.id,
        email: data.user.email,
        role: profile ? profile.role : 'customer',
        fullName: profile ? profile.full_name : '',
        language: profile ? profile.preferred_language : 'sw',
        currency: profile ? profile.preferred_currency : 'TZS'
      }
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 3. Update Language & Currency Dynamic Settings on-the-fly
app.patch('/api/user/settings', async (req, res) => {
  const { userId, language, currency } = req.body;
  if (!userId) return res.status(400).json({ error: "Missing identity reference userId." });

  try {
    const updates = {};
    if (language) updates.preferred_language = language;
    if (currency) updates.preferred_currency = currency;

    const { error } = await supabase.from('users').update(updates).eq('id', userId);
    if (error) throw error;

    res.json({ success: true, message: "Localization preferences synchronized successfully." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- MENU, LOCALIZATION, & cart MANAGEMENT ENDPOINTS ---

// 4. Fetch Multi-Lingual Balanced Market Catalog Lists
app.get('/api/menu', async (req, res) => {
  try {
    const { data: items, error } = await supabase
      .from('menu_items')
      .select('*, vendors(name, latitude, longitude)')
      .eq('is_available', true);

    if (error) throw error;
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. Add Customised Custom Recipe Items into Basket Card Sheets
app.post('/api/cart/add', async (req, res) => {
  const { userId, menuItemId, quantity, customModifications, chefInstructions } = req.body;
  if (!userId || !menuItemId) return res.status(400).json({ error: "Missing relational transaction references." });

  try {
    const { data, error } = await supabase
      .from('cart_items')
      .upsert({
        user_id: userId,
        menu_item_id: menuItemId,
        quantity: quantity || 1,
        custom_modifications: customModifications || [], // Stores optional array filters like ["no_salt"]
        chef_instructions: chefInstructions || "" // Personal customization specifications text field
      }, { onConflict: 'user_id,menu_item_id' })
      .select();

    if (error) throw error;
    res.json({ message: "Basket synchronized safely.", data });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 6. Pull active contents from user shopping basket Joined with Localization price keys
app.get('/api/cart/:userId', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('cart_items')
      .select(`id, quantity, custom_modifications, chef_instructions, menu_items (id, name_en, name_sw, price_tzs, price_usd, image_url, vendor_id)`)
      .eq('user_id', req.params.userId);

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 7. Delete Item from Shopping cart
app.delete('/api/cart/remove/:cartItemId', async (req, res) => {
  try {
    const { error } = await supabase.from('cart_items').delete().eq('id', req.params.cartItemId);
    if (error) throw error;
    res.json({ success: true, message: "Item cleared from basket ledger." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- ORDERS PIPELINE WITH GEOLOCATION DISTANCE LOGISTICS FEES ---

// 8. Place Order Checkout Engine (Haversine 1.5km Surcharge Calculator Rule)
app.post('/api/orders/checkout', async (req, res) => {
  const { userId, deliveryAddress, customerLat, customerLon } = req.body;
  if (!userId || !deliveryAddress || !customerLat || !customerLon) {
    return res.status(400).json({ error: "Missing required checkout parameters or physical positions." });
  }

  try {
    // Fetch active cart and item reference details
    const { data: cartItems, error: cartError } = await supabase
      .from('cart_items')
      .select(`quantity, custom_modifications, chef_instructions, menu_items (id, price_tzs, price_usd, vendor_id, vendors(id, latitude, longitude, base_free_radius_km, owner_id))`)
      .eq('user_id', userId);

    if (cartError || !cartItems || cartItems.length === 0) {
      return res.status(400).json({ error: "Shopping basket is completely empty." });
    }

    const firstProduct = cartItems[0].menu_items;
    const activeVendor = firstProduct.vendors;

    // A. CALCULATE DYNAMIC LOGISTICS DELIVERY SURCHARGES GEOMETRY
    const distanceKM = calculateHaversineDistance(customerLat, customerLon, activeVendor.latitude, activeVendor.longitude);
    
    let deliveryFeeTZS = 0;
    let deliveryFeeUSD = 0;
    
    const freeRadiusLimit = activeVendor.base_free_radius_km || 1.5;

    if (distanceKM > freeRadiusLimit) {
      const excessKM = distanceKM - freeRadiusLimit;
      // Tanzanian Tariff Rule: TSh 2,500 base per excess kilometer, or roughly $1.00 USD
      deliveryFeeTZS = excessKM * 2500;
      deliveryFeeUSD = excessKM * 1.00;
    }

    // B. COMPUTE MEAL TOTAL BASE VALUES
    let subtotalTZS = 0;
    let subtotalUSD = 0;

    cartItems.forEach(item => {
      subtotalTZS += (item.menu_items.price_tzs * item.quantity);
      subtotalUSD += (item.menu_items.price_usd * item.quantity);
    });

    const totalTZS = subtotalTZS + deliveryFeeTZS;
    const totalUSD = subtotalUSD + deliveryFeeUSD;

    // C. INSERT RECORD INTO PRIMARY SYSTEM ORDERS LEDGER
    const { data: orderRows, error: orderError } = await supabase
      .from('orders')
      .insert([{
        user_id: userId,
        vendor_id: activeVendor.id,
        subtotal_tzs: subtotalTZS,
        subtotal_usd: subtotalUSD,
        delivery_fee_tzs: deliveryFeeTZS,
        delivery_fee_usd: deliveryFeeUSD,
        total_tzs: totalTZS,
        total_usd: totalUSD,
        delivery_address: deliveryAddress,
        customer_lat: customerLat,
        customer_lon: customerLon,
        status: 'pending'
      }])
      .select();

    if (orderError) throw orderError;
    const masterOrderRecord = orderRows[0];

    // D. MAP RECORD ITERATIONS SAFELY INTO SUBSIDIARY ITEM LEDGER
    const orderItemsPayload = cartItems.map(item => ({
      order_id: masterOrderRecord.id,
      menu_item_id: item.menu_items.id,
      quantity: item.quantity,
      price_paid_tzs: item.menu_items.price_tzs,
      price_paid_usd: item.menu_items.price_usd,
      custom_modifications: item.custom_modifications,
      chef_instructions: item.chef_instructions
    }));

    const { error: itemsError } = await supabase.from('order_items').insert(orderItemsPayload);
    if (itemsError) throw itemsError;

    // E. WIPE ACTIVE BASKET CLEAN FOR THIS CUSTOMER PROFILE
    await supabase.from('cart_items').delete().eq('user_id', userId);

    // F. TRIGGER PUSH ENGINE SYSTEM TRACK: Alert the restaurant manager immediately
    if (activeVendor.owner_id) {
      await sendPushNotification(
        activeVendor.owner_id, 
        "🔔 Agizo Jipya Limepokelewa!", 
        `Agizo #...${masterOrderRecord.id.slice(-6).toUpperCase()} linasubiri kuandaliwa jikoni.`
      );
    }

    res.status(201).json({ 
      message: "Order transaction completed safely.", 
      orderId: masterOrderRecord.id,
      distance_calculated_km: distanceKM.toFixed(2),
      surcharges: { tzs: deliveryFeeTZS, usd: deliveryFeeUSD }
    });

  } catch (error) {
    console.error("CRITICAL CHECKOUT FLOW COLLAPSE:", error.message);
    res.status(500).json({ error: error.message });
  }
});

// 9. Fetch Personal Customer Past Order Tracking History Stream
app.get('/api/orders/customer/:userId', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*, vendors(name)')
      .eq('user_id', req.params.userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- PUSH NOTIFICATION TOKEN INGESTION HUB ---
app.post('/api/auth/push-token', async (req, res) => {
  const { userId, token } = req.body;
  if (!userId || !token) return res.status(400).json({ error: "Missing token bindings inputs." });
  try {
    await supabase.from('users').update({ expo_push_token: token }).eq('id', userId);
    res.json({ success: true, message: "Token registered cleanly." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add this route to your backend code
app.get('/api/db-test', async (req, res) => {
  try {
    // Replace this with your actual database ping (e.g., mongoose.connection.readyState or a raw SQL query)
    // Example for MongoDB/Mongoose:
    // const isConnected = mongoose.connection.readyState === 1;
    
    res.status(200).json({ 
      status: "Success", 
      message: "Backend is online!", 
      databaseConnected: true // Change based on your check
    });
  } catch (error) {
    res.status(500).json({ status: "Error", message: error.message });
  }
});

// Fire up system engine
app.listen(PORT, HOST, () => {
  console.log(`🇹🇿 Customer Backend microservice active on http://${HOST}:${PORT}`);
});
