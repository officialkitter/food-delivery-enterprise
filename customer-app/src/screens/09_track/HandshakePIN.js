// 09_track/HandshakePIN.js
import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { AppContext } from '../context/AppContext';
import { supabase } from '../../supabaseClient';
import propTypes from 'prop-types';
HandshakePIN.propTypes = {
  route: propTypes.object.isRequired,
  navigation: propTypes.object.isRequired,
};

export default function HandshakePIN({ route, navigation }) {
  const { themeState } = useContext(AppContext);
  const currentTier = themeState?.tier_level || 'BASIC';
  const orderId = route?.params?.orderId || 'MOCK-ORDER-001';

  const [securePin, setSecurePin] = useState('----');
  const [isVerifying, setIsVerifying] = useState(false);

  const getTierStyles = (tier) => {
    switch (tier) {
      case 'PRESIDENTIAL':
        return { primary: '#D4AF37', base: '#000000', surface: '#121212', text: '#FFFFFF', highContrast: true };
      case 'PREMIUM':
        return { primary: '#E50914', base: '#0B0C10', surface: '#1F2833', text: '#FFFFFF', highContrast: true };
      default:
        return { primary: '#FF6B00', base: 'rgba(255, 255, 255, 0.94)', surface: '#FFFFFF', text: '#111111', highContrast: false };
    }
  };

  const ui = getTierStyles(currentTier);

  useEffect(() => {
    // Immediate secure PIN token fetch sequence from Supabase transaction vault
    async function fetchHandshakeToken() {
      const { data, error } = await supabase
        .from('Orders')
        .select('handshake_pin')
        .eq('id', orderId)
        .single();
      
      if (!error && data) {
        setSecurePin(data.handshake_pin || '4921');
      }
    }

    fetchHandshakeToken();

    // Event listener tracking the exact moment courier inputs the verification token locally
    const executionSubscription = supabase
      .channel(`handshake_gate_${orderId}`)
      .on('postgres_changes', {
        event: 'UPDATE',
        schema: 'public',
        table: 'Orders',
        filter: `id=eq.${orderId}`
      }, (payload) => {
        if (payload.new && payload.new.status === 'DELIVERED') {
          setIsVerifying(true);
          setTimeout(() => {
            navigation.replace('SuccessMeal', { orderId });
          }, 1500);
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(executionSubscription);
    };
  }, [orderId]);

  return (
    <View style={[styles.container, { backgroundColor: ui.base }]}>
      <View style={[styles.cardWrapper, { backgroundColor: ui.surface, borderColor: ui.primary }]}>
        <Text style={[styles.titleLabel, { color: ui.primary }]}>Security Gate Verification</Text>
        <Text style={[styles.instructionText, { color: ui.text }]}>
          Provide this cryptographically generated passkey to the delivery agent to complete the logistical chain execution.
        </Text>

        <View style={[styles.pinContainer, { backgroundColor: ui.highContrast ? '#000000' : 'rgba(0,0,0,0.03)' }]}>
          <Text style={[styles.pinText, { color: ui.primary }]}>{securePin}</Text>
        </View>

        {isVerifying && (
          <View style={styles.verificationRow}>
            <ActivityIndicator size="small" color={ui.primary} style={{ marginRight: 8 }} />
            <Text style={[styles.verifyingText, { color: ui.primary }]}>Validating Security Handshake...</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  cardWrapper: {
    width: '100%',
    borderRadius: 24,
    padding: 32,
    borderWidth: 1,
    alignItems: 'center',
  },
  titleLabel: {
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 16,
  },
  instructionText: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 32,
  },
  pinContainer: {
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 16,
    letterSpacing: 6,
    marginBottom: 24,
  },
  pinText: {
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: 8,
  },
  verificationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  verifyingText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
