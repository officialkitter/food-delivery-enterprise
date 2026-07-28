import React, { createContext, useContext, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { BUZA_THEMES } from '../constants/Themes';
import { useThemeStore } from './ThemeStore'; // Import our 5-Tier Store

export const AppContext = createContext(null);

export function AppProvider({ children }) {
  // 1. Core localization parameters ('en' or 'sw')
  const [language, setLanguage] = useState('en');

  // 2. State management containers for favorites, wishlist, and multi-vendor carts
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]); // FIXED: Pascal-Camel Casing enforced consistently
  const [favorites, setFavorites] = useState([]);

  // 💥 GLOBAL CONTROL STATE: Controls custom floating absolute-positioned tab bar layout
  const [isTabBarVisible, setIsTabBarVisible] = useState(true);

  // 3. Extract current theme and active tier directly from the centralized Theme Store  
  const currentTheme = useThemeStore((state) => state.currentTheme) || BUZA_THEMES.BASIC.light;
  const activeTier = useThemeStore((state) => state.activeTier);

  // 4. Toggle a specific restaurant or dish in/out of wishlist list variables
  const toggleWishlist = (vendor) => {
    setWishlist((currentWishlist) => {
      const exists = currentWishlist.some(item => item.id === vendor.id);
      if (exists) {
        return currentWishlist.filter(item => item.id !== vendor.id);
      } else {
        return [...currentWishlist, vendor];
      }
    });
  };
  
  // 5. Smooth Universal shopping cart interface matrix adder (Prevents duplicates, increments quantity)
  // FIXED: Standardized casing to appendToCartUniversal to align perfectly with UI targets
  const appendToCartUniversal = (item, orderSpecificationTag = 'Standard Single Order') => {
    setCart((currentCart) => {
      // Check if an item with the same ID and order specification tag already exists in the cart
      const existingItemIndex = currentCart.findIndex(
        (cartItem) => cartItem.id === item.id && cartItem.orderType === orderSpecificationTag
      );

      if (existingItemIndex > -1) {
        // If it exists, increment the quantity safely without mutating state
        const updatedCart = [...currentCart];
        updatedCart[existingItemIndex] = {
          ...updatedCart[existingItemIndex],
          quantity: (updatedCart[existingItemIndex].quantity || 1) + 1,
          timestamp: Date.now(), 
        };
        return updatedCart;
      }

      // If it doesn't exist, append it as a new item payload with initial quantity of 1
      const extendedItemPayload = {
        ...item,
        cart_item_uuid: Math.random().toString(36).substring(7),
        quantity: 1,
        timestamp: Date.now(),
        orderType: orderSpecificationTag // Distinguishes Standard, Subscription, Bulk or Scheduled
      };
      return [...currentCart, extendedItemPayload];
    });
  };

  // 6. Helper function to easily remove items from the cart from any screen
  // FIXED: Standardized casing to use internal operational camel-casing maps
  const removeFromCartUniversal = (cartItemUuid) => {
    setCart((currentCart) => currentCart.filter(item => item.cart_item_uuid !== cartItemUuid));
  };

  // 7. Helper function to update cart item quantities (e.g., Plus/Minus stepper buttons)
  // FIXED: Standardized casing to maintain clean reference tracking states
  const updateCartQuantity = (cartItemUuid, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCartUniversal(cartItemUuid);
      return;
    }
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.cart_item_uuid === cartItemUuid ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // 8. Robust Flexible Favorite Toggler (Handles both Object payloads and Primitive IDs safely)
  const toggleFavorite = (input) => {
    // Determine if the input passed is an object or just a primitive ID string/number
    const isObject = input && typeof input === 'object' && 'id' in input;
    const itemId = isObject ? input.id : input;

    setFavorites((prevFavorites) => {
      const isExist = prevFavorites.some((fav) => fav.id === itemId);
      if (isExist) {
        // Item exists, remove it from favorites matrix
        return prevFavorites.filter((fav) => fav.id !== itemId);
      } else {
        // Item does not exist. If an object wasn't provided, wrap the id in a fallback schema
        const itemToSave = isObject ? input : { id: itemId, name: `Product ${itemId}`, available: true };
        return [...prevFavorites, itemToSave];
      }
    });
  };

  // 9. Global Localized Currency Formatter (Configured for TZS / Tanzanian Shilling)
  const formatPrice = (value) => {
    if (typeof value !== 'number') return '0 TZS';
    return value.toLocaleString('en-TZ') + ' TZS';
  };

  // Memoized Provider Value mapping all operational modules
  // FIXED: Synchronized reference mutations to export matching camel-cased parameters
  const providerValue = useMemo(() => ({
    language,
    setLanguage,
    wishlist,
    toggleWishlist,
    favorites,          
    toggleFavorite,     
    cart,
    setCart,
    appendToCartUniversal,
    removeFromCartUniversal, 
    updateCartQuantity,       
    activeTier: activeTier || 'BASIC',
    activeTheme: currentTheme,
    themeState: currentTheme,
    state: { theme: currentTheme },
    dispatch: () => undefined,
    formatPrice,
    isTabBarVisible,       // Expose visibility hook value to BottomTabs shell
    setIsTabBarVisible,    // Expose layout function killswitch trigger to screens
  }), [
    activeTier, 
    appendToCartUniversal, 
    removeFromCartUniversal,
    updateCartQuantity,
    cart, 
    currentTheme, 
    formatPrice, 
    language, 
    setCart, 
    setLanguage, 
    toggleWishlist, 
    wishlist, 
    favorites,        
    toggleFavorite,
    isTabBarVisible,
    setIsTabBarVisible
  ]);

  return (
    <AppContext.Provider value={providerValue}>
      {children}
    </AppContext.Provider>
  );
}

