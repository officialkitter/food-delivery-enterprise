// src/screens/04_market/ProductDetail.js [PART 1 OF 2]
import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions, 
  Image, 
  Animated, 
  Alert 
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext';
import { useThemeStore } from '../../context/ThemeStore';
import { Heart, ChevronLeft } from 'lucide-react-native';
import propTypes from 'prop-types';

const { width } = Dimensions.get('window');

const pageTranslations = {
  en: {
    netMass: 'Base Net Mass Specification',
    nutrition: 'Nutritional Architecture',
    composition: 'Composition Summary',
    basePrice: 'BASE PRICE TIER',
    configure: 'Configure Layout Options',
    proteins: 'Proteins',
    carbs: 'Carbohydrates',
    fats: 'Fats',
    energy: 'Total Energy',
    fallbackName: 'Deconstructed Meal Box',
    fallbackDesc: 'Premium fresh structural ingredient profiles curated dynamically by the local kitchen hub matrices.'
  },
  sw: {
    netMass: 'Uzito wa Msingi wa Bidhaa',
    nutrition: 'Muundo wa Lishe',
    composition: 'Muhtasari wa Viungo',
    basePrice: 'KIWANGO CHA BEI',
    configure: 'Rekebisha Chaguzi za Chakula',
    proteins: 'Protini',
    carbs: 'Wanga',
    fats: 'Mafuta',
    energy: 'Nishati Kamili',
    fallbackName: 'Chakula Mchanganyiko Maalum',
    fallbackDesc: 'Viungo vya kiwango cha juu vilivyochaguliwa kwa uangalifu na jiko kuu la eneo lako.'
  }
};

