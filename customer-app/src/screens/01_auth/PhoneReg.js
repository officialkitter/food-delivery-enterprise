import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native'; // Zimeongezwa zilizokosekana
import { useSafeAreaInsets } from 'react-native-safe-area-context'; // Imetumika
import { useThemeStore } from '../../context/ThemeStore'; // Imetumika
import { useApp } from '../../context/AppContext';
import { CustomIcon } from '../../components/CustomIcon'; // Imetumika
import propTypes from 'prop-types'; // Imetumika

PhoneReg.propTypes = {
  navigation: propTypes.object.isRequired
};

export default function PhoneReg({ navigation }) {
  const { theme } = useApp();
  const insets = useSafeAreaInsets(); // Imetumika kuweka nafasi salama
  const { currentTheme } = useThemeStore(); // Imetumika kubadili staili ya kibodi
  const [phone, setPhone] = useState('');

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={{ flex: 1 }}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
    >
      <ScrollView 
        contentContainerStyle={[
          styles.container, 
          { 
            backgroundColor: theme.bg,
            paddingTop: insets.top || 32,
            paddingBottom: insets.bottom || 32 
          }
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.iconWrapper}>
          <CustomIcon name="phone" size={40} color={theme.text} />
        </View>

        <Text style={[styles.header, { color: theme.text }]}>Phone Registration</Text>
        
        <View style={[styles.inputFrame, { borderColor: theme.text, backgroundColor: theme.glow }]}>
          <Text style={[styles.countryCode, { color: theme.text, borderColor: theme.text }]}>+255</Text>
          <TextInput 
            style={[styles.input, { color: theme.text }]} 
            placeholder="712345678" 
            placeholderTextColor="rgba(128,128,128,0.5)" 
            keyboardType="phone-pad" 
            value={phone} 
            onChangeText={setPhone} 
            keyboardAppearance={currentTheme === 'dark' ? 'dark' : 'light'}
          />
        </View>

        <TouchableOpacity style={[styles.nextBtn, { backgroundColor: theme.text }]} onPress={() => navigation.navigate('OtpVerify')}>
          <Text style={[styles.nextTxt, { color: theme.bg }]}>REQUEST VERIFICATION TOKEN</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 32, justifyContent: 'center' },
  iconWrapper: { alignItems: 'center', marginBottom: 16 },
  header: { fontSize: 24, fontWeight: '800', marginBottom: 24, textAlign: 'center' },
  inputFrame: { flexDirection: 'row', height: 56, borderWidth: 1, borderRadius: 12, alignItems: 'center', paddingHorizontal: 16, marginBottom: 24 },
  countryCode: { fontWeight: '700', marginRight: 12, borderRightWidth: 1, paddingRight: 12 },
  input: { flex: 1, height: '100%', fontSize: 16, fontWeight: '600' },
  nextBtn: { height: 56, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  nextTxt: { fontWeight: '700', letterSpacing: 0.5 }
});
