import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext';
import { useThemeStore } from '../../context/ThemeStore';
import { Heart } from 'lucide-react-native';
import PropTypes from 'prop-types';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 40) / 2;

const gridTranslations = {
  en: {
    heading: 'Visual Architecture Grid'
  },
  sw: {
    heading: 'Mfumo wa Muonekano wa Mtandao'
  }
};

const MOCK_GRID_ITEMS = [
  { id: 'g1', title: 'Macro Bowl', height: 210, base_price: 14000 },
  { id: 'g2', title: 'Salmon Slices', height: 150, base_price: 18500 },
  { id: 'g3', title: 'Wagyu Burger', height: 160, base_price: 15000 },
  { id: 'g4', title: 'Broccolini Spritz', height: 220, base_price: 6500 },
  { id: 'g5', title: 'Avocado Mash', height: 140, base_price: 8000 },
  { id: 'g6', title: 'Protein Shake', height: 180, base_price: 7500 }
];

export default function AsymmetricGrid({ navigation }) {
  const insets = useSafeAreaInsets();
  const appCtx = useApp() || {};
  const language = appCtx.language || 'en';
  const favorites = appCtx.favorites || [];
  const toggleFavorite = appCtx.toggleFavorite || (() => {});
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
  const t = gridTranslations[lang];

  const leftColumnItems = MOCK_GRID_ITEMS.filter((_, idx) => idx % 2 === 0);
  const rightColumnItems = MOCK_GRID_ITEMS.filter((_, idx) => idx % 2 !== 0);

  const renderGridCard = (item) => {
    const isFavorite = (favorites || []).some(fav => fav?.id === item?.id);
    return (
      <TouchableOpacity
        key={item.id}
        style={[styles.masonryCardFrame, { height: item.height, borderColor: currentTheme.border, backgroundColor: currentTheme.surface }]}
        onPress={() => navigation.navigate('ProductDetail', { productId: item.id, item: item })}
      >
        <View style={[styles.mediaPlaceholderBlock, { backgroundColor: currentTheme.border }]} />
        <View style={styles.textDetailsLayout}>
          <Text style={[styles.itemCardTitle, { color: currentTheme.text }]} numberOfLines={1}>{item.title}</Text>
          <Text style={[styles.itemCardPrice, { color: currentTheme.primary }]}>{formatPrice(item.base_price)}</Text>
        </View>
        <TouchableOpacity 
          style={[styles.heartOverlayAnchor, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}
          activeOpacity={0.7}
          onPress={() => toggleFavorite({ id: item.id, name: item.title, base_price: item.base_price, img_url: 'https://unsplash.com' })}
        >
          <Heart size={12} color={isFavorite ? currentTheme.primary : currentTheme.muted} fill={isFavorite ? currentTheme.primary : 'transparent'} />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <ScrollView contentContainerStyle={[styles.mainScrollPadding, { paddingBottom: Math.max(insets.bottom, 16) + 60 }]} showsVerticalScrollIndicator={false}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitleText, { color: currentTheme.text }]}>{t.heading}</Text>
        </View>

        <View style={styles.masonryContainerRow}>
          <View style={styles.masonryColumn}>{leftColumnItems.map(renderGridCard)}</View>
          <View style={styles.masonryColumn}>{rightColumnItems.map(renderGridCard)}</View>
        </View>
      </ScrollView>
    </View>
  );
}

AsymmetricGrid.propTypes = {
  navigation: PropTypes.shape({
    navigate: PropTypes.func.isRequired
  }).isRequired,
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  mainScrollPadding: { paddingTop: 12 },
  sectionHeader: { paddingHorizontal: 16, marginTop: 16, marginBottom: 12 },
  sectionTitleText: { fontSize: 11, fontWeight: '700', letterSpacing: 0.6, textTransform: 'uppercase' },
  masonryContainerRow: { flexDirection: 'row', paddingHorizontal: 16, justifyContent: 'space-between' },
  masonryColumn: { width: COLUMN_WIDTH },
  masonryCardFrame: { width: '100%', borderRadius: 8, borderWidth: 1, marginBottom: 12, overflow: 'hidden', justifyContent: 'space-between', position: 'relative' },
  mediaPlaceholderBlock: { flex: 1 },
  textDetailsLayout: { padding: 10 },
  itemCardTitle: { fontSize: 13, fontWeight: '600' },
  itemCardPrice: { fontSize: 12, fontWeight: '700', marginTop: 2 },
  heartOverlayAnchor: { position: 'absolute', top: 8, right: 8, width: 26, height: 26, borderRadius: 13, borderWidth: 1, alignItems: 'center', justifyContent: 'center', zIndex: 3 }
});
