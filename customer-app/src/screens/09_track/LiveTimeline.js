// 09_track/LiveTimeline.js
import React, { useState, useEffect, useContext } from 'react';
import propTypes from 'prop-types';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { AppContext } from '../context/AppContext';
import { supabase } from '../../supabaseClient';

export default function LiveTimeline({ route, navigation }) {
  const { themeState } = useContext(AppContext);
  const currentTier = themeState?.tier_level || 'BASIC';
  const orderId = route?.params?.orderId || 'MOCK-ORDER-001';

  const [currentStep, setCurrentStep] = useState(1); // 0 to 3

  const milestones = [
    { key: 0, title: 'Order Placed', desc: 'Transaction authorized and queued' },
    { key: 1, title: 'Baking & Preparation', desc: 'Merchant culinary assembly active' },
    { key: 2, title: 'Courier Picking Up', desc: 'Transit courier securing item' },
    { key: 3, title: 'Arrived at Location', desc: 'Courier standing by at your gate' },
  ];

  const getTierStyles = (tier) => {
    switch (tier) {
      case 'PRESIDENTIAL':
        return { accent: '#D4AF37', bg: '#000000', surface: '#121212', text: '#FFFFFF', lowText: '#888888', line: 'rgba(212, 175, 55, 0.2)' };
      case 'PREMIUM':
        return { accent: '#E50914', bg: '#0B0C10', surface: '#1F2833', text: '#FFFFFF', lowText: '#A1A1A1', line: 'rgba(229, 9, 20, 0.2)' };
      default:
        return { accent: '#FF6B00', bg: 'rgba(255, 255, 255, 0.94)', surface: '#FFFFFF', text: '#111111', lowText: '#666666', line: 'rgba(255, 107, 0, 0.15)' };
    }
  };

  const ui = getTierStyles(currentTier);
  const handleNavigateToVerification = () => navigation.navigate('HandshakePIN', { orderId });

  useEffect(() => {
    const stepSubscription = supabase
      .channel(`timeline_state_${orderId}`)
      .on('postgres_changes', {
        event: 'UPDATE',
        schema: 'public',
        table: 'Orders',
        filter: `id=eq.${orderId}`
      }, (payload) => {
        if (payload.new && typeof payload.new.timeline_step === 'number') {
          setCurrentStep(payload.new.timeline_step);
          if (payload.new.timeline_step === 3) {
            handleNavigateToVerification();
          }
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(stepSubscription);
    };
  }, [handleNavigateToVerification, orderId]);

  return (
    <ScrollView style={[styles.scrollContainer, { backgroundColor: ui.bg }]} contentContainerStyle={styles.contentContainer}>
      <Text style={[styles.headerLabel, { color: ui.accent }]}>Fulfillment Timeline</Text>
      
      <View style={styles.timelineWrapper}>
        {milestones.map((step, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          const nodeBackgroundColor = isActive || isCompleted ? ui.accent : ui.surface;
          const cardBackgroundColor = isActive ? ui.surface : 'transparent';
          const textColor = isActive ? ui.accent : ui.text;

          return (
            <View key={step.key} style={styles.stepRow}>
              <View style={styles.indicatorColumn}>
                <View
                  style={[
                    styles.nodePoint,
                    {
                      backgroundColor: nodeBackgroundColor,
                      borderColor: ui.accent,
                      borderWidth: 2,
                    },
                  ]}
                />
                {index < milestones.length - 1 && (
                  <View style={[
                    styles.verticalTrack, 
                    { backgroundColor: isCompleted ? ui.accent : ui.line }
                  ]} />
                )}
              </View>

              <View style={[styles.textColumn, { backgroundColor: cardBackgroundColor }]}>
                <Text
                  style={[
                    styles.stepTitle,
                    { color: textColor, fontWeight: isActive ? '700' : '500' },
                  ]}
                >
                  {step.title}
                </Text>
                <Text style={[styles.stepDesc, { color: ui.lowText }]}>
                  {step.desc}
                </Text>
              </View>
            </View>
          );
        })}
      </View>

      <TouchableOpacity
        style={[styles.gateButton, { backgroundColor: ui.accent }]}
        onPress={handleNavigateToVerification}
      >
        <Text style={styles.gateButtonText}>Proceed to Delivery Verification</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

LiveTimeline.propTypes = {
  route: propTypes.shape({
    params: propTypes.shape({
      orderId: propTypes.string,
    }),
  }).isRequired,
  navigation: propTypes.shape({
    navigate: propTypes.func.isRequired,
  }).isRequired,
};

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
  },
  contentContainer: {
    padding: 24,
  },
  headerLabel: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 32,
  },
  timelineWrapper: {
    paddingLeft: 8,
  },
  stepRow: {
    flexDirection: 'row',
    marginBottom: 8,
    minHeight: 80,
  },
  indicatorColumn: {
    alignItems: 'center',
    marginRight: 16,
    width: 20,
  },
  nodePoint: {
    width: 14,
    height: 14,
    borderRadius: 7,
    zIndex: 2,
  },
  verticalTrack: {
    width: 2,
    flex: 1,
    position: 'absolute',
    top: 14,
    bottom: -8,
    zIndex: 1,
  },
  textColumn: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    marginTop: -8,
  },
  stepTitle: {
    fontSize: 15,
    marginBottom: 4,
  },
  stepDesc: {
    fontSize: 13,
    lineHeight: 18,
  },
  gateButton: {
    marginTop: 40,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gateButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
});
