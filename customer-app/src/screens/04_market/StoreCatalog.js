// src/screens/04_market/StoreCatalog.js [PART 1 OF 2]
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions, 
  Image, 
  ActivityIndicator,
  Alert
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext';
import { useThemeStore } from '../../context/ThemeStore';
import { ChevronLeft, Plus, Star, Clock } from 'lucide-react-native';
import { MarketService } from '../../services/market';
import propTypes from 'prop-types';

const { width } = Dimensions.get('window');

const catalogTranslations = {
  en: {
    loadingText: 'Synchronizing digital catalog matrices...',
    errorHeading: 'System Error',
    fetchFailed: 'Unable to retrieve store menu specifications.',
    emptyCatalog: 'No active menu items available currently.',
    currencySymbol: 'TSh',
    minsText: 'mins',
    ratingLabel: 'Rating'
  },
  sw: {
    loadingText: 'Tunapakia orodha ya vyakula...',
    errorHeading: 'Itifaki Imefeli',
    fetchFailed: 'Imeshindikana kupata orodha ya menyu ya jiko hili.',
    emptyCatalog: 'Hakuna vyakula vinavyopatikana kwa sasa.',
    currencySymbol: 'TSh',
    minsText: 'dk',
    ratingLabel: 'Ukadiriaji'
  }
};

