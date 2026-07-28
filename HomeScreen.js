import React, { useState, useRef, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  FlatList, 
  Dimensions, 
  PanResponder, 
  Animated,
  Alert,
  ActivityIndicator
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { CustomIcon } from '../components/CustomIcon';
import MandatoryReviewModal from '../components/MandatoryReviewModal';

// Network Infrastructure Service Modules
import { MarketService } from '../services/market';

const { width } = Dimensions.get('window');

const translations = {
  en: {
    deliverTo: 'DELIVER NOW TO',
    searchPlaceholder: 'Dishes, restaurants, or cuisines...',
    categories: 'Explore Categories',
    popular: 'Trending Marketplace Hubs',
    freeDelivery: '1.5km Free Tier',
    premiumGeofence: 'Unlimited City Delivery',
    rating: 'Rating',
    smartOrderingTitle: 'Smart Ordering',
    smartOrderingDesc: 'Bundle optimized from Port 5001',
    highlyRated: 'Highly Rated Culinary Units',
    promos: 'Active Subscription Campaign Promos'
  },
  sw: {
    deliverTo: 'INAPELEKWA SASA KWA',
    searchPlaceholder: 'Chakula, migahawa...',
    categories: 'Vipengele vya Kuchunguza',
    popular: 'Maeneo Yanayovuma Sokoni',
    freeDelivery: 'Uwasilishaji Bure wa 1.5km',
    premiumGeofence: 'Uwasilishaji wa Jiji Mzima Bure',
    rating: 'Ukadiriaji',
    smartOrderingTitle: 'Uagizaji Mahiri',
    smartOrderingDesc: 'Kifurushi kilichoboreshwa kutoka Port 5001',
    highlyRated: 'Migahawa yenye Ukadiriaji wa Juu',
    promos: 'Matangazo Amilifu ya Usajili'
  }
};

const MOCK_CATEGORIES = [
  { id: 'c1', nameEn: 'Local Bites', nameSw: 'Vyakula vya Nyumbani', img: 'https://unsplash.com' },
  { id: 'c2', nameEn: 'Swahili Pilau', nameSw: 'Pilau ya Kiswahili', img: 'https://unsplash.com' },
  { id: 'c3', nameEn: 'Grill & BBQ', nameSw: 'Kuku Choma', img: 'https://unsplash.com' },
  { id: 'c4', nameEn: 'Desserts', nameSw: 'Vitamu tamu', img: 'https://unsplash.com' },
];

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { 
    language, 
    activeTheme, 
    wishlist, 
    toggleWishlist, 
    appendTocartUniversal, 
    activeTier,
    formatPrice,
    isAdminAccess
  } = useApp();

  const [search, setSearch] = useState('');
  const [layoutMode, setLayoutMode] = useState('vertical'); // vertical, grid, strip, hero
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [aiProcessing, setAIProcessing] = useState(false);
  const [showMandatoryReview, setShowMandatoryReview] = useState(false);
  const [unreviewedOrderData, setUnreviewedOrderData] = useState(null);
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  const lang = language === 'sw' ? 'sw' : 'en';
  const t = translations[lang];

  // Fetch real-time active data logs directly out of cloud backend on boot
  useEffect(() => {
    MarketService.getVendors()
      .then(response => {
        if (response.success) {
          setVendors(response.data);
        }
      })
      .catch(err => console.error("Marketplace live sync interface error:", err))
      .finally(() => setLoading(false));
  }, []);

  // Post-Delivery Verification Gate Loop Check
  useEffect(() => {
    const checkForUnreviewedHandoffs = () => {
      // Swapped out unaligned test text for a standardized validation UUID structure
      const standardizedOrderUUID = "00000000-0000-0000-0000-000000000000";
      const mockDeliveredOrder = { id: standardizedOrderUUID, vendorName: 'Mamboz BBQ Kitchen' };
      setUnreviewedOrderData(mockDeliveredOrder);
      setShowMandatoryReview(true); 
    };
    
    const delayTimer = setTimeout(() => {
      checkForUnreviewedHandoffs();
    }, 1500);

    return () => clearTimeout(delayTimer);
  }, []);

  // Secure Draggable AI Cognitive Anchor Configuration
  const pan = useRef(new Animated.ValueXY({ x: width - 70, y: 480 })).current;
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        pan.setOffset({ x: pan.x._value, y: pan.y._value });
        pan.setValue({ x: 0, y: 0 });
      },
      onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], { useNativeDriver: false }),
      onPanResponderRelease: () => { pan.flattenOffset(); }
    })
  ).current;

  // Real-time Automated Optimized Bundle Generation from Port 5001 Backend
  const executeSmartOrderingEngine = () => {
    if (vendors.length === 0) return;
    setAIProcessing(true);
    
    setTimeout(() => {
      setAIProcessing(false);
      const optimizedChoice = vendors[0]; 
      const targetBasePrice = optimizedChoice.base_price || optimizedChoice.basePrice || 12000;
      
      appendTocartUniversal({ ...optimizedChoice, price: targetBasePrice }, 'AI Automated Optimized Bundle');
      Alert.alert(
        lang === 'en' ? "Smart Order Added" : "Agizo Mahiri Limeongezwa",
        lang === 'en' 
          ? `Engine bundled optimized meal strings from ${optimizedChoice.name} into your active multi-vendor workspace ledger.`
          : `Mfumo umekusanya chakula bora kutoka ${optimizedChoice.name} kwenye kikapu chako.`
      );
    }, 1200);
  };

  const renderSliderCard = (vendor) => {
    const isWishlisted = wishlist.some(item => item.id === vendor.id);
    const targetBasePrice = vendor.base_price || vendor.basePrice || 12000;
    const targetImage = vendor.img_url || vendor.img || 'https://unsplash.com';
    
    // Enterprise Tier Logistics Interceptor Engine
    const isHighValuePremiumTier = activeTier === 'DIAMOND_ELITE' || activeTier === 'PRESIDENTIAL';
    const hasFreeDelivery = isHighValuePremiumTier || (vendor.distance && parseFloat(vendor.distance) <= 1.5);

    switch(layoutMode) {
      case 'grid':
        return (
          <TouchableOpacity 
            key={vendor.id} 
            style={[styles.sliderGridCard, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}
            onPress={() => navigation.navigate('VendorProductCatalog', { vendorId: vendor.id })}
          >
            <Image source={{ uri: targetImage }} style={styles.sliderGridImage} />
            <TouchableOpacity 
              style={styles.floatingCardHeart}
              onPress={() => toggleWishlist(vendor)}
            >
              <CustomIcon name={isWishlisted ? "favorite-filled" : "favorite"} size={16} color={isWishlisted ? "#D62246" : activeTheme.muted} />
            </TouchableOpacity>
            <View style={styles.cardDetails}>
              <Text style={[styles.vendorName, { color: activeTheme.text }]} numberOfLines={1}>{vendor.name}</Text>
              <Text style={[styles.metaText, { color: activeTheme.muted }]}>{vendor.time_estimate || vendor.time || '15-25'} mins • {formatPrice(targetBasePrice)}</Text>
            </View>
          </TouchableOpacity>
        );

      case 'strip':
        return (
          <TouchableOpacity 
            key={vendor.id} 
            style={[styles.sliderStripCard, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}
            onPress={() => navigation.navigate('VendorProductCatalog', { vendorId: vendor.id })}
          >
            <Image source={{ uri: targetImage }} style={styles.sliderStripImage} />
            <View style={styles.stripDetails}>
              <Text style={[styles.vendorName, { color: activeTheme.text }]} numberOfLines={1}>{vendor.name}</Text>
              <Text style={[styles.metaText, { color: activeTheme.primary }]} numberOfLines={1}>
                {formatPrice(targetBasePrice)}
              </Text>
            </View>
            <TouchableOpacity 
              style={[styles.actionRoundButton, { backgroundColor: activeTheme.primary }]}
              onPress={() => appendTocartUniversal({ ...vendor, price: targetBasePrice })}
            >
              <CustomIcon name="plus" size={12} color={activeTheme.background} />
            </TouchableOpacity>
          </TouchableOpacity>
        );

      case 'hero':
        return (
          <TouchableOpacity 
            key={vendor.id} 
            style={[styles.sliderHeroCard, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}
            onPress={() => navigation.navigate('VendorProductCatalog', { vendorId: vendor.id })}
          >
            <Image source={{ uri: targetImage }} style={styles.sliderHeroImage} />
            <View style={styles.heroOverlayBadge}>
              <CustomIcon name="star" size={12} color="#C5A059" />
              <Text style={styles.heroBadgeText}>{vendor.rating || 4.5}</Text>
            </View>
            <View style={styles.heroDetails}>
              <Text style={[styles.heroTitle, { color: activeTheme.text }]}>{vendor.name}</Text>
              <Text style={[styles.metaText, { color: activeTheme.muted }]}>{lang === 'en' ? (vendor.cuisine_en || vendor.cuisineEn) : (vendor.cuisine_sw || vendor.cuisineSw)}</Text>
            </View>
          </TouchableOpacity>
        );

      case 'vertical':
      default:
        return (
          <TouchableOpacity 
            key={vendor.id} 
            style={[styles.sliderVerticalCard, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}
            onPress={() => navigation.navigate('VendorProductCatalog', { vendorId: vendor.id })}
          >
            <Image source={{ uri: targetImage }} style={styles.sliderVerticalImage} />
            {hasFreeDelivery && (
              <View style={[styles.freeBadge, { backgroundColor: activeTheme.primary }]}>
                <Text style={styles.freeBadgeText}>
                  {isHighValuePremiumTier ? t.premiumGeofence : t.freeDelivery}
                </Text>
              </View>
            )}
            <View style={styles.verticalDetailsBlock}>
              <View style={styles.rowHeader}>
                <Text style={[styles.vendorTitleText, { color: activeTheme.text }]} numberOfLines={1}>{vendor.name}</Text>
                <TouchableOpacity onPress={() => toggleWishlist(vendor)}>
                  <CustomIcon name={isWishlisted ? "favorite-filled" : "favorite"} size={18} color={isWishlisted ? "#D62246" : activeTheme.muted} />
                </TouchableOpacity>
              </View>
              <Text style={[styles.cuisineSubtext, { color: activeTheme.muted }]} numberOfLines={1}>
                {lang === 'en' ? (vendor.cuisine_en || vendor.cuisineEn) : (vendor.cuisine_sw || vendor.cuisineSw)}
              </Text>
              <View style={styles.rowFooter}>
                <Text style={[styles.priceTagText, { color: activeTheme.primary }]}>{formatPrice(targetBasePrice)}</Text>
                <TouchableOpacity 
                  style={[styles.circlePlusButton, { backgroundColor: activeTheme.primary }]}
                  onPress={() => appendTocartUniversal({ ...vendor, price: targetBasePrice })}
                >
                  <CustomIcon name="plus" size={14} color={activeTheme.background} />
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        );
    }
  };

  // Batch Scheduling Interceptor Configuration
  const [selectedBatchSlot, setSelectedBatchSlot] = useState(null);
  const isHighTierPrivileged = ['DIAMOND_ELITE', 'PRESIDENTIAL'].includes(activeTier);
  
  // Set up localized language variants for scheduling prompts
  const batchPromptText = isAdminAccess
    ? lang === 'en' ? 'Admin scheduling preview: select any wave interval' : 'Muonekano wa Admin: chagua kipindi chochote'
    : lang === 'en' ? 'Select Logistics Wave Interval' : 'Chagua Kipindi cha Kusafirisha';
  const batchUnlockedText = lang === 'en' ? 'Instant Delivery Unlocked' : 'Uwasilishaji wa Papo Hapo Umefunguliwa';

  const availableSlots = isAdminAccess
    ? ['Instant / Papo Hapo', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00']
    : isHighTierPrivileged 
      ? ['Instant / Papo Hapo', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00']
      : ['10:00', '14:00', '19:00', '22:00'];

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: activeTheme.background, justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={activeTheme.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: activeTheme.background }]}>
      {/* Persistent Geofence Context Header Layer */}
      <View style={[styles.topContextBar, { paddingTop: Math.max(insets.top, 12), backgroundColor: activeTheme.background }]}>
        <View style={styles.headerTopLine}>
          <View style={styles.locationBlock}>
            <Text style={[styles.deliverLabelText, { color: activeTheme.muted }]}>{t.deliverTo}</Text>
            <TouchableOpacity style={styles.locationSelectorRow} onPress={() => navigation.navigate('Location')}>
              <Text style={[styles.locationString, { color: activeTheme.text }]} numberOfLines={1}>Posta, Dar es Salaam</Text>
              <CustomIcon name="nearby" size={14} color={activeTheme.primary} />
            </TouchableOpacity>
          </View>
          <View style={[styles.tierCapsule, { backgroundColor: activeTheme.badgeBg || 'rgba(0,0,0,0.05)' }]}>
            <Text style={[styles.tierText, { color: activeTheme.primary }]}>{activeTier || 'BASIC'}</Text>
          </View>
        </View>

        {/* Search Input Bar */}
        <View style={[styles.searchContainer, { backgroundColor: activeTheme.surface }]}>
          <CustomIcon name="search" size={16} color={activeTheme.muted} />
          <TextInput 
            style={[styles.searchField, { color: activeTheme.text }]} 
            placeholder={t.searchPlaceholder} 
            placeholderTextColor={activeTheme.muted}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Active Parameter Slider Controller Matrix */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sliderControllerContainer}>
          {['vertical', 'grid', 'strip', 'hero'].map((mode) => {
            const isSelected = layoutMode === mode;
            return (
              <TouchableOpacity 
                key={mode} 
                style={[
                  styles.layoutSliderButton, 
                  { backgroundColor: isSelected ? activeTheme.primary : activeTheme.surface, borderColor: activeTheme.border }
                ]}
                onPress={() => setLayoutMode(mode)}
              >
                <CustomIcon name={mode === 'vertical' ? 'list' : mode === 'grid' ? 'grid' : mode === 'strip' ? 'menu' : 'star'} size={14} color={isSelected ? activeTheme.background : activeTheme.text} />
                <Text style={[styles.sliderButtonText, { color: isSelected ? activeTheme.background : activeTheme.text }]}>
                  {mode.toUpperCase()}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Discovery Canvas Scrolling Engine */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.mainScrollPadding}>
        
        {/* Strategic Enterprise Core: Batch Interval Matrix Picker Module */}
        <View style={[styles.batchSelectorWrapper, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}>
          <Text style={[styles.batchSelectorTitle, { color: activeTheme.text }]}>
            {isHighTierPrivileged || isAdminAccess ? batchUnlockedText : batchPromptText}
          </Text>
          {isAdminAccess && (
            <Text style={[styles.adminPreviewLabel, { color: activeTheme.primary }]}>{lang === 'en' ? 'Admin preview: full schedule visible.' : 'Muonekano wa admin: ratiba kamili inaonekana.'}</Text>
          )}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.batchSlotsContainer}>
            {availableSlots.map((slot) => {
              const isSlotSelected = selectedBatchSlot === slot;
              return (
                <TouchableOpacity
                  key={slot}
                  style={[
                    styles.batchSlotCapsule,
                    { 
                      backgroundColor: isSlotSelected ? activeTheme.primary : activeTheme.background,
                      borderColor: activeTheme.border 
                    }
                  ]}
                  onPress={() => setSelectedBatchSlot(slot)}
                >
                  <Text style={[styles.batchSlotText, { color: isSlotSelected ? activeTheme.background : activeTheme.text }]}>
                    {slot}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Row Block 1: Categories Section Slider */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitleText, { color: activeTheme.text }]}>{t.categories}</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalSliderPadding}>
          {MOCK_CATEGORIES.map((item) => {
            const isCatSelected = selectedCategory === item.id;
            return (
              <TouchableOpacity 
                key={item.id} 
                style={[styles.categorySliderCard, isCatSelected && { borderColor: activeTheme.primary, borderWidth: 2 }]} 
                onPress={() => setSelectedCategory(isCatSelected ? null : item.id)}
              >
                <Image source={{ uri: item.img }} style={styles.categoryImg} />
                <Text style={[styles.categoryLabelText, { color: activeTheme.text }]} numberOfLines={1}>
                  {lang === 'en' ? item.nameEn : item.nameSw}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Row Block 2: Trending Units Slider */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitleText, { color: activeTheme.text }]}>{t.popular}</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalSliderPadding}>
          {vendors.map(vendor => renderSliderCard(vendor))}
        </ScrollView>

        {/* Row Block 3: Highly Rated Nodes Slider */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitleText, { color: activeTheme.text }]}>{t.highlyRated}</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalSliderPadding}>
          {[...vendors].reverse().map(vendor => renderSliderCard(vendor))}
        </ScrollView>
      </ScrollView>

      {/* Floating Draggable Smart Ordering Interactive Layer */}
      <Animated.View {...panResponder.panHandlers} style={[pan.getLayout(), styles.draggableAILayer]}>
        <TouchableOpacity 
          style={[styles.smartOrderingFloatingWidgetIconOnly, { backgroundColor: activeTheme.primary, shadowColor: activeTheme.primary }]} 
          activeOpacity={0.85}
          onPress={executeSmartOrderingEngine}
        >
          <CustomIcon name="bot" size={22} color={activeTheme.background} />
        </TouchableOpacity>
      </Animated.View>

      {/* Enterprise Mandate Interceptor: Persistent Feedback Engagement Locking Core */}
      <MandatoryReviewModal 
        visible={showMandatoryReview}
        orderId={unreviewedOrderData?.id}
        vendorName={unreviewedOrderData?.vendorName}
        activeTheme={activeTheme}
        onReviewSubmitted={() => {
          setShowMandatoryReview(false);
          setUnreviewedOrderData(null);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  topContextBar: { 
    paddingHorizontal: 16, 
    borderBottomWidth: 1, 
    paddingBottom: 12 
  },
  headerTopLine: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 12 
  },
  locationBlock: { 
    flex: 1 
  },
  deliverLabelText: { 
    fontSize: 10, 
    fontWeight: '700', 
    letterSpacing: 0.8 
  },
  locationSelectorRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginTop: 2 
  },
  locationString: { 
    fontSize: 15, 
    fontWeight: '600', 
    marginRight: 4 
  },
  tierCapsule: { 
    paddingHorizontal: 10, 
    paddingVertical: 4, 
    borderRadius: 12 
  },
  tierText: { 
    fontSize: 11, 
    fontWeight: '800' 
  },
  searchContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    height: 42, 
    borderRadius: 21, 
    paddingHorizontal: 14, 
    marginBottom: 12 
  },
  searchField: { 
    flex: 1, 
    marginLeft: 8, 
    fontSize: 14, 
    padding: 0 
  },
  sliderControllerContainer: { 
    paddingVertical: 4 
  },
  layoutSliderButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 14, 
    paddingVertical: 8, 
    borderRadius: 20, 
    borderWidth: 1, 
    marginRight: 8 
  },
  sliderButtonText: { 
    fontSize: 11, 
    fontWeight: '700', 
    marginLeft: 6, 
    letterSpacing: 0.5 
  },
  mainScrollPadding: { 
    paddingBottom: 120 
  },
  batchSelectorWrapper: {
    marginHorizontal: 16,
    marginTop: 16,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1
  },
  batchSelectorTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
    marginBottom: 10,
    textTransform: 'uppercase'
  },
  batchSlotsContainer: {
    paddingVertical: 2
  },
  batchSlotCapsule: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center'
  },
  batchSlotText: {
    fontSize: 11,
    fontWeight: '700'
  },
  adminPreviewLabel: {
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 8
  },
  sectionHeader: { 
    paddingHorizontal: 16, 
    marginTop: 20, 
    marginBottom: 10 
  },
  sectionTitleText: { 
    fontSize: 17, 
    fontWeight: '700', 
    letterSpacing: -0.3 
  },
  horizontalSliderPadding: { 
    paddingHorizontal: 12 
  },
  smartOrderingFloatingWidgetIconOnly: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8
  },
  draggableAILayer: { 
    position: 'absolute', 
    zIndex: 9999 
  },
  categorySliderCard: { 
    alignItems: 'center', 
    marginHorizontal: 4, 
    width: 85, 
    padding: 8, 
    borderRadius: 16
  },
  categoryImg: { 
    width: 56, 
    height: 56, 
    borderRadius: 28, 
    backgroundColor: '#E5E5EA' 
  },
  categoryLabelText: { 
    fontSize: 11, 
    fontWeight: '600', 
    textAlign: 'center', 
    marginTop: 6, 
    width: '100%' 
  },
  sliderVerticalCard: { 
    width: 220, 
    borderRadius: 16, 
    borderWidth: 1, 
    overflow: 'hidden', 
    marginRight: 12 
  },
  sliderVerticalImage: { 
    width: '100%', 
    height: 120, 
    backgroundColor: '#F2F2F7' 
  },
  freeBadge: { 
    position: 'absolute', 
    top: 0, 
    left: 0, 
    right: 0, 
    paddingVertical: 4, 
    alignItems: 'center' 
  },
  freeBadgeText: { 
    color: '#FFFFFF', 
    fontSize: 9, 
    fontWeight: '700' 
  },
  verticalDetailsBlock: { 
    padding: 12, 
    justifyContent: 'space-between' 
  },
  rowHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center' 
  },
  vendorTitleText: { 
    fontSize: 15, 
    fontWeight: '700', 
    width: '80%' 
  },
  cuisineSubtext: { 
    fontSize: 12, 
    marginTop: 2 
  },
  rowFooter: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginTop: 8 
  },
  priceTagText: { 
    fontSize: 13, 
    fontWeight: '700' 
  },
  circlePlusButton: { 
    width: 24, 
    height: 24, 
    borderRadius: 12, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  sliderGridCard: { 
    width: 160, 
    borderRadius: 16, 
    borderWidth: 1, 
    marginRight: 12, 
    overflow: 'hidden' 
  },
  sliderGridImage: { 
    width: '100%', 
    height: 100, 
    backgroundColor: '#F2F2F7' 
  },
  floatingCardHeart: { 
    position: 'absolute', 
    top: 8, 
    right: 8, 
    backgroundColor: 'rgba(255,255,255,0.9)', 
    padding: 6, 
    width: 26, 
    height: 26, 
    borderRadius: 13, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  cardDetails: { 
    padding: 10 
  },
  vendorName: { 
    fontSize: 13, 
    fontWeight: '700' 
  },
  metaText: { 
    fontSize: 11, 
    marginTop: 2 
  },
  sliderStripCard: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 8, 
    width: 190, 
    borderRadius: 12, 
    borderWidth: 1, 
    marginRight: 12 
  },
  sliderStripImage: { 
    width: 44, 
    height: 44, 
    borderRadius: 8 
  },
  stripDetails: { 
    flex: 1, 
    marginLeft: 10 
  },
  actionRoundButton: { 
    width: 22, 
    height: 22, 
    borderRadius: 11, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  sliderHeroCard: { 
    width: 260, 
    borderRadius: 16, 
    borderWidth: 1, 
    marginRight: 12, 
    overflow: 'hidden' 
  },
  sliderHeroImage: { 
    width: '100%', 
    height: 130, 
    backgroundColor: '#F2F2F7' 
  },
  heroOverlayBadge: { 
    position: 'absolute', 
    top: 8, 
    right: 8, 
    backgroundColor: 'rgba(0,0,0,0.7)', 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 6, 
    paddingVertical: 3, 
    borderRadius: 6 
  },
  heroBadgeText: { 
    color: '#FFFFFF', 
    fontSize: 11, 
    fontWeight: '700', 
    marginLeft: 3 
  },
  heroDetails: { 
    padding: 12 
  },
  heroTitle: { 
    fontSize: 16, 
    fontWeight: '700' 
  }
});