export default function ProductDetail({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const incomingParams = route?.params || {};
  const productData = incomingParams?.product || incomingParams?.item || {};
  
  const appCtx = useApp() || {};
  const language = appCtx.language || 'en';
  const favorites = appCtx.favorites || [];
  const toggleFavorite = appCtx.toggleFavorite || (() => Alert.alert("Error", "Favorite system is unavailable."));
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
  const t = pageTranslations[lang];

  const productId = productData?.id || incomingParams?.productId || 'fallback_id';
  const finalPrice = productData?.base_price || productData?.basePrice || productData?.price || 15000;
  const isFavorite = (favorites || []).some(item => item?.id === productId);
  
  const heartScaleInstance = useRef(new Animated.Value(1)).current;

  const animateFavoriteAction = () => {
    Animated.sequence([
      Animated.timing(heartScaleInstance, { toValue: 0.7, duration: 90, useNativeDriver: true }),
      Animated.spring(heartScaleInstance, { toValue: 1.2, friction: 3, tension: 40, useNativeDriver: true }),
      Animated.timing(heartScaleInstance, { toValue: 1, duration: 70, useNativeDriver: true })
    ]).start();

    toggleFavorite({
      id: productId,
      name: productData?.name || t.fallbackName,
      base_price: finalPrice,
      img_url: productData?.img_url || 'https://unsplash.com'
    });
  };

  const mockMacros = [
    { label: t.proteins, value: productData?.macros?.proteins || '42g' },
    { label: t.carbs, value: productData?.macros?.carbs || '18g' },
    { label: t.fats, value: productData?.macros?.fats || '12g' },
    { label: t.energy, value: productData?.macros?.energy || '348 kcal' }
  ];
// src/screens/04_market/ProductDetail.js [PART 2 OF 2]
  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <ScrollView contentContainerStyle={styles.mainScrollPadding} showsVerticalScrollIndicator={false}>
        <View style={styles.imageViewportContainer}>
          <Image 
            source={{ uri: productData?.img_url || 'https://unsplash.com' }} 
            style={styles.viewportImageElement} 
          />
          <TouchableOpacity 
            style={[styles.navigationBackButton, { top: Math.max(insets.top, 12) }]} 
            onPress={() => navigation.goBack()}
          >
            <ChevronLeft size={20} color="#FFFFFF" strokeWidth={2.5} />
          </TouchableOpacity>
        </View>

        <View style={styles.verticalDetailsBlock}>
          <View style={styles.rowHeader}>
            <Text style={[styles.vendorTitleText, { color: currentTheme.text }]} numberOfLines={2}>
              {productData?.name || t.fallbackName}
            </Text>
            <Animated.View style={{ transform: [{ scale: heartScaleInstance }] }}>
              <TouchableOpacity 
                style={[styles.floatingCardHeart, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}
                activeOpacity={0.7}
                onPress={animateFavoriteAction}
              >
                <Heart 
                  size={16} 
                  color={isFavorite ? currentTheme.primary : currentTheme.muted} 
                  fill={isFavorite ? currentTheme.primary : "transparent"} 
                />
              </TouchableOpacity>
            </Animated.View>
          </View>
          
          <Text style={[styles.cuisineSubtext, { color: currentTheme.muted }]}>
            {t.netMass}: {productData?.net_mass || productData?.netMass || '450g'}
          </Text>

          <Text style={[styles.macroSectionLabel, { color: currentTheme.text }]}>{t.nutrition}</Text>
          <View style={styles.macroMatrixGrid}>
            {mockMacros.map((macro, idx) => (
              <View 
                key={`macro-metric-${idx}`} 
                style={[styles.macroBox, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}
              >
                <Text style={[styles.macroVal, { color: currentTheme.text }]}>{macro.value}</Text>
                <Text style={[styles.macroLbl, { color: currentTheme.muted }]}>{macro.label}</Text>
              </View>
            ))}
          </View>

          <Text style={[styles.macroSectionLabel, { color: currentTheme.text }]}>{t.composition}</Text>
          <Text style={[styles.bodyDescription, { color: currentTheme.text }]}>
            {productData?.description || t.fallbackDesc}
          </Text>
        </View>
      </ScrollView>

      <View style={[styles.actionAnchorFooter, { paddingBottom: Math.max(insets.bottom, 12), backgroundColor: currentTheme.surface, borderTopColor: currentTheme.border }]}>
        <View style={styles.priceLayoutGroup}>
          <Text style={[styles.priceLabel, { color: currentTheme.muted }]}>{t.basePrice}</Text>
          <Text style={[styles.invoicePrice, { color: currentTheme.text }]} numberOfLines={1}>
            {formatPrice(finalPrice)}
          </Text>
        </View>
        
        <TouchableOpacity 
          style={[styles.primaryActionButton, { backgroundColor: currentTheme.primary }]}
          onPress={() => navigation.navigate('ItemCustomize', { 
            productId: productId,
            basePrice: finalPrice,
            productName: productData?.name || t.fallbackName
          })}
        >
          <Text style={styles.primaryActionText}>{t.configure}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

ProductDetail.propTypes = {
  route: propTypes.shape({
    params: propTypes.shape({
      productId: propTypes.string,
      product: propTypes.object,
      item: propTypes.object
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
  imageViewportContainer: {
    width: '100%',
    height: 240,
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
  verticalDetailsBlock: { 
    padding: 16 
  },
  rowHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'flex-start' 
  },
  vendorTitleText: { 
    fontSize: 20, 
    fontWeight: '700', 
    flex: 1, 
    marginRight: 16,
    letterSpacing: -0.5
  },
  floatingCardHeart: { 
    width: 36, 
    height: 36, 
    borderRadius: 18, 
    alignItems: 'center', 
    justifyContent: 'center', 
    borderWidth: 1
  },
  cuisineSubtext: { 
    fontSize: 13, 
    fontWeight: '500',
    marginTop: 6, 
    marginBottom: 16 
  },
  macroSectionLabel: { 
    fontSize: 11, 
    fontWeight: '700', 
    letterSpacing: 0.8, 
    textTransform: 'uppercase', 
    marginTop: 20, 
    marginBottom: 10 
  },
  macroMatrixGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    marginHorizontal: -4 
  },
  macroBox: { 
    flex: 1, 
    minWidth: (width - 40) / 2, 
    margin: 4, 
    padding: 12, 
    borderRadius: 8, 
    borderWidth: 1 
  },
  macroVal: { 
    fontSize: 15, 
    fontWeight: '700' 
  },
  macroLbl: { 
    fontSize: 11, 
    marginTop: 2, 
    fontWeight: '500' 
  },
  bodyDescription: { 
    fontSize: 13, 
    lineHeight: 19,
    fontWeight: '400'
  },
  mainScrollPadding: { 
    paddingBottom: 130 
  },
  actionAnchorFooter: { 
    position: 'absolute', 
    bottom: 0, 
    left: 0, 
    right: 0, 
    borderTopWidth: 1, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingHorizontal: 16,
    paddingTop: 12
  },
  priceLayoutGroup: {
    flex: 1,
    paddingRight: 12
  },
  priceLabel: { 
    fontSize: 9, 
    fontWeight: '700',
    letterSpacing: 0.5
  },
  invoicePrice: { 
    fontSize: 18, 
    fontWeight: '700',
    marginTop: 2
  },
  primaryActionButton: { 
    height: 44, 
    paddingHorizontal: 20, 
    borderRadius: 8, 
    justifyContent: 'center', 
    alignItems: 'center',
    minWidth: 170
  },
  primaryActionText: { 
    color: '#FFFFFF', 
    fontSize: 13, 
    fontWeight: '700' 
  }
});
