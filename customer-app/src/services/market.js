// src/services/market.js

export const MarketService = {
  /**
   * Fetches the dynamic active multi-vendor kitchen roster.
   * Maps out localized swahili and english strings cleanly.
   */
  getVendors: async () => {
    try {
      // Simulation delay mimicking network handshake times safely
      await new Promise(resolve => setTimeout(resolve, 500));

      // Mock responses matching all requirements expected by your HomeScreen cards
      const mockVendorDatabase = [
        {
          id: 'v1',
          name: 'Mamboz BBQ Kitchen',
          base_price: 15000,
          time_estimate: '15-25',
          rating: 5,
          distance: 1, // Within the free delivery geofence tier
          cuisine_en: 'Grill • Tanzanian Traditional BBQ',
          cuisine_sw: 'Choma • Nyama Choma ya Kiswahili',
          img_url: 'https://unsplash.com'
        },
        {
          id: 'v2',
          name: 'Zanzibar Spice House',
          base_price: 18500,
          time_estimate: '20-35',
          rating: 5,
          distance: 2, // Outside standard free tier, triggers tier checker variations
          cuisine_en: 'Swahili Pilau • Coastal Seafood',
          cuisine_sw: 'Pilau ya Pwani • Mishkaki na Samaki',
          img_url: 'https://unsplash.com'
        },
        {
          id: 'v3',
          name: 'Kilimanjaro Healthy Bites',
          base_price: 12000,
          time_estimate: '10-20',
          rating: 5,
          distance: 1,
          cuisine_en: 'Salads • Fresh Organic Vegan Juices',
          cuisine_sw: 'Mishikaki ya Mboga • Juisi Mbichi ya Matunda',
          img_url: 'https://unsplash.com'
        }
      ];

      return { success: true, data: mockVendorDatabase };
    } catch (error) {
      console.error("Internal service bridge data collection exception:", error);
      return { success: false, data: [], error: error.message };
    }
  },

  /**
   * FIXED: Fetches standard item category groupings dynamically.
   * Eliminates the TypeError crash during marketplace setup execution.
   */
  getCategories: async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      return [
        { id: 'c1', nameEn: 'Local', nameSw: 'Kienyeji', img_url: 'https://unsplash.com' },
        { id: 'c2', nameEn: 'Rice', nameSw: 'Wali', img_url: 'https://unsplash.com' },
        { id: 'c3', nameEn: 'Grill', nameSw: 'Choma', img_url: 'https://unsplash.com' },
        { id: 'c4', nameEn: 'Sweets', nameSw: 'Vitamu', img_url: 'https://unsplash.com' }
      ];
    } catch (error) {
      console.error("Categories fetch service exception:", error);
      return [];
    }
  },

  /**
   * FIXED: Fetches stand-alone high-volume individual food dishes streams.
   * Resolves component collection iteration failures safely.
   */
  getHotDishes: async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 400));
      return [
        { id: 'hd1', name: 'Spicy Buffalo Wings', base_price: 13500, rating: 5, time_estimate: '12 min', vendorName: 'Mamboz BBQ', img_url: 'https://unsplash.com' },
        { id: 'hd2', name: 'Cheesy Pepperoni Slice', base_price: 9000, rating: 5, time_estimate: '10 min', vendorName: 'Pizza Stone', img_url: 'https://unsplash.com' },
        { id: 'hd3', name: 'Loaded Steak Fries', base_price: 11000, rating: 5, time_estimate: '15 min', vendorName: 'Prime Hub', img_url: 'https://unsplash.com' }
      ];
    } catch (error) {
      console.error("Hot dishes fetch service exception:", error);
      return [];
    }
  },

  /**
   * FIXED: Checks for outstanding unreviewed order instances.
   * Correctly populates the verification lock overlay properties.
   */
  getLastUnreviewedOrder: async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 200));
      
      // Simulate an unreviewed order object (return null if no prompt is needed)
      return {
        id: 'ord-88392',
        vendorName: 'Mamboz BBQ Kitchen',
        timestamp: Date.now()
      };
    } catch (error) {
      console.error("Review checker verification service exception:", error);
      return null;
    }
  }
};
