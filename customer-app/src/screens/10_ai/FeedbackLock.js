import React, { useState } from 'react';
import { View, Text, StyleSheet, PanResponder, Animated, Dimensions } from 'react-native';
import { useAppStore } from './AppContext';
import { useNavigation, useRoute } from '@react-navigation/native';

const { width: VIEWPORT_WIDTH } = Dimensions.get('window');
const SLIDE_TRACK_WIDTH = VIEWPORT_WIDTH - 64;
const INTERCEPT_HANDLE_SIZE = 56;
const SUCCESS_THRESHOLD = SLIDE_TRACK_WIDTH - INTERCEPT_HANDLE_SIZE - 12;

export const FeedbackLock = () => {
  const app = useAppStore();
  const activeTheme = app.activeTheme || app.themeState || { backgroundColor: '#0B0C10', surfaceColor: '#1F2833', textColor: '#FFFFFF', subTextColor: '#8A8A8A', borderColor: '#2C2E35' };
  const { setPreviousOrderRated } = app;
  const navigation = useNavigation();
  const route = useRoute();
  const { targetcartRoute } = route.params || { targetcartRoute: 'SmartAiReview' };

  const [dragOffset] = useState(() => new Animated.Value(0));
  const [starsAllocated, setStarsAllocated] = useState(5);

  const styles = StyleSheet.create({
    fullscreenOverlay: {
      flex: 1,
      backgroundColor: activeTheme.backgroundColor,
      justifyContent: 'center',
      paddingHorizontal: 32,
    },
    centralFrame: {
      backgroundColor: activeTheme.surfaceColor,
      borderColor: activeTheme.borderColor,
      borderWidth: 1,
      borderRadius: 16,
      padding: 24,
      alignItems: 'center',
    },
    lockHeader: {
      fontSize: 13,
      fontWeight: '800',
      color: activeTheme.textColor,
      letterSpacing: 2,
      textTransform: 'uppercase',
      marginBottom: 8,
    },
    instructionSub: {
      fontSize: 13,
      color: activeTheme.subTextColor,
      textAlign: 'center',
      lineHeight: 18,
      marginBottom: 24,
    },
    starInteractionRow: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 12,
      marginBottom: 32,
    },
    starGlanceNode: {
      fontSize: 32,
      color: activeTheme.textColor,
    },
    trackStructure: {
      width: '100%',
      height: 64,
      backgroundColor: activeTheme.backgroundColor,
      borderColor: activeTheme.borderColor,
      borderWidth: 1,
      borderRadius: 32,
      justifyContent: 'center',
      paddingHorizontal: 4,
      position: 'relative',
      overflow: 'hidden',
    },
    trackInstructionLabel: {
      position: 'absolute',
      alignSelf: 'center',
      fontSize: 11,
      fontWeight: '700',
      color: activeTheme.subTextColor,
      letterSpacing: 1,
      pointerEvents: 'none',
    },
    movableHandle: {
      width: INTERCEPT_HANDLE_SIZE,
      height: INTERCEPT_HANDLE_SIZE,
      borderRadius: INTERCEPT_HANDLE_SIZE / 2,
      backgroundColor: activeTheme.textColor,
      justifyContent: 'center',
      alignItems: 'center',
    },
    handleIndicatorSymbol: {
      fontSize: 16,
      fontWeight: '800',
      color: activeTheme.backgroundColor,
    }
  });

  const gestureProcessor = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (_, gestureState) => {
      const horizontalMovement = Math.max(0, Math.min(gestureState.dx, SUCCESS_THRESHOLD));
      dragOffset.setValue(horizontalMovement);
    },
    onPanResponderRelease: (_, gestureState) => {
      if (gestureState.dx >= SUCCESS_THRESHOLD) {
        Animated.timing(dragOffset, {
          toValue: SUCCESS_THRESHOLD,
          duration: 100,
          useNativeDriver: true,
        }).start(() => {
          setPreviousOrderRated(true);
          navigation.navigate(targetcartRoute);
        });
      } else {
        Animated.spring(dragOffset, {
          toValue: 0,
          useNativeDriver: true,
          bounciness: 4,
        }).start();
      }
    },
  });

  return (
    <View style={styles.fullscreenOverlay}>
      <View style={styles.centralFrame}>
        <Text style={styles.lockHeader}>Transaction Lock Active</Text>
        <Text style={styles.instructionSub}>
          Verify performance parameters of your previous delivery session to activate the cart engine initialization path.
        </Text>

        <View style={styles.starInteractionRow}>
          {[1, 2, 3, 4, 5].map((val) => (
            <Text 
              key={val} 
              style={[styles.starGlanceNode, val > starsAllocated && { opacity: 0.2 }]}
              onPress={() => setStarsAllocated(val)}
            >
              ★
            </Text>
          ))}
        </View>

        <View style={styles.trackStructure}>
          <Text style={styles.trackInstructionLabel}>SWIPE TO UNLOCK cart</Text>
          <Animated.View
            {...gestureProcessor.panHandlers}
            style={[
              styles.movableHandle,
              { transform: [{ translateX: dragOffset }] },
            ]}
          >
            <Text style={styles.handleIndicatorSymbol}>&gt;</Text>
          </Animated.View>
        </View>
      </View>
    </View>
  );
};

export default FeedbackLock;
