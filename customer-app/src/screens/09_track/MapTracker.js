// 09_track/MapTracker.js
import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { AppContext } from '../context/AppContext';
import { supabase } from '../../supabaseClient';
import propTypes from 'prop-types';

MapTracker.propTypes = {
  route: propTypes.object.isRequired,
  navigation: propTypes.object.isRequired,
};

const { width } = Dimensions.get('window');

export default function MapTracker({ route, navigation }) {
  const { themeState } = useContext(AppContext);
  const currentTier = themeState?.tier_level || 'BASIC';
  
  const orderId = route?.params?.orderId || 'MOCK-ORDER-001';
  const [courierLocation, setCourierLocation] = useState({ lat: -1.286389, lng: 36.817223 });
  const [eta, setEta] = useState(25);

  const getTierStyles = (tier) => {
    switch (tier) {
      case 'PRESIDENTIAL':
        return { accent: '#D4AF37', base: '#000000', surface: '#121212', text: '#FFFFFF' };
      case 'PREMIUM':
        return { accent: '#E50914', base: '#0B0C10', surface: '#1F2833', text: '#FFFFFF' };
      default:
        return { accent: '#FF6B00', base: 'rgba(255, 255, 255, 0.94)', surface: '#FFFFFF', text: '#111111' };
    }
  };

  const ui = getTierStyles(currentTier);

  useEffect(() => {
    // Supabase subscription listening for coordinates broadcasted from courier vehicle logs
    const telemetrySubscription = supabase
      .channel(`courier_telemetry_${orderId}`)
      .on('postgres_changes', {
        event: 'UPDATE',
        schema: 'public',
        table: 'DeliveryTelemetry',
        filter: `order_id=eq.${orderId}`
      }, (payload) => {
        if (payload.new) {
          setCourierLocation({
            lat: payload.new.latitude,
            lng: payload.new.longitude,
          });
          if (payload.new.estimated_minutes_remaining) {
            setEta(payload.new.estimated_minutes_remaining);
          }
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(telemetrySubscription);
    };
  }, [orderId]);

  return (
    <View style={[styles.mapContainer, { backgroundColor: ui.base }]}>
      {/* Mocking Vector Map Pipeline Engine Layer */}
      <View style={[styles.vectorCanvasPlaceholder, { backgroundColor: ui.surface }]}>
        <Text style={{ color: ui.accent, fontSize: 12, fontWeight: '600' }}>
          VECTOR PATHS / HARDWARE MAP CANVAS RENDER
        </Text>
        <Text style={{ color: '#888888', fontSize: 11, marginTop: 8 }}>
          Lat: {courierLocation.lat.toFixed(6)} | Lng: {courierLocation.lng.toFixed(6)}
        </Text>
      </View>

      {/* Floating Floating HUD Card Info */}
      <View style={[styles.hudCard, { backgroundColor: ui.surface, borderColor: ui.accent }]}>
        <View>
          <Text style={[styles.hudLabel, { color: '#888888' }]}>Estimated Delivery Window</Text>
          <Text style={[styles.hudValue, { color: ui.text }]}>{eta} Minutes remaining</Text>
        </View>
        <TouchableOpacity 
          style={[styles.actionButton, { backgroundColor: ui.accent }]}
          onPress={() => navigation.navigate('LiveTimeline', { orderId })}
        >
          <Text style={styles.actionButtonText}>Steps</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  vectorCanvasPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hudCard: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  hudLabel: {
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  hudValue: {
    fontSize: 16,
    fontWeight: '700',
  },
  actionButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginLeft: 'auto',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 13,
  },
});
