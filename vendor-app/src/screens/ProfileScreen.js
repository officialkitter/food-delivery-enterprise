import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Business Profile</Text>
      <Text style={styles.meta}>Vendor ID: demo-vendor</Text>
      <Text style={styles.meta}>Market: Tanzania</Text>
      <Text style={styles.meta}>Language support: EN/SW</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#e5e7eb' },
  title: { fontSize: 16, fontWeight: '700', color: '#111827' },
  meta: { marginTop: 5, color: '#374151' },
});
