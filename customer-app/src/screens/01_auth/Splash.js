// src/screens/01_auth/Splash.js [PART 1 OF 2]
import React, { useEffect, useRef } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Animated, 
  Dimensions, 
  StatusBar 
} from 'react-native';
import { useThemeStore } from '../../context/ThemeStore'; // Global 5-Tier, 2-Mode Engine
import { CustomIcon } from '../../components/CustomIcon';
import propTypes from 'prop-types';

Splash.propTypes = {
  navigation: propTypes.object.isRequired
};

const { width } = Dimensions.get('window');

export default function Splash({ navigation }) {
  // Pull current dynamic structural themes straight out of your central store
  const { currentTheme } = useThemeStore();

  // Initialize structural hardware-accelerated fluid animation nodes
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.92)).current;
  const trackingLineAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // 1. Parallel Entrance Fluid UI Sequence
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.timing(trackingLineAnim, {
        toValue: width * 0.4,
        duration: 1800,
        useNativeDriver: false, // Layout widths do not use native driver properties
      })
    ]).start();

    // 2. Gateway Redirection Token Gate
    const dispatchSessionCheckTimer = setTimeout(() => {
      // In production, your token manager checks for saved credentials here.
      // If none exist, we route smoothly into your onboarding explanation tracks.
      navigation.replace('Onboard'); 
    }, 2500);

    return () => clearTimeout(dispatchSessionCheckTimer);
  }, [fadeAnim, scaleAnim, trackingLineAnim, navigation]);
// src/screens/01_auth/Splash.js [PART 2 OF 2]
  return (
    <View style={[styles.canvas, { backgroundColor: currentTheme.background }]}>
      {/* Dynamic Status Bar Sync matching active light/black mode twists */}
      <StatusBar 
        barStyle={currentTheme.statusBar} 
        backgroundColor={currentTheme.background} 
        animated={true}
      />

      <Animated.View 
        style={[
          styles.brandingContainer, 
          { 
            opacity: fadeAnim, 
            transform: [{ scale: scaleAnim }] 
          }
        ]}
      >
        {/* Geometric System Anchor Icon取代 decorative elements */}
        <View style={[styles.iconShieldFrame, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}>
          <CustomIcon name="bot" size={36} color={currentTheme.primary} />
        </View>

        {/* High-End Polished Typographical Platform Logotypes */}
        <Text style={[styles.logotypeText, { color: currentTheme.text }]}>BUZA</Text>
        <Text style={[styles.taglineSubtext, { color: currentTheme.muted }]}>
          ENTERPRISE MULTI-VENDOR COGNITIVE NETWORK
        </Text>

        {/* Minimal Linear System Progress Loading Track Overlay */}
        <View style={[styles.progressTrackBackground, { backgroundColor: currentTheme.border }]}>
          <Animated.View 
            style={[
              styles.progressBarActiveFill, 
              { 
                backgroundColor: currentTheme.primary, 
                width: trackingLineAnim 
              }
            ]} 
          />
        </View>
      </Animated.View>

      {/* Corporate Compliance Identity Matrix Footer */}
      <View style={styles.footerSecurityLockRow}>
        <CustomIcon name="clock" size={10} color={currentTheme.muted} />
        <Text style={[styles.footerText, { color: currentTheme.muted }]}>
          SECURE TRANSACTIONS TIED TO PORT 5001
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  iconShieldFrame: {
    width: 72,
    height: 72,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  logotypeText: {
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: 4,
    textAlign: 'center',
  },
  taglineSubtext: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginTop: 8,
    textAlign: 'center',
    lineHeight: 14,
  },
  progressTrackBackground: {
    height: 3,
    width: width * 0.4,
    borderRadius: 1.5,
    marginTop: 36,
    overflow: 'hidden',
  },
  progressBarActiveFill: {
    height: '100%',
    borderRadius: 1.5,
  },
  footerSecurityLockRow: {
    position: 'absolute',
    bottom: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    marginLeft: 6,
  },
});
