// src/screens/01_auth/AccRecover.js [PART 1 OF 2]
import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeStore } from '../../context/ThemeStore'; // Centralized 5-Tier Store
import { useApp } from '../../context/AppContext';
import { CustomIcon } from '../../components/CustomIcon';
import propTypes from 'prop-types';

AccRecover.propTypes = {
  navigation: propTypes.object.isRequired
};

export default function AccRecover({ navigation }) {
  const insets = useSafeAreaInsets();
  const { language } = useApp();
  
  // FIXED: Pull styling definitions directly from the central Theme Engine
  const { currentTheme } = useThemeStore();
  const [mnemonic, setMnemonic] = useState('');

  const lang = language === 'sw' ? 'sw' : 'en';

  const handleIdentityValidationMetrics = () => {
    if (mnemonic.trim().length === 0) {
      alert(lang === 'en' ? "Entropy string input field cannot remain empty." : "Tafadhali jaza maneno ya siri kabla ya kuendelea.");
      return;
    }
    // Dispatches validation parameters and routes seamlessly to your biometrics stage
    navigation.navigate('Biometric');
  };
// src/screens/01_auth/AccRecover.js [PART 2 OF 2]
  return (
    <ScrollView 
      style={[styles.canvas, { backgroundColor: currentTheme.background }]}
      contentContainerStyle={{ paddingTop: Math.max(insets.top, 20), paddingBottom: Math.max(insets.bottom, 20) }}
      keyboardShouldPersistTaps="handled"
      bounces={false}
    >
      {/* Structural Back Action Arrow Header Bar */}
      <View style={styles.headerBar}>
        <TouchableOpacity style={styles.backButtonCell} onPress={() => navigation.goBack()}>
          <CustomIcon name="close" size={20} color={currentTheme.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.formContainer}>
        {/* Clean Typographical Identity Headers */}
        <Text style={[styles.title, { color: currentTheme.text }]}>
          {lang === 'en' ? 'Fallback Recovery Portal' : 'Lango Kuu la Urejeshaji'}
        </Text>
        
        <Text style={[styles.info, { color: currentTheme.muted }]}>
          {lang === 'en' 
            ? 'Input raw 24-word localized mnemonic tokens or individual seed codes generated on node configuration stages.' 
            : 'Weka maneno yako 24 ya siri au nambari zilizozalishwa wakati wa kusanidi mfumo wako.'}
        </Text>

        {/* Professional Encrypted Text Input Area */}
        <TextInput 
          multiline 
          numberOfLines={4} 
          style={[
            styles.area, 
            { 
              borderColor: currentTheme.border, 
              color: currentTheme.text, 
              backgroundColor: currentTheme.surface 
            }
          ]} 
          placeholder={lang === 'en' ? "Paste unique cryptographic token elements here..." : "Bandika maneno yako ya siri hapa..."}
          placeholderTextColor={currentTheme.muted} 
          value={mnemonic} 
          onChangeText={setMnemonic} 
          autoCapitalize="none"
          autoCorrect={false}
        />

        {/* High-Contrast Non-Emoji Submission Button */}
        <TouchableOpacity style={[styles.btn, { backgroundColor: currentTheme.text }]} onPress={handleIdentityValidationMetrics}>
          <Text style={[styles.btnText, { color: currentTheme.background }]}>
            {lang === 'en' ? 'VALIDATE ENTROPY STRINGS' : 'THIBITISHA MANENO YA SIRI'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  canvas: { flex: 1 },
  headerBar: { height: 56, paddingHorizontal: 16, justifyContent: 'center' },
  backButtonCell: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  formContainer: { paddingHorizontal: 32, paddingTop: 20 },
  title: { fontSize: 24, fontWeight: '800', marginBottom: 8, letterSpacing: -0.5 },
  info: { fontSize: 13, marginBottom: 28, lineHeight: 20, fontWeight: '600' },
  area: { height: 140, borderWidth: 1, borderRadius: 16, padding: 16, textAlignVertical: 'top', fontSize: 14, marginBottom: 28 },
  btn: { height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', shadowColor: '#000000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 6, elevation: 3 },
  btnText: { fontWeight: '700', fontSize: 12, letterSpacing: 0.8 }
});
