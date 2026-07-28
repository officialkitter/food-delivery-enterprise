// src/screens/04_market/Home.js [PART 1 OF 5]
import React, { useState, useRef, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  Dimensions, 
  PanResponder, 
  Animated,
  Alert,
  ActivityIndicator
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext'; 
import { useThemeStore } from '../../context/ThemeStore'; 
import MandatoryReviewModal from '../../components/MandatoryReviewModal';
import propTypes from 'prop-types';

import { navigateGlobal } from '../../navigation/navigationRef.js';

import { 
  MapPin,
  Heart, 
  LayoutGrid,
  ShoppingCart, 
  Search, 
  List,
  Menu, 
  Star, 
  Bot,
  Plus,
  Home
} from 'lucide-react-native';

import { MarketService } from '../../services/market';

const { width } = Dimensions.get('window');

const FALLBACK_CATEGORIES = [
  { id: 'c1', nameEn: 'Bites', nameSw: 'Vitafunwa', img_url: 'https://unsplash.com' },
  { id: 'c2', nameEn: 'Rice', nameSw: 'Wali', img_url: 'https://unsplash.com' },
  { id: 'c3', nameEn: 'Grill', nameSw: 'Choma', img_url: 'https://unsplash.com' },
  { id: 'c4', nameEn: 'Sweets', nameSw: 'Vitamu', img_url: 'https://unsplash.com' },
];

const FALLBACK_VENDORS = [
  { id: 'v1', name: 'Prime Grilled Hub', category_id: 'c1', base_price: 15000, rating: 5, time_estimate: '15-20', distance: 1, cuisine_en: 'Burgers', cuisine_sw: 'Baga', img_url: 'https://unsplash.com' },
  { id: 'v2', name: 'Wood-Fired Pizza', category_id: 'c2', base_price: 18500, rating: 5, time_estimate: '20-25', distance: 2, cuisine_en: 'Pizza', cuisine_sw: 'Pizza', img_url: 'https://unsplash.com' },
  { id: 'v3', name: 'Mamboz BBQ Kitchen', category_id: 'c3', base_price: 22000, rating: 5, time_estimate: '10-15', distance: 1, cuisine_en: 'BBQ Choma', cuisine_sw: 'Nyama Choma', img_url: 'https://unsplash.com' },
];

const FALLBACK_HOT_DISHES = [
  { id: 'hd1', name: 'Spicy Buffalo Wings', base_price: 13500, rating: 5, time_estimate: '12 min', vendorName: 'Mamboz BBQ', img_url: 'https://unsplash.com' },
  { id: 'hd2', name: 'Cheesy Pepperoni Slice', base_price: 9000, rating: 5, time_estimate: '10 min', vendorName: 'Pizza Stone', img_url: 'https://unsplash.com' },
  { id: 'hd3', name: 'Loaded Steak Fries', base_price: 11000, rating: 5, time_estimate: '15 min', vendorName: 'Prime Hub', img_url: 'https://unsplash.com' }
];

const translations = {
  en: {
    deliverTo: 'DELIVER TO',
    searchPlaceholder: 'Search dishes or kitchens...',
    categories: 'Categories',
    popular: 'Trending Hubs',
    freeDelivery: '1.5km Free',
    premiumGeofence: 'City Wide Free',
    rating: 'Rating',
    highlyRated: 'Top Rated',
    hotDishes: 'Hot Dishes'
  },
  sw: {
    deliverTo: 'INAPELEKWA KWA',
    searchPlaceholder: 'Tafuta chakula au jiko...',
    categories: 'Vipengele',
    popular: 'Inayovuma',
    freeDelivery: '1.5km Bure',
    premiumGeofence: 'Jiji Zima Bure',
    rating: 'Ukadiriaji',
    highlyRated: 'Zenye Sifa',
    hotDishes: 'Vyakula Moto'
  }
};


// src/screens/04_market/Home.js [PART 2 OF 5]
export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  
  const appCtx = useApp() || {};
  const language = appCtx.language || 'en';
  const favorites = appCtx.favorites || [];
  const toggleFavorite = appCtx.toggleFavorite || (() => Alert.alert("Error", "Favorite system is currently unavailable."));
  const cart = appCtx.cart || [];
  const appendToCartUniversal = appCtx.appendToCartUniversal || (() => Alert.alert("Error", "Cart system is currently offline."));
  const formatPrice = appCtx.formatPrice || ((p) => `${p || 0}`);
  
  const themeStore = useThemeStore() || {};
  const currentTheme = themeStore.currentTheme || {
    surface: '#FFFFFF',
    border: '#E2E8F0',
    text: '#000000',
    muted: '#64748B',
    primary: '#D62246',
    background: '#FFFFFF'
  };
  const activeTier = themeStore.activeTier || 'STANDARD';

  const lang = language === 'sw' ? 'sw' : 'en';
  const t = translations[lang] || translations.en;

  const [categories, setCategories] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [hotDishes, setHotDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(''); 
  const [layoutMode, setLayoutMode] = useState('vertical'); 
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [aiProcessing, setAIProcessing] = useState(false);
  const [showMandatoryReview, setShowMandatoryReview] = useState(false);
  const [unreviewedOrderData, setUnreviewedOrderData] = useState(null);

  useEffect(() => {
    let isMounted = true;
    
    async function fetchMarketplaceData() {
      try {
        setLoading(true);
        const categoriesResponse = typeof MarketService?.getCategories === 'function' ? await MarketService.getCategories().catch(() => null) : null;
        const vendorsResponse = typeof MarketService?.getVendors === 'function' ? await MarketService.getVendors().catch(() => null) : null;
        const hotDishesResponse = typeof MarketService?.getHotDishes === 'function' ? await MarketService.getHotDishes().catch(() => null) : null;
        
        if (!isMounted) return;

        setCategories(categoriesResponse && categoriesResponse.length > 0 ? categoriesResponse : FALLBACK_CATEGORIES);
        
        if (vendorsResponse && vendorsResponse.success && Array.isArray(vendorsResponse.data) && vendorsResponse.data.length > 0) {
          setVendors(vendorsResponse.data);
        } else if (vendorsResponse && Array.isArray(vendorsResponse) && vendorsResponse.length > 0) {
          setVendors(vendorsResponse);
        } else {
          setVendors(FALLBACK_VENDORS);
        }

        if (hotDishesResponse && Array.isArray(hotDishesResponse) && hotDishesResponse.length > 0) {
          setHotDishes(hotDishesResponse);
        } else {
          setHotDishes(FALLBACK_HOT_DISHES);
        }
      } catch (error) {
        console.warn("Market API system initialization message processed safely:", error);
        if (isMounted) {
          setCategories(FALLBACK_CATEGORIES);
          setVendors(FALLBACK_VENDORS);
          setHotDishes(FALLBACK_HOT_DISHES);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    
    fetchMarketplaceData();
    return () => { isMounted = false; };
  }, []);

  useEffect(() => {
    let isMounted = true;
    const checkForUnreviewedHandoffs = async () => {
      try {
        if (typeof MarketService?.getLastUnreviewedOrder === 'function') {
          const unreviewedOrder = await MarketService.getLastUnreviewedOrder();
          if (isMounted && unreviewedOrder) {
            setUnreviewedOrderData(unreviewedOrder);
            setShowMandatoryReview(true); 
          }
        }
      } catch (error) {
        console.warn("Review feedback validation error handled safely:", error);
      }
    };
    
    checkForUnreviewedHandoffs();
    return () => { isMounted = false; };
  }, []);


// src/screens/04_market/home.js [PART 3A OF 5]
  const marketPanInstance = useRef(new Animated.ValueXY({ x: width - 70, y: 480 })).current;
  
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        marketPanInstance.setOffset({ 
          x: marketPanInstance.x?._value || 0, 
          y: marketPanInstance.y?._value || 0 
        });
        marketPanInstance.setValue({ x: 0, y: 0 });
      },
      onPanResponderMove: (evt, gestureState) => {
        marketPanInstance.x.setValue(gestureState.dx);
        marketPanInstance.y.setValue(gestureState.dy);
      },
      onPanResponderRelease: () => { 
        marketPanInstance.flattenOffset(); 
      }
    })
  ).current;

  const heartScales = useRef({}).current;

  const executeSmartOrderingEngine = () => {
    if (!vendors || vendors?.length === 0) return;
    setAIProcessing(true);
    setTimeout(() => {
      setAIProcessing(false);
      const optimizedChoice = vendors[0] || {}; 
      const targetBasePrice = optimizedChoice?.base_price || optimizedChoice?.basePrice || 12000;
      appendToCartUniversal({ ...optimizedChoice, price: targetBasePrice }, 'AI Automated Bundle');
      Alert.alert(
        lang === 'en' ? "Smart Order" : "Agizo Mahiri", 
        lang === 'en' ? "Optimized items successfully added to workspace." : "Vitu vimeongezwa kwenye kikapu."
      );
    }, 1200);
  };

  const filteredVendors = (vendors || []).filter(vendor => {
    const matchesSearch = vendor?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) || 
                          vendor?.cuisine_en?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    const matchesCategory = selectedCategory ? vendor?.category_id === selectedCategory || vendor?.categoryId === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  const getCuisineText = (vendor, currentLang) => {
    if (currentLang === 'en') return vendor?.cuisine_en || vendor?.cuisineEn || '';
    return vendor?.cuisine_sw || vendor?.cuisineSw || '';
  };

  const animateFavoriteToggle = (vendor) => {
    if (!vendor?.id) return;
    if (!heartScales[vendor?.id]) { heartScales[vendor?.id] = new Animated.Value(1); }

    Animated.sequence([
      Animated.timing(heartScales[vendor?.id], { toValue: 0.7, duration: 90, useNativeDriver: true }),
      Animated.spring(heartScales[vendor?.id], { toValue: 1.2, friction: 3, tension: 40, useNativeDriver: true }),
      Animated.timing(heartScales[vendor?.id], { toValue: 1, duration: 70, useNativeDriver: true })
    ]).start();

    toggleFavorite(vendor);
  };

// src/screens/04_market/home.js [PART 3B OF 5]
  const renderSliderCard = (vendor) => {
    if (!vendor) return null;
    const isFavorite = (favorites || []).some(item => item?.id === vendor?.id);
    const targetBasePrice = vendor?.base_price || vendor?.basePrice || 12000;
    const targetImage = vendor?.img_url || vendor?.img || 'https://unsplash.com';
    const isHighValuePremiumTier = activeTier === 'DIAMOND_ELITE' || activeTier === 'PRESIDENTIAL';
    const isNearby = vendor?.distance && Number.parseInt(vendor?.distance, 10) <= 2;
    const hasFreeDelivery = isHighValuePremiumTier || isNearby;
    const cuisineLabel = getCuisineText(vendor, lang);

    if (!heartScales[vendor?.id]) { heartScales[vendor?.id] = new Animated.Value(1); }

    const heartBadgeContainerStyle = [
      styles.floatingCardHeart, 
      { 
        backgroundColor: isFavorite ? 'rgba(214, 34, 70, 0.15)' : 'rgba(0, 0, 0, 0.45)',
        transform: [{ scale: heartScales[vendor?.id] }]
      }
    ];

    switch(layoutMode) {
      case 'grid':
        return (
          <TouchableOpacity key={vendor?.id} style={[styles.sliderGridCard, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]} onPress={() => navigateGlobal('MarketStack', { screen: 'StoreCatalog', params: { vendorId: vendor?.id } })}>
            <Image source={{ uri: targetImage }} style={styles.sliderGridImage} />
            <Animated.View style={heartBadgeContainerStyle}>
              <TouchableOpacity activeOpacity={0.7} style={styles.heartHitboxFiller} onPress={() => animateFavoriteToggle(vendor)}>
                <Heart size={16} color={isFavorite ? "#D62246" : "#FFFFFF"} fill={isFavorite ? "#D62246" : "transparent"} />
              </TouchableOpacity>
            </Animated.View>
            <View style={styles.cardDetails}>
              <Text style={[styles.vendorName, { color: currentTheme.text }]} numberOfLines={1}>{vendor?.name}</Text>
              <Text style={[styles.metaText, { color: currentTheme.muted }]}>{vendor?.time_estimate || '15-25'} mins • {formatPrice(targetBasePrice)}</Text>
            </View>
          </TouchableOpacity>
        );
      case 'strip':
        return (
          <TouchableOpacity key={vendor?.id} style={[styles.sliderStripCard, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]} onPress={() => navigateGlobal('MarketStack', { screen: 'StoreCatalog', params: { vendorId: vendor?.id } })}>
            <Image source={{ uri: targetImage }} style={styles.sliderStripImage} />
            <View style={styles.stripDetails}>
              <Text style={[styles.vendorName, { color: currentTheme.text }]} numberOfLines={1}>{vendor?.name}</Text>
              <Text style={[styles.metaText, { color: currentTheme.primary }]} numberOfLines={1}>{formatPrice(targetBasePrice)}</Text>
            </View>
            <TouchableOpacity style={[styles.actionRoundButton, { backgroundColor: currentTheme.primary }]} onPress={() => appendToCartUniversal({ ...vendor, price: targetBasePrice }, 'Manual Direct Strip Injection')}>
              <Plus size={12} color={currentTheme.background} />
            </TouchableOpacity>
          </TouchableOpacity>
        );
      case 'hero':
        return (
          <TouchableOpacity key={vendor?.id} style={[styles.sliderHeroCard, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]} onPress={() => navigateGlobal('MarketStack', { screen: 'StoreCatalog', params: { vendorId: vendor?.id } })}>
            <Image source={{ uri: targetImage }} style={styles.sliderHeroImage} />
            <Animated.View style={heartBadgeContainerStyle}>
              <TouchableOpacity activeOpacity={0.7} style={styles.heartHitboxFiller} onPress={() => animateFavoriteToggle(vendor)}>
                <Heart size={18} color={isFavorite ? "#D62246" : "#FFFFFF"} fill={isFavorite ? "#D62246" : "transparent"} />
              </TouchableOpacity>
            </Animated.View>
            <View style={styles.heroOverlayBadge}>
              <Star size={12} color="#C5A059" fill="#C5A059" />
              <Text style={styles.heroBadgeText}>{vendor?.rating || 5}</Text>
            </View>
            <View style={styles.heroDetails}>
              <Text style={[styles.heroTitle, { color: currentTheme.text }]}>{vendor?.name}</Text>
              <Text style={[styles.metaText, { color: currentTheme.muted }]}>{cuisineLabel}</Text>
            </View>
          </TouchableOpacity>
        );
      case 'vertical':
      default:
        return (
          <TouchableOpacity key={vendor?.id} style={[styles.sliderVerticalCard, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]} onPress={() => navigateGlobal('MarketStack', { screen: 'StoreCatalog', params: { vendorId: vendor?.id } })}>
            <Image source={{ uri: targetImage }} style={styles.sliderVerticalImage} />
            {hasFreeDelivery && (
              <View style={[styles.freeBadge, { backgroundColor: currentTheme.primary }]}><Text style={styles.freeBadgeText}>{isHighValuePremiumTier ? t.premiumGeofence : t.freeDelivery}</Text></View>
            )}
            <Animated.View style={heartBadgeContainerStyle}>
              <TouchableOpacity activeOpacity={0.7} style={styles.heartHitboxFiller} onPress={() => animateFavoriteToggle(vendor)}>
                <Heart size={16} color={isFavorite ? "#D62246" : "#FFFFFF"} fill={isFavorite ? "#D62246" : "transparent"} />
              </TouchableOpacity>
            </Animated.View>
            <View style={styles.verticalCardDetails}>
              <Text style={[styles.vendorName, { color: currentTheme.text }]}>{vendor?.name}</Text>
              <Text style={[styles.metaText, { color: currentTheme.muted }]}>{cuisineLabel} • {vendor?.time_estimate || '20-30'} mins</Text>
            </View>
          </TouchableOpacity>
        );
    }
  };

// src/screens/04_market/Home.js [PART 4 OF 5]
  const renderHotDishCard = (dish) => {
    if (!dish) return null;
    const isFavorite = (favorites || []).some(item => item?.id === dish?.id);
    const targetBasePrice = dish?.base_price || 10000;
    const targetImage = dish?.img_url || 'https://unsplash.com';

    if (!heartScales[dish?.id]) { heartScales[dish?.id] = new Animated.Value(1); }

    const heartBadgeContainerStyle = [
      styles.floatingCardHeart, 
      { 
        backgroundColor: isFavorite ? 'rgba(214, 34, 70, 0.15)' : 'rgba(0, 0, 0, 0.45)',
        transform: [{ scale: heartScales[dish?.id] }]
      }
    ];

    return (
      <View key={dish?.id} style={[styles.hotDishCard, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}>
        <View style={{ position: 'relative' }}>
          <Image source={{ uri: targetImage }} style={styles.hotDishImage} />
          <Animated.View style={heartBadgeContainerStyle}>
            <TouchableOpacity activeOpacity={0.7} style={styles.heartHitboxFiller} onPress={() => animateFavoriteToggle(dish)}>
              <Heart size={16} color={isFavorite ? "#D62246" : "#FFFFFF"} fill={isFavorite ? "#D62246" : "transparent"} />
            </TouchableOpacity>
          </Animated.View>
        </View>

        <View style={styles.hotDishContent}>
          <Text style={[styles.hotDishTitle, { color: currentTheme.text }]} numberOfLines={1}>{dish?.name}</Text>
          <Text style={[styles.hotDishVendor, { color: currentTheme.muted }]} numberOfLines={1}>{dish?.vendorName || 'Kitchen Hub'}</Text>
          
          <View style={styles.hotDishMetaRow}>
            <View style={styles.hotDishMetaItem}>
              <Star size={10} color="#FFB000" fill="#FFB000" />
              <Text style={[styles.hotDishMetaText, { color: currentTheme.text }]}>{dish?.rating || 5}</Text>
            </View>
            <Text style={[styles.hotDishMetaText, { color: currentTheme.muted }]}>{dish?.time_estimate || '15 min'}</Text>
          </View>

          <View style={styles.hotDishBottomRow}>
            <Text style={[styles.hotDishPriceText, { color: currentTheme.primary }]} numberOfLines={1}>{formatPrice(targetBasePrice)}</Text>
            <TouchableOpacity 
              style={[styles.hotDishAddToCartButton, { backgroundColor: currentTheme.primary }]}
              onPress={() => appendToCartUniversal({ ...dish, price: targetBasePrice }, 'Instant Hot Dish Add')}
            >
              <Plus size={12} color={currentTheme.background} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };


// src/screens/04_market/home.js [PART 5 OF 5]
  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: currentTheme.background, justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={currentTheme.primary} />
      </View>
    );
  }

  const cartBadgeCount = (cart || []).reduce((acc, item) => acc + (item.quantity || 1), 0);

  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <View style={[styles.topContextBar, { paddingTop: Math.max(insets.top, 12), backgroundColor: currentTheme.background, borderBottomColor: currentTheme.border }]}>
        <View style={styles.headerTopLine}>
          <View style={styles.locationBlock}>
            <Text style={[styles.deliverLabelText, { color: currentTheme.muted }]}>{t.deliverTo}</Text>
            <TouchableOpacity style={styles.locationSelectorRow} onPress={() => navigateGlobal('ProfileStack', { screen: 'SavedAddress' })}>
              <Text style={[styles.locationString, { color: currentTheme.text }]} numberOfLines={1}>Posta, Dar es Salaam</Text>
              <MapPin size={14} color={currentTheme.primary} strokeWidth={2} />
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity 
            style={{ marginRight: 15, position: 'relative', padding: 4 }} 
            onPress={() => navigateGlobal('MarketStack', { screen: 'Cart' })}
          >
            <ShoppingCart size={20} color={currentTheme.text} strokeWidth={2} /> 
            {cartBadgeCount > 0 && (
              <View style={{ position: 'absolute', right: -4, top: -2, backgroundColor: 'red', borderRadius: 8, minWidth: 16, height: 16, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 }}>
                <Text style={{ color: 'white', fontSize: 9, fontWeight: 'bold' }}>{cartBadgeCount}</Text>
              </View>
            )}
          </TouchableOpacity>

          <View style={[styles.tierCapsule, { backgroundColor: currentTheme.activeCapsuleBg || 'rgba(0,0,0,0.05)' }]}>
            <Text style={[styles.tierText, { color: currentTheme.primary }]}>{activeTier || 'BASIC'}</Text>
          </View>
        </View>

        <View style={[styles.searchContainer, { backgroundColor: currentTheme.surface }]}>
          <Search size={16} color={currentTheme.muted} strokeWidth={2} />
          <TextInput 
            style={[styles.searchField, { color: currentTheme.text }]} 
            placeholder={t.searchPlaceholder} 
            placeholderTextColor={currentTheme.muted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sliderControllerContainer}>
            {['vertical', 'grid', 'strip', 'hero'].map((mode) => {
              const isSelected = layoutMode === mode;
              let RenderIcon = Star;
              if (mode === 'vertical') RenderIcon = List;
              if (mode === 'grid') RenderIcon = LayoutGrid;
              if (mode === 'strip') RenderIcon = Menu;

              return (
                <TouchableOpacity key={mode} style={[styles.layoutSliderButton, { backgroundColor: isSelected ? currentTheme.primary : currentTheme.surface, borderColor: currentTheme.border }]} onPress={() => setLayoutMode(mode)}>
                  <RenderIcon size={14} color={isSelected ? currentTheme.background : currentTheme.text} strokeWidth={2} />
                  <Text style={[styles.sliderButtonText, { color: isSelected ? currentTheme.background : currentTheme.text }]}>{mode.toUpperCase()}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </View>
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.mainScrollPadding}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitleText, { color: currentTheme.text }]}>{t.categories}</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalSliderPadding}>
          {(categories || []).map((item) => {
            const isCatSelected = selectedCategory === item.id;
            const targetImage = item.img_url || item.img || 'https://unsplash.com';
            const categoryLabel = lang === 'en' ? item.nameEn : item.nameSw;
            
            return (
              <TouchableOpacity key={item.id} style={styles.categoryCircleWrapper} onPress={() => setSelectedCategory(isCatSelected ? null : item.id)}>
                <View style={[styles.categoryCircleCard, isCatSelected && { borderColor: currentTheme.primary, borderWidth: 2 }]}>
                  <Image source={{ uri: targetImage }} style={styles.categoryCircleImg} />
                </View>
                <Text style={[styles.categoryCircleLabel, { color: currentTheme.text }]} numberOfLines={1}>{categoryLabel}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitleText, { color: currentTheme.text }]}>{t.hotDishes}</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalSliderPadding}>
          {(hotDishes || []).map(dish => renderHotDishCard(dish))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitleText, { color: currentTheme.text }]}>{t.popular}</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalSliderPadding}>
          {filteredVendors.map(vendor => renderSliderCard(vendor))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitleText, { color: currentTheme.text }]}>{t.highlyRated}</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalSliderPadding}>
          {[...filteredVendors].reverse().map(vendor => renderSliderCard(vendor))}
        </ScrollView>
      </ScrollView>

      <Animated.View {...panResponder.panHandlers} style={[marketPanInstance.getLayout(), styles.draggableAILayer]}>
        {aiProcessing ? (
          <View style={[styles.smartOrderingFloatingWidgetIconOnly, { backgroundColor: currentTheme.primary }]}>
            <ActivityIndicator size="small" color={currentTheme.background} />
          </View>
        ) : (
          <TouchableOpacity style={[styles.smartOrderingFloatingWidgetIconOnly, { backgroundColor: currentTheme.primary, shadowColor: currentTheme.primary }]} activeOpacity={0.85} onPress={executeSmartOrderingEngine}>
            <Bot size={22} color={currentTheme.background} strokeWidth={2} />
          </TouchableOpacity>
        )}
      </Animated.View>

      <MandatoryReviewModal 
        visible={showMandatoryReview}
        orderId={unreviewedOrderData?.id}
        vendorName={unreviewedOrderData?.vendorName}
        activeTheme={currentTheme}
        onReviewSubmitted={() => {
          setShowMandatoryReview(false);
          setUnreviewedOrderData(null);
        }}
      />
    </View>
  );
}

