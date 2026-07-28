import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext';
import { CustomIcon } from '../../components/CustomIcon';
import propTypes from 'prop-types';

Biometric.propTypes = {
  navigation: propTypes.object.isRequired
};

export default function Biometric({ navigation }) {
  const { theme } = useApp();
  
  // 1. INSETS VARIABLES: Destructured to manage device-specific padding rules
  const { top, bottom, left, right } = useSafeAreaInsets();

  // 2. STATE VARIABLE: Implemented to track active state selection
  const [isProvisioned, setIsProvisioned] = useState(false);

  const completeAuthConfiguration = () => {
    setIsProvisioned(true);
    alert('Biometric Core Activated. Redirecting into Buza Dynamic Workspace.');
    // 3. NAVIGATION VARIABLE: Used to route user to the dashboard workspace upon activation
    navigation.navigate('WorkspaceDashboard');
  };

  const handleBypass = () => {
    // 3. NAVIGATION VARIABLE: Used to fallback/go back if bypassed
    navigation.goBack();
  };

  return (
    <View style={[
      styles.container, 
      { 
        backgroundColor: theme.bg,
        // Applying left/right insets for landscape orientation protection
        paddingLeft: Math.max(left, 20),
        paddingRight: Math.max(right, 20),
        paddingTop: Math.max(top, 20), // Ensuring top padding for status bar clearance
        paddingBottom: 0 // Bottom padding is managed within the sheet component for better control
      }
    ]}>
      <View style={[
        styles.sheet, 
        { 
          backgroundColor: theme.bg, 
          borderColor: theme.text,
          // Applying bottom inset to offset device hardware indicator bars
          paddingBottom: Math.max(bottom, 32) 
        }
      ]}>
        <View style={[styles.indicator, { backgroundColor: theme.text, opacity: 0.2 }]} />
        
        {/* 4. CUSTOMICON COMPONENT: Integrated into layout view structure */}
        <CustomIcon name="fingerprint" size={40} color={theme.text} style={styles.iconSpacing} />

        <Text style={[styles.title, { color: theme.text }]}>Hardware Security Layer</Text>
        
        {/* State monitoring display */}
        <Text style={[styles.statusText, { color: theme.text }]}>
          Status: {isProvisioned ? 'Provisioned' : 'Not Configured'}
        </Text>

        <Text style={[styles.desc, { color: theme.text }]}>
          Opt-in to attach native OS keystore biometric pipelines (FaceID / TouchID decryption loops) for high-speed local data orchestration checkpoints.
        </Text>
        
        <TouchableOpacity style={[styles.optInBtn, { backgroundColor: theme.text }]} onPress={completeAuthConfiguration}>
          <Text style={[styles.optInText, { color: theme.bg }]}>PROVISION BIOMETRIC ACCESS</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.skip} onPress={handleBypass}>
          <Text style={[styles.skipTxt, { color: theme.text }]}>Bypass For Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'flex-end' },
  sheet: { borderTopLeftRadius: 32, borderTopRightRadius: 32, borderTopWidth: 1, paddingHorizontal: 32, paddingTop: 32, alignItems: 'center' },
  indicator: { width: 40, height: 4, borderRadius: 2, marginBottom: 24 },
  iconSpacing: { marginBottom: 16 },
  title: { fontSize: 20, fontWeight: '800', marginBottom: 4 },
  statusText: { fontSize: 12, opacity: 0.5, marginBottom: 16, fontStyle: 'italic' },
  desc: { fontSize: 14, textAlign: 'center', opacity: 0.7, lineHeight: 22, marginBottom: 32 },
  optInBtn: { width: '100%', height: 56, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  optInText: { fontWeight: '700', letterSpacing: 0.5 },
  skip: { padding: 8 },
  skipTxt: { fontSize: 13, textDecorationLine: 'underline', opacity: 0.6 }
});
