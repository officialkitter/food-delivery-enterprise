// 09_track/DispatchGate.js
import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Animated } from 'react-native';
import { AppContext } from '../context/AppContext';
import { supabase } from '../../supabaseClient';
import propTypes from 'prop-types';
DispatchGate.propTypes = {
  route: propTypes.object.isRequired,
  navigation: propTypes.object.isRequired,
};

export default function DispatchGate({ route, navigation }) {
  const { themeState } = useContext(AppContext);
  const currentTier = themeState?.tier_level || 'BASIC';
  
  const orderId = route?.params?.orderId || 'MOCK-ORDER-001';
  const [orderStatus, setOrderStatus] = useState('PENDING');
  const [pulseAnim] = useState(new Animated.Value(1));

  // Dynamic Theme UI Resolution
  const getTierStyles = (tier) => {
    switch (tier) {
      case 'PRESIDENTIAL':
        return { text: '#D4AF37', tint: 'rgba(212, 175, 55, 0.12)', dark: true };
      case 'PREMIUM':
        return { text: '#E50914', tint: 'rgba(229, 9, 20, 0.12)', dark: true };
      default:
        return { text: '#FF6B00', tint: 'rgba(255, 107, 0, 0.08)', dark: false };
    }
  };

  const uiTheme = getTierStyles(currentTier);

  useEffect(() => {
    // Pulse Animation loop for vendor preparation states
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.05, duration: 1000, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ])
    ).start();

    // Live Supabase stream setup for tracking current storefront interaction
    const orderSubscription = supabase
      .channel(`order_tracking_${orderId}`)
      .on('postgres_changes', { 
        event: 'UPDATE', 
        schema: 'public', 
        table: 'Orders', 
        filter: `id=eq.${orderId}` 
      }, (payload) => {
        if (payload.new && payload.new.status) {
          setOrderStatus(payload.new.status);
          if (payload.new.status === 'READY_FOR_PICKUP') {
            navigation.replace('MapTracker', { orderId });
          }
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(orderSubscription);
    };
  }, [orderId]);

  return (
    <View style={[styles.mainContainer, uiTheme.dark ? styles.darkBg : styles.lightBg]}>
      <Animated.View style={[
        styles.statusCapsule, 
        { backgroundColor: uiTheme.tint, transform: [{ scale: pulseAnim }] }
      ]}>
        <Text style={[styles.statusText, { color: uiTheme.text }]}>
          {orderStatus === 'PENDING' && 'Transmitting Ticket to Vendor'}
          {orderStatus === 'PRINTED' && 'Ticket Printed at Kitchen'}
          {orderStatus === 'ACCEPTED' && 'Order Accepted by Chef'}
          {orderStatus === 'PREPARING' && 'Meal Composition in Progress'}
        </Text>
      </Animated.View>

      <View style={styles.detailsContainer}>
        <ActivityIndicator size="small" color={uiTheme.text} style={styles.loader} />
        <Text style={[styles.subText, { color: uiTheme.dark ? '#A1A1A1' : '#555555' }]}>
          Awaiting real-time manifest authorization from merchant point-of-sale systems.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  darkBg: { backgroundColor: '#0B0C10' },
  lightBg: { backgroundColor: 'rgba(255, 255, 255, 0.94)' },
  statusCapsule: {
    paddingVertical: 20,
    paddingHorizontal: 32,
    borderRadius: 16,
    marginBottom: 32,
    alignItems: 'center',
    width: '100%',
  },
  statusText: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  detailsContainer: {
    alignItems: 'center',
  },
  loader: {
    marginBottom: 16,
  },
  subText: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },
});
