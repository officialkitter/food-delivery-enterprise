import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native'; // Zimeongezwa zilizokosekana
import { useSafeAreaInsets } from 'react-native-safe-area-context'; // Imetumika
import { useThemeStore } from '../../context/ThemeStore'; // Imetumika
import { useApp } from '../../context/AppContext';
import { CustomIcon } from '../../components/CustomIcon'; // Imetumika
import propTypes from 'prop-types';

UserClaim.propTypes = {
  navigation: propTypes.object.isRequired
};

export default function UserClaim({ navigation }) {
  const { theme } = useApp();
  const insets = useSafeAreaInsets(); // Imetumika kuweka nafasi salama
  const { currentTheme } = useThemeStore(); // Imetumika kubadili staili ya kibodi
  const [handle, setHandle] = useState('');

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
          <CustomIcon name="user" size={40} color={theme.text} />
        </View>

        <Text style={[styles.title, { color: theme.text }]}>Claim FudCamp Handle</Text>
        <Text style={[styles.subtitle, { color: theme.text }]}>Secure your immutable identifier across the communal ecosystem feed.</Text>
        
        <View style={[styles.inputWrap, { borderColor: theme.text, backgroundColor: theme.glow }]}>
          <Text style={[styles.prefix, { color: theme.text }]}>@</Text>
          <TextInput 
            autoCapitalize="none" 
            autoCorrect={false}
            style={[styles.input, { color: theme.text }]} 
            placeholder="chef_buza" 
            placeholderTextColor="rgba(128,128,128,0.5)" 
            value={handle} 
            onChangeText={setHandle} 
            keyboardAppearance={currentTheme === 'dark' ? 'dark' : 'light'}
          />
        </View>

        <TouchableOpacity style={[styles.btn, { backgroundColor: theme.text }]} onPress={() => navigation.navigate('EmailCheck')}>
          <Text style={[styles.btnTxt, { color: theme.bg }]}>ALLOCATE HANDLE</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 32, justifyContent: 'center' },
  iconWrapper: { alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 24, fontWeight: '800', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 14, opacity: 0.6, marginBottom: 32, lineHeight: 20, textAlign: 'center' },
  inputWrap: { flexDirection: 'row', height: 56, borderWidth: 1, borderRadius: 12, alignItems: 'center', paddingHorizontal: 16, marginBottom: 32 },
  prefix: { fontSize: 18, fontWeight: '700', marginRight: 4 },
  input: { flex: 1, height: '100%', fontSize: 16, fontWeight: '600' },
  btn: { height: 56, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  btnTxt: { fontWeight: '700' }
});