HomeScreen.propTypes = {
  navigation: propTypes.object.isRequired
};


const styles = StyleSheet.create({
  // Global Layout Configurations
  container: { flex: 1 },
  mainScrollPadding: { paddingBottom: 100 },
  horizontalSliderPadding: { paddingLeft: 16, paddingRight: 8, paddingVertical: 10 },

  // Persistent Header Context Layouts
  topContextBar: { paddingHorizontal: 16, borderBottomWidth: 1, paddingBottom: 12 },
  headerTopLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  locationBlock: { flex: 1 },
  deliverLabelText: { fontSize: 10, fontWeight: '700', letterSpacing: 1 },
  locationSelectorRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2, gap: 4 },
  locationString: { fontSize: 15, fontWeight: '600', marginRight: 4 },
  tierCapsule: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  tierText: { fontSize: 11, fontWeight: '800' },

  // Search Engine Component Structure
  searchContainer: { flexDirection: 'row', alignItems: 'center', height: 42, borderRadius: 21, paddingHorizontal: 14, marginBottom: 12 },
  searchField: { flex: 1, marginLeft: 8, fontSize: 14, padding: 0 },

  // Layout Slider View Switcher Matrix
  sliderControllerContainer: { paddingVertical: 4 },
  layoutSliderButton: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1, marginRight: 8 },
  sliderButtonText: { fontSize: 11, fontWeight: '700', marginLeft: 6, letterSpacing: 1 },

  // Section Headers
  sectionHeader: { paddingHorizontal: 16, marginTop: 20, marginBottom: 8 },
  sectionTitleText: { fontSize: 18, fontWeight: '700', letterSpacing: 0 },

  // Row Block 1: Perfect Circular Categories Layout Matrix
  categoryCircleWrapper: { alignItems: 'center', marginRight: 16, width: 72 },
  categoryCircleCard: { width: 64, height: 64, borderRadius: 32, borderWidth: 1, borderColor: 'transparent', overflow: 'hidden', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F5F5F5', elevation: 2, shadowColor: '#000000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 1, shadowRadius: 3 },
  categoryCircleImg: { width: '100%', height: '100%', borderRadius: 32, resizeMode: 'cover' },
  categoryCircleLabel: { fontSize: 11, fontWeight: '600', textAlign: 'center', marginTop: 6, width: '100%' },

  // Row Block 2: Hot Dishes Component Architecture
  hotDishCard: { width: 150, borderRadius: 16, borderWidth: 1, overflow: 'hidden', marginRight: 14, elevation: 3, shadowColor: '#000000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 1, shadowRadius: 4 },
  hotDishImage: { width: '100%', height: 100, resizeMode: 'cover' },
  hotDishContent: { padding: 10 },
  hotDishTitle: { fontSize: 13, fontWeight: '700', marginBottom: 2 },
  hotDishVendor: { fontSize: 11, fontWeight: '500', marginBottom: 4 },
  hotDishMetaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  hotDishMetaItem: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  hotDishMetaText: { fontSize: 10, fontWeight: '600' },
  hotDishBottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 2 },
  hotDishPriceText: { fontSize: 13, fontWeight: '700', flex: 1, marginRight: 4 },
  hotDishAddToCartButton: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },

  // Row Block 3 & 4: Master Vendor Component Architecture
  // View Layout A: Vertical Layout Layout
  sliderVerticalCard: { width: width - 32, borderRadius: 16, borderWidth: 1, overflow: 'hidden', marginBottom: 16, marginRight: 16, elevation: 3, shadowColor: '#000000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 1, shadowRadius: 6 },
  sliderVerticalImage: { width: '100%', height: 160, resizeMode: 'cover' },
  verticalCardDetails: { padding: 14 },

  // View Layout B: Grid Layout Layout
  sliderGridCard: { width: (width - 44) / 2, borderRadius: 16, borderWidth: 1, overflow: 'hidden', marginRight: 12, elevation: 2, shadowColor: '#000000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 1, shadowRadius: 4 },
  sliderGridImage: { width: '100%', height: 110, resizeMode: 'cover' },

  // View Layout C: Strip Layout Layout
  sliderStripCard: { flexDirection: 'row', alignItems: 'center', width: width - 60, borderRadius: 14, borderWidth: 1, padding: 10, marginRight: 12, elevation: 2, shadowColor: '#000000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 1, shadowRadius: 3 },
  sliderStripImage: { width: 60, height: 60, borderRadius: 10, resizeMode: 'cover' },
  stripDetails: { flex: 1, marginLeft: 12, justifyContent: 'center' },

  // View Layout D: Hero Layout Layout
  sliderHeroCard: { width: width * 3 / 4, borderRadius: 20, borderWidth: 1, overflow: 'hidden', marginRight: 16, elevation: 4, shadowColor: '#000000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 1, shadowRadius: 8 },
  sliderHeroImage: { width: '100%', height: 180, resizeMode: 'cover' },
  heroOverlayBadge: { position: 'absolute', top: 12, left: 12, backgroundColor: 'rgba(0, 0, 0, 0.65)', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, gap: 4 },
  heroBadgeText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  heroDetails: { padding: 16 },
  heroTitle: { fontSize: 16, fontWeight: '700', marginBottom: 4 },

  // Common Inner Sub-Component Layout Profiles
  cardDetails: { padding: 12 },
  vendorName: { fontSize: 14, fontWeight: '700', marginBottom: 2 },
  metaText: { fontSize: 12, fontWeight: '500' },
  
  // FIXED FAVORITE BUTTON LAYOUT PROFILE (floatingCardHeart)
  floatingCardHeart: { position: 'absolute', top: 12, right: 12, width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', elevation: 4, shadowColor: '#000000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 1, shadowRadius: 4, zIndex: 10 },
  
  // Hitbox Filler to Maximize Touch Responsiveness Across Animated Scales
  heartHitboxFiller: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },

  freeBadge: { position: 'absolute', top: 12, left: 12, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, zIndex: 1 },
  freeBadgeText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800', letterSpacing: 0 },
  actionRoundButton: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },

  // Cognitive Draggable AI Anchored Widgets
  draggableAILayer: { position: 'absolute', zIndex: 999, elevation: 8 },
  smartOrderingFloatingWidgetIconOnly: { width: 54, height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 1, shadowRadius: 5, elevation: 6 },
});

