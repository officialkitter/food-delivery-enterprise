import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform  } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeStore } from '../../context/ThemeStore'; // Imetumika
import { useApp } from '../../context/AppContext';
import { CustomIcon } from '../../components/CustomIcon';
import propTypes from 'prop-types'; // Imetumika

PassCreate.propTypes = {
  navigation: propTypes.object.isRequired
};

export default function PassCreate({ navigation }) {
  const { theme } = useApp();
  const insets = useSafeAreaInsets(); // Imetumika
  const { currentTheme } = useThemeStore(); // Imetumika chini kubadili staili ya kibodi
  const [pass, setPass] = useState('');

  const evaluateStrength = () => {
    if (pass.length === 0) return { label: 'Empty', color: '#888', weight: '0%' };
    if (pass.length < 6) return { label: 'Weak', color: '#E50914', weight: '33%' };
    if (pass.length < 10) return { label: 'Medium', color: '#FF6B00', weight: '66%' };
    return { label: 'Strong Structural Key', color: '#D4AF37', weight: '100%' };
  };

  const strength = evaluateStrength();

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
        <View style={styles.header}>
          <CustomIcon name="lock" size={32} color={theme.text} />
          <Text style={[styles.title, { color: theme.text }]}>Construct Security Key</Text>
        </View>

        <TextInput 
          secureTextEntry 
          style={[styles.input, { borderColor: theme.text, color: theme.text, backgroundColor: theme.glow }]} 
          placeholder="Secure passphrase" 
          placeholderTextColor="rgba(128,128,128,0.5)" 
          value={pass} 
          onChangeText={setPass}
          keyboardAppearance={currentTheme === 'dark' ? 'dark' : 'light'} // Matumizi ya currentTheme hapa
        />

        <View style={styles.metrics}>
          <Text style={[styles.metricLabel, { color: theme.text }]}>Complexity: {strength.label}</Text>
          <View style={styles.barContainer}>
            <View style={[styles.bar, { width: strength.weight, backgroundColor: strength.color }]} />
          </View>
        </View>

        <TouchableOpacity style={[styles.btn, { backgroundColor: theme.text }]} onPress={() => navigation.navigate('UserClaim')}>
          <Text style={[styles.btnText, { color: theme.bg }]}>LOCK MATRIX</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 32, justifyContent: 'center' },
  header: { alignItems: 'center', marginBottom: 24 },
  title: { fontSize: 24, fontWeight: '800', marginTop: 12 },
  input: { height: 56, borderWidth: 1, borderRadius: 12, paddingHorizontal: 16, fontSize: 16, marginBottom: 16 },
  metrics: { marginBottom: 32 },
  metricLabel: { fontSize: 12, fontWeight: '600', marginBottom: 8 },
  barContainer: { height: 4, width: '100%', backgroundColor: 'rgba(128,128,128,0.2)', borderRadius: 2 },
  bar: { height: '100%', borderRadius: 2 },
  btn: { height: 56, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  btnText: { fontWeight: '700' }
});
