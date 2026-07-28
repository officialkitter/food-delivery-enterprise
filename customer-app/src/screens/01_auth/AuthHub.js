import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeStore } from '../../context/ThemeStore';
import { useApp } from '../../context/AppContext';
import propTypes from 'prop-types';

AuthHub.propTypes = {
  navigation: propTypes.object.isRequired
};

export default function AuthHub({ navigation }) {
  const { language } = useApp();
  
  // 1. INSETS VARIABLES: Destructured safe area edges
  const { top, bottom, left, right } = useSafeAreaInsets();
  
  const currentTheme = useThemeStore((state) => state.currentTheme) || {
    bg: '#FFFFFF',
    text: '#0F172A',
    glow: '#F3F4F6',
  };
  
  // 2. MNEMONIC VARIABLE: Local state value rendered conditionally below the header
  const [mnemonic ] = useState('Secure Seed Phrase Active');

  // 3. LANG VARIABLE: Structural flag driving the localization dictionary
  const lang = language === 'sw' ? 'sw' : 'en';

  const translations = {
    en: {
      header: 'Identity Engine',
      magicLink: 'Passwordless Magic Link',
      biometric: 'Touch ID / Face ID',
      phone: 'Legacy Phone / OTP',
      forgot: 'Recover Account credentials'
    },
    sw: {
      header: 'Mtambo wa Utambulisho',
      magicLink: 'Kiungo cha Kuingia Bila Nywila',
      biometric: 'Utambulisho wa Alama za Vidole / Uso',
      phone: 'Namba ya Simu / OTP ya Zamani',
      forgot: 'Rejesha Taarifa za Akaunti'
    }
  };

  const text = translations[lang] || translations.en;
  const theme = {
    bg: currentTheme.background || '#FFFFFF',
    text: currentTheme.text || '#0F172A',
    glow: currentTheme.surface || '#F3F4F6',
  };

  return (
    <View style={[
      styles.container, 
      { 
        backgroundColor: theme.bg,
        // 4. APPLYING INSETS VARIABLES: Assigning padding to maintain system spacing limits
        paddingTop: top > 0 ? top : 32,         
        paddingBottom: bottom > 0 ? bottom : 32, 
        paddingLeft: left > 0 ? left : 32,     
        paddingRight: right > 0 ? right : 32,   
      }
    ]}>
      <Text style={[styles.header, { color: theme.text }]}>{text.header}</Text>
      
      {mnemonic ? <Text style={[styles.mnemonicText, { color: theme.text }]}>{mnemonic}</Text> : null}

      <View style={styles.list}>
        <TouchableOpacity style={[styles.row, { backgroundColor: theme.glow }]} onPress={() => navigation.navigate('EmailCheck')}>
          <Text style={[styles.label, { color: theme.text }]}>{text.magicLink}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.row, { backgroundColor: theme.glow }]} onPress={() => navigation.navigate('Biometric')}>
          <Text style={[styles.label, { color: theme.text }]}>{text.biometric}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.row, { backgroundColor: theme.glow }]} onPress={() => navigation.navigate('PhoneReg')}>
          <Text style={[styles.label, { color: theme.text }]}>{text.phone}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('PassForgot')}>
        <Text style={[styles.forgot, { color: theme.text }]}>{text.forgot}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
  header: { fontSize: 24, fontWeight: '800', marginBottom: 10 },
  mnemonicText: { fontSize: 12, opacity: 0.5, marginBottom: 30, fontStyle: 'italic' },
  list: { marginBottom: 32 },
  row: { padding: 20, borderRadius: 16, marginBottom: 12 },
  label: { fontWeight: '600', fontSize: 14 },
  forgot: { textAlign: 'center', opacity: 0.6, fontSize: 12, textDecorationLine: 'underline' }
});
