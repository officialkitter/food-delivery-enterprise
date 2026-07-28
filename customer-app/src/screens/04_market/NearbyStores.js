// src/screens/04_market/NearbyStores.js [PART 1 OF 2]
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext';
import { useThemeStore } from '../../context/ThemeStore';
import { Map, Star, Compass, Clock } from 'lucide-react-native';
import propTypes from 'prop-types';

const { width } = Dimensions.get('window');

const logisticsTranslations = {
  en: {
    radar: 'RADAR COVERAGE RANGE',
    radius: 'Radius Bound: 5.0 km',
    mapView: 'Map View',
    matrix: 'Kitchen Logistics Matrix',
    away: 'away'
  },
  sw: {
    radar: 'ENEO LA USALAMA WA RADA',
    radius: 'Ukomo wa Radius: km 5.0',
    mapView: 'Angalia Ramani',
    matrix: 'Muundo wa Usafirishaji wa Jiko',
    away: 'mbali'
  }
};

const MOCK_NEARBY_KITCHENS = [
  { id: 'v1', name: 'Neon Kitchen Co.', eta: '12-18 min', distance: '1.2 km', rating: '4.9', cost: '$$' },
  { id: 'v2', name: 'Smoked Alchemy', eta: '18-26 min', distance: '2.4 km', rating: '4.8', cost: '$$$' },
  { id: 'v3', name: 'Origins Organic Bowl', eta: '15-22 min', distance: '3.1 km', rating: '4.7', cost: '$$' },
  { id: 'v4', name: 'Vanguard Patisserie', eta: '25-35 min', distance: '4.8 km', rating: '4.9', cost: '$$$$' }
];

export default function NearbyStores({ navigation }) {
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
  const t = logisticsTranslations[lang];
// src/screens/04_market/NearbyStores.js [PART 2 OF 2]
  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <View style={[styles.topContextBar, { paddingTop: Math.max(insets.top, 12), backgroundColor: currentTheme.surface, borderBottomColor: currentTheme.border }]}>
        <View style={styles.headerTopLine}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.deliverLabelText, { color: currentTheme.muted }]}>{t.radar}</Text>
            <Text style={[styles.locationString, { color: currentTheme.text, marginTop: 2 }]}>{t.radius}</Text>
          </View>
          <TouchableOpacity 
            style={[styles.layoutSliderButton, { borderColor: currentTheme.primary, backgroundColor: 'rgba(214, 34, 70, 0.06)' }]}
            onPress={() => navigation.navigate('NearbyMap')}
          >
            <Map size={12} color={currentTheme.primary} strokeWidth={2.5} />
            <Text style={[styles.sliderButtonText, { color: currentTheme.primary }]}>{t.mapView}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.mainScrollPadding} showsVerticalScrollIndicator={false}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitleText, { color: currentTheme.text }]}>{t.matrix}</Text>
        </View>

        {MOCK_NEARBY_KITCHENS.map((kitchen) => (
          <TouchableOpacity
            key={kitchen.id}
            style={[styles.sliderVerticalCard, { borderColor: currentTheme.border, backgroundColor: currentTheme.surface }]}
            onPress={() => navigateGlobal('MarketStack', { screen: 'StoreCatalog', params: { vendorId: kitchen.id } })}
          >
            <View style={[styles.sliderVerticalImage, { backgroundColor: currentTheme.border }]} />
            
            <View style={styles.verticalDetailsBlock}>
              <View style={styles.rowHeader}>
                <Text style={[styles.vendorTitleText, { color: currentTheme.text }]} numberOfLines={1}>{kitchen.name}</Text>
                <View style={styles.metricCapsuleRow}>
                  <Star size={12} color="#C5A059" fill="#C5A059" />
                  <Text style={[styles.metricText, { color: currentTheme.text }]}>{kitchen.rating}</Text>
                </View>
              </View>

              <View style={styles.rowFooter}>
                <View style={styles.vectorTelemetryRow}>
                  <Compass size={11} color={currentTheme.muted} />
                  <Text style={[styles.telemetryText, { color: currentTheme.muted }]}>
                    {kitchen.distance} {t.away}
                  </Text>
                  <View style={[styles.dotDivider, { backgroundColor: currentTheme.border }]} />
                  <Clock size={11} color={currentTheme.muted} />
                  <Text style={[styles.telemetryText, { color: currentTheme.muted }]}>
                    {kitchen.eta}
                  </Text>
                </View>
                <Text style={[styles.priceTagText, { color: currentTheme.primary }]}>{kitchen.cost}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

NearbyStores.propTypes = {
  navigation: propTypes.shape({
    navigate: propTypes.func.isRequired
  }).isRequired,
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  topContextBar: { paddingHorizontal: 16, borderBottomWidth: 1, paddingBottom: 12 },
  headerTopLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  deliverLabelText: { fontSize: 10, fontWeight: '700', letterSpacing: 0.6 },
  locationString: { fontSize: 14, fontWeight: '600' },
  layoutSliderButton: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 6, borderWidth: 1 },
  sliderButtonText: { fontSize: 11, fontWeight: '700', marginLeft: 6, letterSpacing: 0.2 },
  mainScrollPadding: { paddingBottom: 60 },
  sectionHeader: { paddingHorizontal: 16, marginTop: 24, marginBottom: 12 },
  sectionTitleText: { fontSize: 11, fontWeight: '700', letterSpacing: 0.6, textTransform: 'uppercase' },
  sliderVerticalCard: { width: width - 32, marginHorizontal: 16, marginBottom: 12, borderRadius: 8, borderWidth: 1, overflow: 'hidden' },
  sliderVerticalImage: { width: '100%', height: 110 },
  verticalDetailsBlock: { padding: 12 },
  rowHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  vendorTitleText: { fontSize: 14, fontWeight: '600', flex: 1, marginRight: 8 },
  metricCapsuleRow: { flexDirection: 'row', alignItems: 'center' },
  metricText: { fontSize: 12, fontWeight: '700', marginLeft: 4 },
  rowFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8, marginTop: 4 },
  vectorTelemetryRow: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  telemetryText: { fontSize: 12, marginLeft: 4, fontWeight: '500' },
  dotDivider: { width: 4, height: 4, borderRadius: 2, marginHorizontal: 8 },
  priceTagText: { fontSize: 13, fontWeight: '700' }
});
