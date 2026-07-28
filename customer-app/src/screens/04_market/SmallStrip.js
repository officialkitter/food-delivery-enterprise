// src/screens/04_market/SmallStrip.js [PART 1 OF 2]
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext';
import { useThemeStore } from '../../context/ThemeStore';
import { Plus } from 'lucide-react-native';
import propTypes from 'prop-types';

const stripTranslations = {
  en: {
    heading: 'Micro Component Elements',
    additions: 'Additions',
    toppings: 'Toppings',
    sides: 'Sides',
    dressings: 'Dressings'
  },
  sw: {
    heading: 'Vitu Vidogo vya Nyongeza',
    additions: 'Nyongeza',
    toppings: 'Vya Juu',
    sides: 'Vya Pembeni',
    dressings: 'Michuzi'
  }
};

export default function SmallStrip({ navigation }) {
  const insets = useSafeAreaInsets();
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
  const t = stripTranslations[lang];

  const MOCK_STRIP_ITEMS = [
    { id: 'st1', name: 'Organic Lemon Citrus Mist', type: t.additions, base_price: 1500 },
    { id: 'st2', name: 'Toasted Sesame Crunch', type: t.toppings, base_price: 2000 },
    { id: 'st3', name: 'Spicy Kimchi Filament', type: t.sides, base_price: 3500 },
    { id: 'st4', name: 'Avocado Cold Press Oil', type: t.dressings, base_price: 2500 }
  ];
// src/screens/04_market/SmallStrip.js [PART 2 OF 2]
  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <ScrollView contentContainerStyle={[styles.mainScrollPadding, { paddingBottom: Math.max(insets.bottom, 16) + 40 }]} showsVerticalScrollIndicator={false}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitleText, { color: currentTheme.text }]}>{t.heading}</Text>
        </View>

        {MOCK_STRIP_ITEMS.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.stripCardRow, { borderColor: currentTheme.border, backgroundColor: currentTheme.surface }]}
            onPress={() => navigation.navigate('ProductDetail', { productId: item.id, item: item })}
          >
            <View style={[styles.avatarThumbnailSquare, { backgroundColor: currentTheme.border }]} />
            
            <View style={styles.detailsTextSection}>
              <Text style={[styles.itemName, { color: currentTheme.text }]} numberOfLines={1}>{item.name}</Text>
              <Text style={[styles.itemTypeTag, { color: currentTheme.muted }]}>{item.type}</Text>
            </View>
            
            <View style={styles.actionBlockRight}>
              <Text style={[styles.priceText, { color: currentTheme.primary }]}>{formatPrice(item.base_price)}</Text>
              <TouchableOpacity 
                style={[styles.addMiniCircle, { backgroundColor: currentTheme.primary }]}
                onPress={() => navigation.navigate('ItemCustomize', { productId: item.id, basePrice: item.base_price, productName: item.name })}
                activeOpacity={0.8}
              >
                <Plus size={12} color={currentTheme.background} strokeWidth={2.5} />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

SmallStrip.propTypes = {
  navigation: propTypes.shape({
    navigate: propTypes.func.isRequired,
  }).isRequired,
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  mainScrollPadding: { paddingTop: 12 },
  sectionHeader: { paddingHorizontal: 16, marginTop: 16, marginBottom: 12 },
  sectionTitleText: { fontSize: 11, fontWeight: '700', letterSpacing: 0.6, textTransform: 'uppercase' },
  stripCardRow: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginBottom: 12, padding: 12, borderRadius: 8, borderWidth: 1 },
  avatarThumbnailSquare: { width: 44, height: 44, borderRadius: 6 },
  detailsTextSection: { flex: 1, marginLeft: 12, paddingRight: 8 },
  itemName: { fontSize: 14, fontWeight: '600', letterSpacing: -0.2 },
  itemTypeTag: { fontSize: 11, marginTop: 2, fontWeight: '500' },
  actionBlockRight: { flexDirection: 'row', alignItems: 'center' },
  priceText: { fontSize: 13, fontWeight: '700', marginRight: 12 },
  addMiniCircle: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }
});
