const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5002;

// Supabase Connection initialization
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

/**
 * Endpoint 1: Active Merchant Order Feed
 * Monitors open transactions waiting for kitchen acceptance.
 */
app.get('/api/vendor/:vendorId/orders', async (req, res) => {
  try {
    const { vendorId } = req.params;
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('vendor_id', vendorId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/**
 * Endpoint 2: Order State Control Machine
 * Allows merchants to transition order statuses (e.g., ACCEPTED -> PREPARING -> COMPLETED).
 */
app.patch('/api/vendor/orders/:orderId/status', async (req, res) => {
  try {
    const { orderId } = req.params;
    const { nextStatus } = req.body; // Expects standard structural enum strings

    const { data, error } = await supabase
      .from('orders')
      .update({ status: nextStatus })
      .eq('id', orderId)
      .select()
      .single();

    if (error) throw error;
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/**
 * Endpoint 3: Item Creator Pipeline
 * Exposes full CRUD access to modify menu catalogs instantly.
 */
app.post('/api/vendor/menu/add', async (req, res) => {
  try {
    const { vendorId, nameEn, nameSw, descEn, descSw, priceTzs, imageUrl } = req.body;

    const { data, error } = await supabase
      .from('menu_items')
      .insert([
        {
          vendor_id: vendorId,
          name_en: nameEn,
          name_sw: nameSw,
          desc_en: descEn,
          desc_sw: descSw,
          price_tzs: priceTzs,
          image_url: imageUrl
        }
      ])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`WorldSurprise Admin-Vendor Backend API operational on port ${PORT}`);
});