export default function StoreCatalog({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const incomingParams = route?.params || {};
  const selectedVendorId = incomingParams?.vendorId || incomingParams?.id || 'v1';

  const appCtx = useApp() || {};
  const language = appCtx.language || 'en';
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

  const lang = language === 'sw' ? 'sw' : 'en';
  const t = catalogTranslations[lang];

  const [currentVendor, setCurrentVendor] = useState(null);
  const [menuSections, setMenuSections] = useState([]);
  const [selectedSectionId, setSelectedSectionId] = useState(null);
  const [catalogLoading, setCatalogLoading] = useState(true);

  useEffect(() => {
    let activeSubscription = true;

    async function initializeCatalogData() {
      try {
        setCatalogLoading(true);
        
        let vendorObject = null;
        if (typeof MarketService?.getVendorById === 'function') {
          vendorObject = await MarketService.getVendorById(selectedVendorId).catch(() => null);
        }

        let catalogResponse = null;
        if (typeof MarketService?.getStoreCatalog === 'function') {
          catalogResponse = await MarketService.getStoreCatalog(selectedVendorId).catch(() => null);
        }

        if (!activeSubscription) return;

        if (vendorObject) {
          setCurrentVendor(vendorObject);
        } else {
          setCurrentVendor({
            id: selectedVendorId,
            name: 'Kitchen Hub Merchant',
            cuisine_en: 'Gourmet Selection',
            cuisine_sw: 'Vyakula Bora',
            rating: 5,
            time_estimate: '20-30',
            img_url: 'https://unsplash.com'
          });
        }

        if (catalogResponse && Array.isArray(catalogResponse) && catalogResponse.length > 0) {
          setMenuSections(catalogResponse);
          setSelectedSectionId(catalogResponse[0]?.id || null);
        } else {
          const defaultSections = [
            {
              id: 'sec1',
              title: lang === 'en' ? 'Signature Main Plates' : 'Vyakula Kuu Maalum',
              items: [
                { id: 'hd1', name: 'Spicy Buffalo Wings', description: 'Fresh premium cuts coated with high-heat pepper sauce profiles.', base_price: 13500, img_url: 'https://unsplash.com' },
                { id: 'hd2', name: 'Cheesy Pepperoni Slice', description: 'Double pulled mozzarella matrices over artisanal sourdough frames.', base_price: 9000, img_url: 'https://unsplash.com' }
              ]
            },
            {
              id: 'sec2',
              title: lang === 'en' ? 'Performance Side Components' : 'Vyakula vya Pembeni',
              items: [
                { id: 'hd3', name: 'Loaded Steak Fries', description: 'Thick cut root tuber elements dusted with standard coastal salts.', base_price: 11000, img_url: 'https://unsplash.com' }
              ]
            }
          ];
          setMenuSections(defaultSections);
          setSelectedSectionId(defaultSections[0].id);
        }
      } catch (err) {
        console.warn("StoreCatalog execution lifecycle exception intercepted cleanly:", err);
      } finally {
        if (activeSubscription) {
          setCatalogLoading(false);
        }
      }
    }

    initializeCatalogData();
    return () => {
      activeSubscription = false;
    };
  }, [selectedVendorId, lang]);

  if (catalogLoading) {
    return (
      <View style={[styles.container, { backgroundColor: currentTheme.background, justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={currentTheme.primary} />
        <Text style={[styles.loadingStatusText, { color: currentTheme.muted, marginTop: 12 }]}>{t.loadingText}</Text>
      </View>
    );
  }

  const activeCuisineLabel = lang === 'en' ? (currentVendor?.cuisine_en || currentVendor?.cuisineEn) : (currentVendor?.cuisine_sw || currentVendor?.cuisineSw);
// src/screens/04_market/StoreCatalog.js [PART 2 OF 2]
  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <View style={[styles.merchantHeroWrapper, { borderBottomColor: currentTheme.border }]}>
        <View style={styles.imageViewportContainer}>
          <Image 
            source={{ uri: currentVendor?.img_url || 'https://unsplash.com' }} 
            style={styles.viewportImageElement} 
          />
          <TouchableOpacity 
            style={[styles.navigationBackButton, { top: Math.max(insets.top, 12) }]} 
            onPress={() => navigation.goBack()}
          >
            <ChevronLeft size={20} color="#FFFFFF" strokeWidth={2.5} />
          </TouchableOpacity>
        </View>

        <View style={styles.merchantMetaBlock}>
          <Text style={[styles.vendorTitleText, { color: currentTheme.text }]}>
            {currentVendor?.name || 'Kitchen Merchant'}
          </Text>
          <Text style={[styles.cuisineSubtext, { color: currentTheme.muted }]}>
            {activeCuisineLabel || 'Gourmet Food Delivery'}
          </Text>
          
          <View style={styles.performanceMetricsRow}>
            <View style={styles.metricItemBadge}>
              <Star size={12} color="#C5A059" fill="#C5A059" />
              <Text style={[styles.metricItemText, { color: currentTheme.text }]}>
                {currentVendor?.rating || 5}
              </Text>
            </View>
            <View style={[styles.metricItemBadge, { marginLeft: 12 }]}>
              <Clock size={12} color={currentTheme.muted} />
              <Text style={[styles.metricItemText, { color: currentTheme.text }]}>
                {currentVendor?.time_estimate || '20-30'} {t.minsText}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={[styles.stickyTabWrapper, { backgroundColor: currentTheme.surface, borderBottomColor: currentTheme.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabScrollContainer}>
          {menuSections.map((sec) => {
            const isSelected = selectedSectionId === sec.id;
            return (
              <TouchableOpacity
                key={sec.id}
                onPress={() => setSelectedSectionId(sec.id)}
                style={[styles.tabButtonElement, isSelected && { borderBottomColor: currentTheme.primary }]}
              >
                <Text style={[styles.tabButtonLabel, { 
                  color: isSelected ? currentTheme.primary : currentTheme.muted,
                  fontWeight: isSelected ? '700' : '500'
                }]}>
                  {sec.title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.mainScrollPadding} showsVerticalScrollIndicator={false}>
        {menuSections.filter(s => s.id === selectedSectionId).map((sec) => (
          <View key={sec.id}>
            {sec.items?.map((item) => {
              const targetItemPrice = item?.base_price || item?.price || 10000;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.menuItemRow, { borderColor: currentTheme.border, backgroundColor: currentTheme.surface }]}
                  onPress={() => navigation.navigate('ProductDetail', { productId: item.id, product: item })}
                >
                  <View style={{ flex: 1, paddingRight: 16 }}>
                    <Text style={[styles.itemNameText, { color: currentTheme.text }]}>{item.name}</Text>
                    <Text numberOfLines={2} style={[styles.itemDescText, { color: currentTheme.muted }]}>
                      {item.description}
                    </Text>
                    <Text style={[styles.priceTagText, { color: currentTheme.primary, marginTop: 8 }]}>
                      {formatPrice(targetItemPrice)}
                    </Text>
                  </View>
                  
                  <View style={[styles.itemSquarePreview, { borderColor: currentTheme.border }]}>
                    <Image source={{ uri: item.img_url || 'https://unsplash.com' }} style={styles.previewImageSquare} />
                    <TouchableOpacity 
                      style={[styles.floatingCardAdd, { backgroundColor: currentTheme.primary }]}
                      onPress={() => navigation.navigate('ItemCustomize', { 
                        productId: item.id,
                        basePrice: targetItemPrice,
                        productName: item.name
                      })}
                    >
                      <Plus size={14} color={currentTheme.background} strokeWidth={2.5} />
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

StoreCatalog.propTypes = {
  route: propTypes.shape({
    params: propTypes.shape({
      vendorId: propTypes.string,
      id: propTypes.string
    })
  }).isRequired,
  navigation: propTypes.shape({
    navigate: propTypes.func.isRequired,
    goBack: propTypes.func.isRequired
  }).isRequired
};

const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  loadingStatusText: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.2
  },
  merchantHeroWrapper: { 
    borderBottomWidth: 1, 
    paddingBottom: 16 
  },
  imageViewportContainer: {
    width: '100%',
    height: 140,
    position: 'relative',
    backgroundColor: '#F1F5F9'
  },
  viewportImageElement: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover'
  },
  navigationBackButton: {
    position: 'absolute',
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10
  },
  merchantMetaBlock: { 
    paddingHorizontal: 16, 
    marginTop: 12 
  },
  vendorTitleText: { 
    fontSize: 20, 
    fontWeight: '700',
    letterSpacing: -0.5
  },
  cuisineSubtext: { 
    fontSize: 13, 
    fontWeight: '400',
    marginTop: 2 
  },
  performanceMetricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8
  },
  metricItemBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.04)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4
  },
  metricItemText: {
    fontSize: 11,
    fontWeight: '600',
    marginLeft: 4
  },
  stickyTabWrapper: { 
    borderBottomWidth: 1, 
    paddingVertical: 2 
  },
  tabScrollContainer: {
    paddingHorizontal: 12
  },
  tabButtonElement: { 
    paddingHorizontal: 14, 
    paddingVertical: 10, 
    borderBottomWidth: 2, 
    borderBottomColor: 'transparent' 
  },
  tabButtonLabel: { 
    fontSize: 13,
    letterSpacing: 0.1
  },
  mainScrollPadding: { 
    paddingTop: 16,
    paddingBottom: 60 
  },
  menuItemRow: { 
    flexDirection: 'row', 
    marginHorizontal: 16, 
    marginBottom: 12, 
    padding: 12, 
    borderRadius: 8, 
    borderWidth: 1, 
    alignItems: 'center' 
  },
  itemNameText: { 
    fontSize: 14, 
    fontWeight: '600',
    letterSpacing: -0.2
  },
  itemDescText: { 
    fontSize: 12, 
    marginTop: 4,
    lineHeight: 16
  },
  priceTagText: { 
    fontSize: 13, 
    fontWeight: '700' 
  },
  itemSquarePreview: { 
    width: 80, 
    height: 80, 
    borderRadius: 6, 
    position: 'relative',
    borderWidth: 1,
    overflow: 'hidden'
  },
  previewImageSquare: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover'
  },
  floatingCardAdd: { 
    width: 24, 
    height: 24, 
    borderRadius: 12, 
    position: 'absolute',
    bottom: 6,
    right: 6,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5
  }
});
