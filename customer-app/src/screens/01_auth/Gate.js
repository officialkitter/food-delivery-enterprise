import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeStore } from '../../context/ThemeStore';
import { useApp } from '../../context/AppContext';
import { CustomIcon } from '../../components/CustomIcon';
import propTypes from 'prop-types';

Gate.propTypes = {
  navigation: propTypes.object.isRequired
};

// 1. DIMENSIONS VARIABLE: Pulled for screen scaling layout constraints
const { width } = Dimensions.get('window');

export default function Gate({ navigation }) {
  // 2. INSETS VARIABLES: Destructured safe area fields
  const { top, bottom, left, right } = useSafeAreaInsets();
  const { currentTheme } = useThemeStore();
  
  // 3. CONTEXT MUTATOR VARIABLE: Destructured to reset global configuration settings
  const { language, setCart } = useApp();

  const lang = language === 'sw' ? 'sw' : 'en';

  const executeGuestBypassSystemAction = () => {
    // 3. CONTEXT MUTATOR APPLICATION: Clears old instances to guarantee clean workspace context
    setCart([]);
    const parentNav = navigation.getParent();
    if (parentNav) {
      parentNav.replace('mainShellApp');
      return;
    }
    navigation.navigate('mainShellApp');
  };

  return (
    <View style={[
      styles.canvas, 
      { 
        backgroundColor: currentTheme.background, 
        // 2. INSETS APPLICATION: Using Math.max() to set professional spacing thresholds
        paddingTop: Math.max(24, top), 
        paddingBottom: Math.max(24, bottom),
        paddingLeft: Math.max(24, left),
        paddingRight: Math.max(24, right)
      }
    ]}>
      
      <View style={styles.brandingBlock}>
        <View style={[styles.geometricLogoRing, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}>
          <CustomIcon name="bot" size={32} color={currentTheme.primary} />
        </View>
        <Text style={[styles.platformTitle, { color: currentTheme.text }]}>BUZA NETWORK</Text>
        <Text style={[styles.platformSubtitle, { color: currentTheme.muted }]}>
          {lang === 'en' ? 'FEDERATED MULTI-VENDOR COGNITIVE GATE' : 'LANGO KUU LA AGIZO MAHIRI LA BUZA'}
        </Text>
      </View>

      <View style={styles.actionsBlockContainer}>
        <TouchableOpacity 
          style={[styles.primaryActionCapsule, { backgroundColor: currentTheme.primary }]}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('PhoneReg')}
        >
          <Text style={[styles.primaryActionCapsuleText, { color: currentTheme.background }]}>
            {lang === 'en' ? 'VERIFY MOBILE TELEPHONY NUMBER' : 'THIBITISHA NAMBA YA SIMU'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.secondaryActionRowOutline, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('AuthHub')}
        >
          <Text style={[styles.secondaryActionText, { color: currentTheme.text }]}>
            {lang === 'en' ? 'ACCESS ADVANCED IDENTITY HUB' : 'INGIA KUPITIA NJIA NYINGINE'}
          </Text>
        </TouchableOpacity>

        <View style={styles.dividerWireframeRow}>
          <View style={[styles.hairlineRule, { backgroundColor: currentTheme.border }]} />
          <Text style={[styles.dividerLabelText, { color: currentTheme.muted }]}>
            {lang === 'en' ? 'OR' : 'AU'}
          </Text>
          <View style={[styles.hairlineRule, { backgroundColor: currentTheme.border }]} />
        </View>

        <TouchableOpacity 
          style={styles.guestLinkContainer}
          activeOpacity={0.7}
          onPress={executeGuestBypassSystemAction}
        >
          <Text style={[styles.guestActionLinkString, { color: currentTheme.primary }]}>
            {lang === 'en' ? 'Bypass authentication as temporary guest' : 'Endelea kama mgeni wa muda'}
          </Text>
          <CustomIcon name="menu" size={12} color={currentTheme.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: { flex: 1, justifyContent: 'space-between' },
  brandingBlock: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  geometricLogoRing: { width: 64, height: 64, borderRadius: 16, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  platformTitle: { fontSize: 22, fontWeight: '800', letterSpacing: 2 },
  platformSubtitle: { fontSize: 9, fontWeight: '700', letterSpacing: 1, marginTop: 6, textAlign: 'center' },
  // 1. DIMENSIONS APPLICATION: Restricts container max width to prevent element scaling distortion on tablets
  actionsBlockContainer: { paddingHorizontal: 24, width: Math.min(width, 480), alignSelf: 'center' },
  primaryActionCapsule: { width: '100%', paddingVertical: 14, borderRadius: 25, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  primaryActionCapsuleText: { fontSize: 11, fontWeight: '700', letterSpacing: 0.8 },
  secondaryActionRowOutline: { width: '100%', paddingVertical: 14, borderRadius: 25, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  secondaryActionText: { fontSize: 11, fontWeight: '700', letterSpacing: 0.8 },
  dividerWireframeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginVertical: 24 },
  hairlineRule: { height: 1, flex: 1 },
  dividerLabelText: { fontSize: 10, fontWeight: '800', marginHorizontal: 16 },
  guestLinkContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 8 },
  guestActionLinkString: { fontSize: 13, fontWeight: '600', marginRight: 6, letterSpacing: -0.2 }
});
