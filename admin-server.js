const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5002;
const HOST = '0.0.0.0'; // Forces listening across local Wi-Fi router emulator ports

// Middleware configurations
app.use(cors());
app.use(express.json());

// Initialize Supabase Master Key Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error("Critical System Launch Fault: Missing environment targets inside Vendor .env file.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

// --- UNIVERSAL EXPO PUSH CORE ENGINE DISPATCHER ---
async function sendPushNotification(targetUserId, title, body) {
  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('expo_push_token')
      .eq('id', targetUserId)
      .single();

    if (error || !user?.expo_push_token || user.expo_push_token.startsWith('dev-token')) {
      console.log(`Notification skipped: No token recorded for account: ${targetUserId}`);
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

// --- HEALTH PROBE CHECKER ---
app.get('/', (req, res) => {
  res.json({ status: "operational", service: "Tanzania Vendor & Logistics Hub Node", active_port: PORT });
});

// --- VENDOR USER SECURE AUTHENTICATION ENDPOINT ---
app.post('/api/admin/auth/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password parameters are required." });
  }

  try {
    // 1. Authenticate against central auth repository
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({ email, password });
    if (authError) throw authError;

    // 2. Fetch matched permissions from profile custom user tables sheet
    const { data: profile, error: profileError } = await supabase
      .from('users')
      .select('role, full_name, managed_vendor_id')
      .eq('id', authData.user.id)
      .single();

    if (profileError) throw profileError;

    // 3. Security Firewall: Restrict access solely to authorized personnel accounts
    if (profile.role !== 'admin') {
      return res.status(403).json({ error: "Access Denied: Account lacks administrative vendor privileges." });
    }

    res.json({
      message: "Vendor authentication verified successfully.",
      token: data.session.access_token,
      vendor: {
        id: authData.user.id,
        fullName: profile.full_name,
        vendorId: profile.managed_vendor_id
      }
    });

  } catch (error) {
    console.error("VENDOR AUTH FAULT:", error.message);
    res.status(401).json({ error: error.message });
  }
});

// --- MULTI-TENANT MARKETPLACE KITCHEN QUEUE ENDPOINTS ---

// Fetch incoming order items streams filtered strictly by calling Restaurant ID
app.get('/api/admin/orders/:vendorId', async (req, res) => {
  const { vendorId } = req.params;

  try {
    const { data, error } = await supabase
      .from('order_items')
      .select(`
        id,
        order_id,
        quantity,
        price_paid_tzs,
        price_paid_usd,
        custom_modifications,
        chef_instructions,
        orders (id, user_id, status, delivery_address, created_at, users(full_name)),
        menu_items (name_en, name_sw)
      `)
      .eq('vendor_id', vendorId);

    if (error) throw error;

    // Clean up orphan entries where root transaction row might be uncommitted
    const validItems = data.filter(item => item.orders !== null);

    const formattedOrders = validItems.map(item => ({
      itemId: item.id,
      itemNameEn: item.menu_items ? item.menu_items.name_en : 'Unknown Dish',
      itemNameSw: item.menu_items ? item.menu_items.name_sw : 'Chakula Kisichojulikana',
      quantity: item.quantity,
      customModifications: item.custom_modifications || [], // ["no_salt", etc.]
      chefInstructions: item.chef_instructions || "", // Patient customization details
      orderId: item.orders?.id,
      customerId: item.orders?.user_id,
      status: item.orders?.status,
      address: item.orders?.delivery_address,
      customerName: item.orders?.users?.full_name || 'Guest',
      date: item.orders?.created_at
    }));

    res.json(formattedOrders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update Order Status Step Toggles + Real-Time Customer Push Trigger Alert
app.patch('/api/admin/orders/:orderId/status', async (req, res) => {
  const { orderId } = req.params;
  const { status } = req.body;

  const allowedStatuses = ['pending', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'];
  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ error: "Invalid status state configuration." });
  }

  try {
    const { data, error } = await supabase
      .from('orders')
      .update({ status: status })
      .eq('id', orderId)
      .select();

    if (error) throw error;
    if (!data || data.length === 0) return res.status(404).json({ error: "No matching order record found." });

    const updatedOrder = data;

    // LOCALIZATION PAYLOAD TEXT DICTIONARY RULES
    const titles = { sw: "Mabadiliko ya Agizo Lako", en: "Order Progress Update" };
    const messages = {
      preparing: { sw: "Agizo lako linaandaliwa sasa hivi jikoni. 👨‍🍳", en: "Your food order is being freshly cooked right now. 👨‍🍳" },
      out_for_delivery: { sw: "Chakula chako kiko njiani kikija kwako! 🚀", en: "Your meal has left the kitchen and is on the way! 🚀" },
      delivered: { sw: "Chakula kimekabidhiwa. Furahia mlo wako! ✅", en: "Order completed. Enjoy your delicious meal! ✅" }
    };

    // Pull the customer's language setting preference
    const { data: customerProfile } = await supabase.from('users').select('preferred_language').eq('id', updatedOrder.user_id).single();
    const lang = customerProfile ? customerProfile.preferred_language : 'sw';

    const titleText = titles[lang] || titles['en'];
    const bodyText = (messages[status] ? messages[status][lang] : `Status updated to ${status}`) || messages[status]['en'];

    // DISPATCH PUSH PING INSTANTLY TO CLIENT DEVICE
    await sendPushNotification(updatedOrder.user_id, titleText, bodyText);

    res.json({ message: `Order row advanced to ${status} safely.`, data: updatedOrder });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- DUAL-CURRENCY REAL-TIME SALES REVENUE PERFORMANCE ENDPOINT ---
app.get('/api/admin/analytics/:vendorId', async (req, res) => {
  const { vendorId } = req.params;

  try {
    const { data, error } = await supabase
      .from('order_items')
      .select(`quantity, price_paid_tzs, price_paid_usd, orders(status)`)
      .eq('vendor_id', vendorId);

    if (error) throw error;

    let revenueTZS = 0;
    let revenueUSD = 0;
    let activePendingTickets = 0;

    if (data && data.length > 0) {
      data.forEach(item => {
        const status = item.orders ? item.orders.status : '';
        if (status !== 'cancelled') {
          revenueTZS += (item.price_paid_tzs * item.quantity);
          revenueUSD += (item.price_paid_usd * item.quantity);
        }
        if (status === 'pending') activePendingTickets += 1;
      });
    }

    const { count } = await supabase
      .from('order_items')
      .select('order_id', { count: 'exact', head: true })
      .eq('vendor_id', vendorId);

    res.json({
      revenue_tzs: revenueTZS.toFixed(2),
      revenue_usd: revenueUSD.toFixed(2),
      total_orders_count: count || 0,
      active_pending_count: activePendingTickets
    });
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

// Fire up system engine listener
app.listen(PORT, HOST, () => {
  console.log(`🇹🇿 Admin & Vendor Backend microservice active on http://${HOST}:${PORT}`);
});
