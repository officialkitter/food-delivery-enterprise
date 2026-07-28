// 09_track/SuccessMeal.js
import React, { useEffect, useContext, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { AppContext } from '../context/AppContext';
import { supabase } from '../../supabaseClient';
import propTypes from 'prop-types';

SuccessMeal.propTypes = {
  route: propTypes.object.isRequired,
  navigation: propTypes.object.isRequired,
};

export default function SuccessMeal({ route, navigation }) {
  const { themeState } = useContext(AppContext);
  const currentTier = themeState?.tier_level || 'BASIC';
  const orderId = route?.params?.orderId || 'MOCK-ORDER-001';

  const [metrics, setMetrics] = useState({ calories: 0, preparationTime: 0 });

  const getTierStyles = (tier) => {
    switch (tier) {
      case 'PRESIDENTIAL':
        return { brand: '#D4AF37', base: '#000000', secondary: '#FFFFFF', card: '#121212' };
      case 'PREMIUM':
        return { brand: '#E50914', base: '#0B0C10', secondary: '#FFFFFF', card: '#1F2833' };
      default:
        return { brand: '#FF6B00', base: 'rgba(255, 255, 255, 0.94)', secondary: '#111111', card: '#FFFFFF' };
    }
  };

  const ui = getTierStyles(currentTier);

  useEffect(() => {
    async function getOrderSummaryMetrics() {
      const { data, error } = await supabase
        .from('OrderSummary')
        .select('total_calories, preparation_minutes')
        .eq('order_id', orderId)
        .single();

      if (!error && data) {
        setMetrics({
          calories: data.total_calories || 680,
          preparationTime: data.preparation_minutes || 18,
        });
      }
    }
    getOrderSummaryMetrics();
  }, [orderId]);

  return (
    <View style={[styles.mainLayout, { backgroundColor: ui.base }]}>
      <Text style={[styles.celebrationHeader, { color: ui.brand }]}>Order Arrived</Text>
      <Text style={[styles.subHeader, { color: ui.secondary }]}>Logistical processing concluded successfully.</Text>

      <View style={[styles.analyticsGrid, { backgroundColor: ui.card }]}>
        <View style={styles.metricBlock}>
          <Text style={[styles.metricValue, { color: ui.brand }]}>{metrics.calories} kcal</Text>
          <Text style={styles.metricLabel}>Calorie Tracking Value</Text>
        </View>

        <View style={[styles.dividerLine, { backgroundColor: ui.brand, opacity: 0.2 }]} />

        <View style={styles.metricBlock}>
          <Text style={[styles.metricValue, { color: ui.brand }]}>{metrics.preparationTime} min</Text>
          <Text style={styles.metricLabel}>Kitchen Prep Duration</Text>
        </View>
      </View>

      <TouchableOpacity 
        style={[styles.primaryButton, { backgroundColor: ui.brand }]}
        onPress={() => navigation.navigate('CourierTip', { orderId })}
      >
        <Text style={styles.buttonText}>Proceed to Driver Gratuity</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  mainLayout: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  celebrationHeader: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 8,
  },
  subHeader: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 40,
    opacity: 0.8,
  },
  analyticsGrid: {
    borderRadius: 20,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginBottom: 48,
  },
  metricBlock: {
    alignItems: 'center',
    flex: 1,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: 11,
    color: '#888888',
    textTransform: 'uppercase',
  },
  dividerLine: {
    width: 1,
    height: 40,
  },
  primaryButton: {
    height: 50,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
});
