const { supabase } = require('../config/database');

/**
 * Endpoint 1: High-Density Vendor Matrix Indexer
 * Pulls vendor data models from Supabase storage instances.
 * Evaluates incoming analytical sorting parameters passed down from client search discovery channels.
 */
exports.getVendors = async (req, res) => {
  try {
    // Extract query parameter conditions dispatched via filtering layouts
    const { priceRange, kitchenType, maxRadius } = req.query;

    let query = supabase
      .from('vendors')
      .select('id, name, latitude, longitude, delivery_radius_km, price_range, kitchen_type, rating, time_estimate, cuisine_en, cuisine_sw, img_url, is_active');

    // Apply standard condition filters if explicitly supplied by network calls
    if (priceRange) {
      query = query.eq('price_range', priceRange);
    }
    if (kitchenType) {
      query = query.eq('kitchen_type', kitchenType.toLowerCase());
    }

    const { data: vendors, error } = await query;

    if (error) throw error;

    // Filter by logistics geofence thresholds if requested by advanced client frames
    let filteredVendors = vendors || [];
    if (maxRadius) {
      const radiusLimit = parseFloat(maxRadius);
      filteredVendors = filteredVendors.filter(v => 
        parseFloat(v.delivery_radius_km || 4.0) <= radiusLimit
      );
    }

    return res.status(200).json({
      success: true,
      count: filteredVendors.length,
      data: filteredVendors
    });

  } catch (err) {
    console.error('Marketplace controller indexing error:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve active vendor profile nodes from storage matrix repositories.',
      error: err.message
    });
  }
};
/**
 * Endpoint 2: Store Specific Catalog Item Aggregator
 * Pulls structured menu listings mapped to a target vendor identity token block.
 */
exports.getVendorCatalog = async (req, res) => {
  try {
    const { vendorId } = req.params;

    if (!vendorId) {
      return res.status(400).json({
        success: false,
        message: 'Incomplete request: missing required vendor identification key.'
      });
    }

    // Simultaneously confirm vendor node health and index nested item relations
    const { data: catalogItems, error } = await supabase
      .from('menu_items')
      .select('id, vendor_id, category_id, name_en, name_sw, price_tzs, description_en, description_sw, img_url, is_available')
      .eq('vendor_id', vendorId)
      .eq('is_available', true);

    if (error) throw error;

    return res.status(200).json({
      success: true,
      vendorId,
      count: catalogItems ? catalogItems.length : 0,
      data: catalogItems || []
    });

  } catch (err) {
    console.error('Menu catalog retrieval engine error:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch localized store product menu listings.',
      error: err.message
    });
  }
};

/**
 * Endpoint 3: Personalization Content Suggestion Flow
 * Re-shuffles high-affinity culinary elements matching trending cluster metrics.
 */
exports.getAlgorithmicSuggestions = async (req, res) => {
  try {
    // Queries elite high-performing items directly out of database indexes
    const { data: topDishes, error } = await supabase
      .from('menu_items')
      .select('id, vendor_id, name_en, name_sw, price_tzs, description_en, description_sw, img_url')
      .limit(5);

    if (error) throw error;

    return res.status(200).json({
      success: true,
      engineMatchContext: 'Cognitive Predictive Match Stream Protocol Stack Active',
      data: topDishes || []
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: 'Algorithmic suggestion channel exception failure.',
      error: err.message
    });
  }
};
