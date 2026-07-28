import React, { useMemo } from 'react';
import propTypes from 'prop-types';
import { StyleSheet, View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { useApp } from '../../context/AppContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function PostMap({ navigation, route }) {
  const { coordinates, merchantName } = route.params || { coordinates: { lat: 40.7128, lng: -74.006 }, merchantName: 'Drop Location' };
  const { activeTheme } = useApp();
  const theme = activeTheme || { tier_level: 'BASIC' };

  const themeStyles = useMemo(() => {
    switch (theme.tier_level) {
      case 'PRESIDENTIAL':
      case 'DIAMOND_ELITE':
        return {
          backgroundColor: '#000000',
          cardBackground: '#18181B',
          textColor: '#FFFFFF',
          subTextColor: '#A1A1AA',
          accentColor: '#D4AF37',
          mapGrid: '#27272A',
          borderColor: 'rgba(212, 175, 55, 0.2)'
        };
      case 'PREMIUM':
      case 'ELITE':
      case 'GOLD':
        return {
          backgroundColor: '#0B0C10',
          cardBackground: '#1F2833',
          textColor: '#C5C6C7',
          subTextColor: '#66FCF1',
          accentColor: '#E50914',
          mapGrid: '#45A29E',
          borderColor: '#45A29E'
        };
      case 'BASIC':
      default:
        return {
          backgroundColor: '#FFFFFF',
          cardBackground: '#F5F5F5',
          textColor: '#1E1E1E',
          subTextColor: '#757575',
          accentColor: '#FF6B00',
          mapGrid: '#E0E0E0',
          borderColor: '#E0E0E0'
        };
    }
  }, [theme.tier_level]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeStyles.backgroundColor }]}>
      <View style={[styles.header, { borderBottomColor: themeStyles.borderColor }]}>
        <Text style={[styles.headerTitle, { color: themeStyles.textColor }]}>Spatial Tracking Chart</Text>
        <Text style={[styles.headerSubtitle, { color: themeStyles.subTextColor }]}>
          Geographic target coordinates for active fulfillment verification
        </Text>
      </View>

      <View style={[styles.mapCanvas, { backgroundColor: themeStyles.cardBackground, borderColor: themeStyles.borderColor }]}>
        {/* Render a schematic structural simulation layout for mapping points without third-party asset loading stalls */}
        <View style={styles.gridOverlay}>
          {new Array(6).fill(null).map((_, i) => (
            <View key={`h-line-${i + 1}`} style={[styles.gridLineHorizontal, { top: (i * (width - 32)) / 5, backgroundColor: themeStyles.mapGrid }]} />
          ))}
          {new Array(6).fill(null).map((_, i) => (
            <View key={`v-line-${i + 1}`} style={[styles.gridLineVertical, { left: (i * (width - 32)) / 5, backgroundColor: themeStyles.mapGrid }]} />
          ))}
        </View>

        <View style={[styles.markerAnchor, { backgroundColor: themeStyles.accentColor }]}>
          <Text style={styles.markerText}>Target</Text>
        </View>
      </View>

      <View style={[styles.detailsCard, { backgroundColor: themeStyles.cardBackground }]}>
        <Text style={[styles.merchantLabel, { color: themeStyles.textColor }]}>{merchantName}</Text>
        <Text style={[styles.coordinatesLabel, { color: themeStyles.subTextColor }]}>
          Latitude: {coordinates.lat.toFixed(4)} • Longitude: {coordinates.lng.toFixed(4)}
        </Text>
      </View>

      <TouchableOpacity 
        style={[styles.closeButton, { backgroundColor: themeStyles.accentColor }]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.closeButtonText}>Close Spatial Map</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

PostMap.propTypes = {
  navigation: propTypes.shape({
    goBack: propTypes.func.isRequired,
  }).isRequired,
  route: propTypes.shape({
    params: propTypes.shape({
      coordinates: propTypes.shape({
        lat: propTypes.number,
        lng: propTypes.number,
      }),
      merchantName: propTypes.string,
    }),
  }).isRequired,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  headerSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  mapCanvas: {
    margin: 16,
    height: width - 32,
    borderRadius: 16,
    borderWidth: 1,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  gridOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  gridLineHorizontal: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    opacity: 0.3,
  },
  gridLineVertical: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    opacity: 0.3,
  },
  markerAnchor: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    elevation: 4,
  },
  markerText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  detailsCard: {
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 12,
  },
  merchantLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
  coordinatesLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  closeButton: {
    margin: 16,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
  },
  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
