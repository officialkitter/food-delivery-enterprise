import React from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function MenuScreen({ menuName, menuPrice, onNameChange, onPriceChange, onCreate }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Add Menu Item</Text>
      <TextInput style={styles.input} placeholder="Item name" value={menuName} onChangeText={onNameChange} />
      <TextInput style={styles.input} placeholder="Price TZS" keyboardType="numeric" value={menuPrice} onChangeText={onPriceChange} />
      <TouchableOpacity style={styles.primaryBtn} onPress={onCreate}><Text style={styles.btnText}>Create Item</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#e5e7eb' },
  title: { fontSize: 16, fontWeight: '700', color: '#111827' },
  input: { borderWidth: 1, borderColor: '#d1d5db', borderRadius: 10, padding: 10, marginTop: 10, marginBottom: 10 },
  primaryBtn: { backgroundColor: '#059669', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, alignSelf: 'flex-start' },
  btnText: { color: '#fff', fontWeight: '700' },
});
