// src/screens/04_market/NearbyMap.js [PART 1 OF 2]
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { navigateGlobal } from '../../navigation/navigationRef';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext';
import { useThemeStore } from '../../context/ThemeStore';
import { MapPin, ArrowLeft } from 'lucide-react-native';
import propTypes from 'prop-types';

const { width, height } = Dimensions.get('window');

const spatialTranslations = {
  en: {
    systemHeader: 'Spatial Telemetry System',
    trackedLabel: 'Active Merchant Nodes Tracked'
  },
  sw: {
    systemHeader: 'Mfumo wa Telemetry ya Anga',
    trackedLabel: 'Majiko Ambatani Yanayofuatiliwa'
  }
};

const MOCK_GEO_POINTS = [
  { id: 'v1', x: width * 0.25, y: height * 0.3, label: 'Neon Kitchen Co.' },
  { id: 'v2', x: width * 0.65, y: height * 0.45, label: 'Smoked Alchemy' },
  { id: 'v3', x: width * 0.45, y: height * 0.2, label: 'Origins Organic Bowl' }
];

export default function NearbyMap({ navigation: propNavigation }) {
  const insets = useSafeAreaInsets();
  const hookNavigation = useNavigation();
  const navigation = propNavigation || hookNavigation;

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
  const t = spatialTranslations[lang];
// src/screens/04_market/NearbyMap.js [PART 2 OF 2]
  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <View style={[styles.mapVectorGridBackground, { backgroundColor: currentTheme.background }]}>
        <View style={[styles.concentricRadarRing, { borderColor: `${currentTheme.primary}24` }]} />
        <View style={[styles.concentricRadarRing, { width: 340, height: 340, borderRadius: 170, borderColor: `${currentTheme.primary}24` }]} />
        
        <View style={styles.userGeoOriginNode}>
          <View style={[styles.pulseCoreCircle, { backgroundColor: currentTheme.primary }]} />
        </View>

        {MOCK_GEO_POINTS.map((pt) => (
          <TouchableOpacity
            key={pt.id}
            style={[styles.merchantMapAnchorPin, { left: pt.x, top: pt.y }]}
            onPress={() => navigateGlobal('MarketStack', { screen: 'StoreCatalog', params: { vendorId: pt.id } })}
          >
            <View style={[styles.pinIconEnvelope, { backgroundColor: currentTheme.primary }]}>
              <MapPin size={12} color="#FFFFFF" strokeWidth={2.5} />
            </View>
            <View style={[styles.pinLabelCalloutBox, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}>
              <Text numberOfLines={1} style={[styles.pinCalloutText, { color: currentTheme.text }]}>{pt.label}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity 
        style={[styles.floatingDismissButton, { top: Math.max(insets.top, 12), backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]} 
        onPress={() => navigation.goBack()}
      >
        <ArrowLeft size={16} color={currentTheme.text} strokeWidth={2.5} />
      </TouchableOpacity>

      <View style={[styles.spatialControlClusterCard, { bottom: Math.max(insets.bottom, 16) + 12, backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}>
        <Text style={[styles.matrixRadarHeader, { color: currentTheme.text }]}>{t.systemHeader}</Text>
        <Text style={[styles.matrixRadarSubtext, { color: currentTheme.muted }]}>{t.trackedLabel}: {MOCK_GEO_POINTS.length}</Text>
      </View>
    </View>
  );
}


NearbyMap.propTypes = {
  navigation: propTypes.shape({
    navigate: propTypes.func.isRequired,
    goBack: propTypes.func.isRequired
  }).isRequired,
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  mapVectorGridBackground: { flex: 1, width: width, height: height, justifyContent: 'center', alignItems: 'center' },
  concentricRadarRing: { position: 'absolute', width: 180, height: 180, borderRadius: 90, borderWidth: 1 },
  userGeoOriginNode: { width: 24, height: 24, borderRadius: 12, backgroundColor: 'rgba(214, 34, 70, 0.12)', justifyContent: 'center', alignItems: 'center' },
  pulseCoreCircle: { width: 10, height: 10, borderRadius: 5 },
  merchantMapAnchorPin: { position: 'absolute', alignItems: 'center', transform: [{ translateX: -30 }, { translateY: -30 }] },
  pinIconEnvelope: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center', zIndex: 2 },
  pinLabelCalloutBox: { paddingVertical: 4, paddingHorizontal: 8, borderRadius: 6, marginTop: 4, borderWidth: 1 },
  pinCalloutText: { fontSize: 10, fontWeight: '600' },
  floatingDismissButton: { position: 'absolute', left: 16, width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  spatialControlClusterCard: { position: 'absolute', left: 16, right: 16, borderRadius: 8, padding: 14, borderWidth: 1 },
  matrixRadarHeader: { fontSize: 13, fontWeight: '700', letterSpacing: 0.3 },
  matrixRadarSubtext: { fontSize: 11, marginTop: 2, fontWeight: '500' }
});
