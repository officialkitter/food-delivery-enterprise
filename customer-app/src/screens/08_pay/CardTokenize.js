import React, { useState } from 'react';
import propTypes from 'prop-types';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useAppConstants } from '../../context/AppContext';

export default function CardTokenize({ navigation }) {
  const { activeTheme } = useAppConstants();
  const [form, setForm] = useState({ number: '', expiry: '', cvc: '', name: '' });
  const [loading, setLoading] = useState(false);

  const handleEncryptionProtocol = () => {
    if (!form.number || !form.expiry || !form.cvc) {
      Alert.alert('Validation Failure', 'All financial cryptographic parameters are mandatory.');
      return;
    }
    setLoading(true);
    // Simulate frontend hashing conversion loop before storing inside MongoDB permanent metadata structure
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Security Vault Success', 'Asymmetric card tokenization hash generated perfectly.');
      navigation.navigate('VaultManager');
    }, 1500);
  };

  return (
    <View style={[styles.container, { backgroundColor: activeTheme.backgroundColor }]}>
      <Text style={[styles.label, { color: activeTheme.textColor }]}>Cardholder Full Name</Text>
      <TextInput
        style={[styles.input, { borderColor: 'rgba(255,255,255,0.1)', color: activeTheme.textColor }]}
        placeholder="e.g. A. RUGAMBWA"
        placeholderTextColor="#555555"
        onChangeText={(text) => setForm({ ...form, name: text })}
      />

      <Text style={[styles.label, { color: activeTheme.textColor }]}>PAN Credit Card Number</Text>
      <TextInput
        style={[styles.input, { borderColor: 'rgba(255,255,255,0.1)', color: activeTheme.textColor }]}
        placeholder="0000 0000 0000 0000"
        placeholderTextColor="#555555"
        keyboardType="numeric"
        maxLength={16}
        onChangeText={(text) => setForm({ ...form, number: text })}
      />

      <View style={styles.row}>
        <View style={styles.flexHalf}>
          <Text style={[styles.label, { color: activeTheme.textColor }]}>Expiry Date</Text>
          <TextInput
            style={[styles.input, { borderColor: 'rgba(255,255,255,0.1)', color: activeTheme.textColor }]}
            placeholder="MM/YY"
            placeholderTextColor="#555555"
            keyboardType="numeric"
            maxLength={5}
            onChangeText={(text) => setForm({ ...form, expiry: text })}
          />
        </View>
        <View style={styles.flexHalf}>
          <Text style={[styles.label, { color: activeTheme.textColor }]}>Security Code (CVC)</Text>
          <TextInput
            style={[styles.input, { borderColor: 'rgba(255,255,255,0.1)', color: activeTheme.textColor }]}
            placeholder="000"
            placeholderTextColor="#555555"
            secureTextEntry
            keyboardType="numeric"
            maxLength={3}
            onChangeText={(text) => setForm({ ...form, cvc: text })}
          />
        </View>
      </View>

      <TouchableOpacity
        onPress={handleEncryptionProtocol}
        disabled={loading}
        style={[styles.lockBtn, { backgroundColor: activeTheme.primaryAccent }]}
      >
        <Text style={[styles.lockBtnText, { color: activeTheme.id === 'BASIC' ? '#FFFFFF' : '#000000' }]}>
          {loading ? 'Encrypting Base Hash...' : 'Sign & Tokenize Asset'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

CardTokenize.propTypes = {
  navigation: propTypes.shape({
    navigate: propTypes.func.isRequired,
  }).isRequired,
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  label: { fontSize: 12, fontWeight: '600', textTransform: 'uppercase', marginBottom: 6, letterSpacing: 0.5 },
  input: { height: 48, borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, marginBottom: 16, backgroundColor: 'rgba(255,255,255,0.01)' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  flexHalf: { width: '48%' },
  lockBtn: { height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center', marginTop: 24 },
  lockBtnText: { fontSize: 14, fontWeight: '700', letterSpacing: 0.5 },
});
