// src/screens/04_market/Discovery.js [PART 1 OF 2]
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext';
import { useThemeStore } from '../../context/ThemeStore';
import { Search, X, Sliders, Heart, Clock, TrendingUp, CornerDownLeft } from 'lucide-react-native';
import propTypes from 'prop-types';

const searchTranslations = {
  en: {
    placeholder: 'Search kitchens, recipes, or flavor profiles...',
    filters: 'Filters',
    dietary: 'Dietary Matrix',
    recent: 'Recent Queries',
    trending: 'Trending Terminology'
  },
  sw: {
    placeholder: 'Tafuta majiko, mapishi, au ladha...',
    filters: 'Vigezo',
    dietary: 'Mfumo wa Lishe',
    recent: 'Utafutaji wa Hivi Karibuni',
    trending: 'Maneno Yanayovuma'
  }
};

const MOCK_RECENT = ['Low Carb Pizza', 'Keto Bowls', 'Sushi Platter', 'Vegan Thai Curry'];
const MOCK_TRENDING = ['High Protein Burgers', 'Gluten Free Wraps', 'Artisan Cold Brew', 'Zero Sugar Desserts'];

export default function Discovery({ navigation }) {
  const insets = useSafeAreaInsets();
  const appCtx = useApp() || {};
  const language = appCtx.language || 'en';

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
  const t = searchTranslations[lang];

  const [searchQuery, setSearchQuery] = useState('');
// src/screens/04_market/Discovery.js [PART 2 OF 2]
  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <View style={[styles.topContextBar, { paddingTop: Math.max(insets.top, 12), backgroundColor: currentTheme.surface, borderBottomColor: currentTheme.border }]}>
        <View style={[styles.searchContainer, { backgroundColor: currentTheme.background }]}>
          <Search size={16} color={currentTheme.muted} strokeWidth={2} />
          <TextInput
            style={[styles.searchField, { color: currentTheme.text }]}
            placeholder={t.placeholder}
            placeholderTextColor={currentTheme.muted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity style={styles.closeTouchHitbox} onPress={() => setSearchQuery('')}>
              <X size={16} color={currentTheme.text} strokeWidth={2.5} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.mainScrollPadding} showsVerticalScrollIndicator={false}>
        <View style={styles.filterBarWrapper}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sliderControllerContainer}>
            <TouchableOpacity 
              style={[styles.layoutSliderButton, { borderColor: currentTheme.primary, backgroundColor: 'rgba(214, 34, 70, 0.06)' }]}
              onPress={() => navigation.navigate('FilterDrawer')}
            >
              <Sliders size={12} color={currentTheme.primary} strokeWidth={2.5} />
              <Text style={[styles.sliderButtonText, { color: currentTheme.primary }]}>{t.filters}</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.layoutSliderButton, { borderColor: currentTheme.border, backgroundColor: currentTheme.surface }]}
              onPress={() => navigation.navigate('DietaryFilter')}
            >
              <Heart size={12} color={currentTheme.text} strokeWidth={2} />
              <Text style={[styles.sliderButtonText, { color: currentTheme.text }]}>{t.dietary}</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitleText, { color: currentTheme.text }]}>{t.recent}</Text>
        </View>
        <View style={styles.paddedRowLayout}>
          {MOCK_RECENT.map((query) => (
            <TouchableOpacity
              key={`recent-${query}`}
              style={[styles.queryRow, { borderBottomColor: currentTheme.border }]}
              onPress={() => setSearchQuery(query)}
            >
              <Clock size={14} color={currentTheme.muted} strokeWidth={2} />
              <Text style={[styles.queryText, { color: currentTheme.text }]}>{query}</Text>
              <CornerDownLeft size={12} color={currentTheme.muted} strokeWidth={2} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitleText, { color: currentTheme.text }]}>{t.trending}</Text>
        </View>
        <View style={styles.tagGridContainer}>
          {MOCK_TRENDING.map((trend) => (
            <TouchableOpacity
              key={`trend-${trend}`}
              style={[styles.trendTagCapsule, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}
              onPress={() => setSearchQuery(trend)}
            >
              <TrendingUp size={12} color={currentTheme.primary} strokeWidth={2.5} style={{ marginRight: 6 }} />
              <Text style={[styles.trendTagText, { color: currentTheme.text }]}>{trend}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

Discovery.propTypes = {
  navigation: propTypes.shape({
    navigate: propTypes.func.isRequired
  }).isRequired,
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  topContextBar: { paddingHorizontal: 16, borderBottomWidth: 1, paddingBottom: 12 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', height: 40, borderRadius: 6, paddingHorizontal: 12 },
  searchField: { flex: 1, marginLeft: 8, fontSize: 13, padding: 0 },
  closeTouchHitbox: { padding: 4 },
  mainScrollPadding: { paddingBottom: 60 },
  filterBarWrapper: { paddingHorizontal: 16, marginTop: 16 },
  sliderControllerContainer: { paddingVertical: 2 },
  layoutSliderButton: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 6, borderWidth: 1, marginRight: 8 },
  sliderButtonText: { fontSize: 11, fontWeight: '700', marginLeft: 6, letterSpacing: 0.2 },
  sectionHeader: { paddingHorizontal: 16, marginTop: 24, marginBottom: 12 },
  sectionTitleText: { fontSize: 11, fontWeight: '700', letterSpacing: 0.6, textTransform: 'uppercase' },
  paddedRowLayout: { paddingHorizontal: 16 },
  queryRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1 },
  queryText: { flex: 1, marginLeft: 12, fontSize: 13, fontWeight: '500' },
  tagGridContainer: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12 },
  trendTagCapsule: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 6, borderWidth: 1, margin: 4 },
  trendTagText: { fontSize: 12, fontWeight: '600' }
});