AppProvider.propTypes = {
  children: PropTypes.node,
};

export const useApp = () => useContext(AppContext);
export const useAppContext = () => useApp();
export const useAppConstants = () => useApp();

export const useAppStore = () => {
  const app = useApp();
  const currentTheme = useThemeStore((state) => state.currentTheme) || BUZA_THEMES.BASIC.light;

  const activeTheme = {
    ...currentTheme,
    backgroundColor: currentTheme.background,
    surfaceColor: currentTheme.surface,
    textColor: currentTheme.text,
    subTextColor: currentTheme.muted,
    borderColor: currentTheme.border,
    primaryColor: currentTheme.primary,
    accentSolid: currentTheme.primary,
    accentGlow: currentTheme.activeCapsuleBg,
  };

  return {
    ...app,
    activeTheme,
    currentTheme,
    themeState: currentTheme,
    styles: activeTheme,
    setPreviousOrderRated: () => undefined,
    interceptPostDeletion: () => undefined,
  };
};

export const useAppTheme = () => {
  const currentTheme = useThemeStore((state) => state.currentTheme) || BUZA_THEMES.BASIC.light;

  const activeTheme = {
    ...currentTheme,
    backgroundColor: currentTheme.background,
    surfaceColor: currentTheme.surface,
    textColor: currentTheme.text,
    subTextColor: currentTheme.muted,
    borderColor: currentTheme.border,
    primaryColor: currentTheme.primary,
    accentSolid: currentTheme.primary,
    accentGlow: currentTheme.activeCapsuleBg,
  };

  return {
    activeTheme,
    styles: {
      ...activeTheme,
      background: currentTheme.background,
      surface: currentTheme.surface,
      textPrimary: currentTheme.text,
      textSecondary: currentTheme.muted,
      accentSolid: currentTheme.primary,
      accentGlow: currentTheme.activeCapsuleBg,
      accentBorder: currentTheme.border,
      border: currentTheme.border,
      textColor: currentTheme.text,
      subTextColor: currentTheme.muted,
      backgroundColor: currentTheme.background,
      surfaceColor: currentTheme.surface,
    },
  };
};
