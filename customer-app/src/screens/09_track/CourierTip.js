// 09_track/CourierTip.js
import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, Animated, TouchableOpacity, Dimensions } from 'react-native';
import { AppContext } from '../context/AppContext';
import { supabase } from '../../supabaseClient';

const { height } = Dimensions.get('window');

export default function CourierTip({ route, navigation }) {
  const { themeState } = useContext(AppContext);
  const currentTier = themeState?.tier_level || 'BASIC';
  const orderId = route?.params?.orderId || 'MOCK-ORDER-001';

  const [slideAnim] = useState(new Animated.Value(height));
  const [selectedTip, setSelectedTip] = useState(null);

  const tippingOptions = [50, 100, 200, 300];

  const getTierStyles = (tier) => {
    switch (tier) {
      case 'PRESIDENTIAL':
        return { brand: '#D4AF37', base: '#000000', surface: '#121212', text: '#FFFFFF', tabActive: 'rgba(212, 175, 55, 0.15)' };
      case 'PREMIUM':
        return { brand: '#E50914', base: '#0B0C10', surface: '#1F2833', text: '#FFFFFF', tabActive: 'rgba(229, 9, 20, 0.15)' };
      default:
        return { brand: '#FF6B00', base: 'rgba(255, 255, 255, 0.94)', surface: '#FFFFFF', text: '#111111', tabActive: 'rgba(255, 107, 0, 0.1)' };
    }
  };

  const ui = getTierStyles(currentTier);

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleTipAllocation = async (amount) => {
    setSelectedTip(amount);
    
    await supabase
      .from('CourierGratuity')
      .insert([{ order_id: orderId, tip_amount: amount }]);

    setTimeout(() => {
      // Return execution context back to the Root Shell Container
      navigation.popToTop();
    }, 1000);
  };

  return (
    <View style={[styles.underlay, { backgroundColor: ui.base }]}>
      <Animated.View style={[
        styles.drawerContainer, 
        { backgroundColor: ui.surface, transform: [{ translateY: slideAnim }] }
      ]}>
        <View style={styles.dragHandle} />
        
        <Text style={[styles.drawerTitle, { color: ui.text }]}>Driver Gratuity</Text>
        <Text style={styles.drawerSub}>Select a predefined allocation parameter to process courier tipping metrics.</Text>

        <View style={styles.optionsWrapper}>
          {tippingOptions.map((amount) => {
            const isTarget = selectedTip === amount;
            return (
              <TouchableOpacity
                key={amount}
                style={[
                  styles.tipCard,
                  { borderColor: ui.brand },
                  isTarget ? { backgroundColor: ui.brand } : { backgroundColor: 'transparent' }
                ]}
                onPress={() => handleTipAllocation(amount)}
              >
                <Text style={[
                  styles.amountLabel, 
                  { color: isTarget ? '#FFFFFF' : ui.text }
                ]}>
                  KES {amount}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity 
          style={styles.skipLink}
          onPress={() => navigation.popToTop()}
        >
          <Text style={[styles.skipText, { color: ui.brand }]}>Decline Gratuity Options</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  underlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  drawerContainer: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 40,
    minHeight: 320,
    width: '100%',
  },
  dragHandle: {
    width: 36,
    height: 4,
    backgroundColor: '#888888',
    opacity: 0.3,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  drawerTitle: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  drawerSub: {
    fontSize: 13,
    color: '#888888',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 32,
    paddingHorizontal: 16,
  },
  optionsWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 32,
  },
  tipCard: {
    flex: 1,
    minWidth: '45%',
    height: 52,
    borderWidth: 1,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  amountLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  skipLink: {
    alignSelf: 'center',
    padding: 8,
  },
  skipText: {
    fontSize: 13,
    fontWeight: '500',
  },
});
