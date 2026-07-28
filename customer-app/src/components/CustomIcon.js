// src/components/CustomIcon.js
import React from 'react';
import * as Icons from 'lucide-react-native';

/**
 * Buza Unified Vector Component
 * Maps textual asset keys to geometric outline shapes.
 * Explicitly replaces all emoji variants with enterprise-grade iconography lines.
 */
export const CustomIcon = ({ name, size = 24, color = '#111210' }) => {
  switch (name) {
    // Horizon Dock Cutout Mappings
    case 'home':
      return <Icons.Home size={size} color={color} strokeWidth={2} />;
    case 'fudcamp':
      return <Icons.Flame size={size} color={color} strokeWidth={2} />;
    case 'cart':
      return <Icons.ShoppingBag size={size} color={color} strokeWidth={2} />;
    case 'delivery-scooter':
      return <Icons.Truck size={size} color={color} strokeWidth={2} />;
    case 'heart':
    case 'favorite':
      return <Icons.Heart size={size} color={color} strokeWidth={2} />;
    case 'favorite-filled':
      return <Icons.Heart size={size} color={color} strokeWidth={2} fill={color} />;
    case 'map-pin':
    case 'nearby':
      return <Icons.MapPin size={size} color={color} strokeWidth={2} />;
    case 'user-profile':
    case 'profile':
      return <Icons.User size={size} color={color} strokeWidth={2} />;

    // Discovery UI Mappings
    case 'search':
      return <Icons.Search size={size} color={color} strokeWidth={2} />;
    case 'list':
      return <Icons.List size={size} color={color} strokeWidth={2} />;
    case 'grid':
      return <Icons.Grid size={size} color={color} strokeWidth={2} />;
    case 'menu':
      return <Icons.Menu size={size} color={color} strokeWidth={2} />;
    case 'star':
      return <Icons.Star size={size} color={color} strokeWidth={2} fill={color === '#C5A059' ? '#C5A059' : 'transparent'} />;
    case 'plus':
      // Clean integer stroke thickness to avoid zero fraction configurations
      return <Icons.Plus size={size} color={color} strokeWidth={3} />;
    
    // Cognitive Bot Layer Mappings
    case 'bot':
      return <Icons.Cpu size={size} color={color} strokeWidth={2} />;
    case 'message':
      return <Icons.MessageSquare size={size} color={color} strokeWidth={2} />;
    case 'clock':
      return <Icons.Clock size={size} color={color} strokeWidth={2} />;

    default:
      // Robust structural fallback layout prevents compiling failures
      return <Icons.HelpCircle size={size} color={color} strokeWidth={2} />;
  }
};
