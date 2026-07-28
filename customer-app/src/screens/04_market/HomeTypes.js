// src/screens/04_market/HomeTypes.js [PART 1 OF 1]
import React from 'react';
import { View } from 'react-native';
import propTypes from 'prop-types';

/**
 * Shared vector icon wrapper for the market screens
 * Safely handles fallback containers if native icon packs fail to render
 */
export const SgIcon = ({ name, size = 16, color = '#666' }) => {
  // Map standard layout lookups cleanly to safe cross-platform strings
  let mappedName = 'search-outline';
  if (name === 'chevron-down') mappedName = 'chevron-down-outline';
  if (name === 'clock') mappedName = 'time-outline';
  if (name === 'plus') mappedName = 'add-outline';
  if (name === 'star') mappedName = 'star';
  if (name === 'arrow-right') mappedName = 'arrow-forward-outline';
  if (name === 'close') mappedName = 'close-outline';
  if (name === 'sliders') mappedName = 'options-outline';
  if (name === 'heart') mappedName = 'heart-outline';
  if (name === 'map') mappedName = 'map-outline';
  if (name === 'map-pin') mappedName = 'pin-outline';
  if (name === 'alert-triangle') mappedName = 'warning-outline';
  if (name === 'receipt') mappedName = 'receipt-outline';

  const activeToken = mappedName;

  return (
    <View 
      style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}
      testID={`icon-wrapper-${activeToken}`}
    >
      <View style={{ width: size - 2, height: size - 2, backgroundColor: color, borderRadius: size / 4, opacity: 0.8 }} />
    </View>
  );
};

SgIcon.propTypes = {
  name: propTypes.string.isRequired,
  size: propTypes.number,
  color: propTypes.string,
};

// Explicit structural mirroring with Home.js categories data modeling
export const MOCK_CATEGORIES = [
  { id: 'c1', nameEn: 'Bites', nameSw: 'Vitafunwa', img_url: 'https://unsplash.com' },
  { id: 'c2', nameEn: 'Rice', nameSw: 'Wali', img_url: 'https://unsplash.com' },
  { id: 'c3', nameEn: 'Grill', nameSw: 'Choma', img_url: 'https://unsplash.com' },
  { id: 'c4', nameEn: 'Sweets', nameSw: 'Vitamu', img_url: 'https://unsplash.com' },
];

// Explicit structural mirroring with Home.js vendor parsing layers
export const MOCK_VENDORS = [
  { 
    id: 'v1', 
    name: 'Prime Grilled Hub', 
    category_id: 'c1', 
    base_price: 15000, 
    rating: 5, 
    time_estimate: '15-20', 
    distance: 1, 
    cuisine_en: 'Burgers', 
    cuisine_sw: 'Baga', 
    img_url: 'https://unsplash.com' 
  },
  { 
    id: 'v2', 
    name: 'Wood-Fired Pizza', 
    category_id: 'c2', 
    base_price: 18500, 
    rating: 5, 
    time_estimate: '20-25', 
    distance: 2, 
    cuisine_en: 'Pizza', 
    cuisine_sw: 'Pizza', 
    img_url: 'https://unsplash.com' 
  },
  { 
    id: 'v3', 
    name: 'Mamboz BBQ Kitchen', 
    category_id: 'c3', 
    base_price: 22000, 
    rating: 5, 
    time_estimate: '10-15', 
    distance: 1, 
    cuisine_en: 'BBQ Choma', 
    cuisine_sw: 'Nyama Choma', 
    img_url: 'https://unsplash.com' 
  },
];

// Explicit structural mirroring with Home.js hotDishes data structure model
export const MOCK_STRIPS = [
  { 
    id: 'hd1', 
    name: 'Spicy Buffalo Wings', 
    base_price: 13500, 
    rating: 5, 
    time_estimate: '12 min', 
    vendorName: 'Mamboz BBQ', 
    img_url: 'https://unsplash.com' 
  },
  { 
    id: 'hd2', 
    name: 'Cheesy Pepperoni Slice', 
    base_price: 9000, 
    rating: 5, 
    time_estimate: '10 min', 
    vendorName: 'Pizza Stone', 
    img_url: 'https://unsplash.com' 
  },
  { 
    id: 'hd3', 
    name: 'Loaded Steak Fries', 
    base_price: 11000, 
    rating: 5, 
    time_estimate: '15 min', 
    vendorName: 'Prime Hub', 
    img_url: 'https://unsplash.com' 
  }
];

export const MOCK_HERO_BANNERS = [
  { id: 'h1', title: 'Summer Flame Grills', meta: 'Up to 30% Off', time: '15-25 min' },
  { id: 'h2', title: 'Artisan Pasta Drops', meta: 'Presale Live', time: '20-30 min' },
];
