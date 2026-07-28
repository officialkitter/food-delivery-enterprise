import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function DashboardScreen({ ordersCount, health, message }) {
  return (
    <View>
      <View style={styles.card}>
        <Text style={styles.title}>Vendor Command Center</Text>
        <Text style={styles.meta}>Open orders: {ordersCount}</Text>
        <Text style={styles.meta}>Supabase: {health?.supabase?.mode || 'unknown'}</Text>
        <Text style={styles.meta}>Cloudinary: {health?.cloudinary?.mode || 'unknown'}</Text>
      </View>
      <View style={styles.card}><Text style={styles.meta}>{message}</Text></View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#e5e7eb' },
  title: { fontSize: 16, fontWeight: '700', color: '#111827' },
  meta: { marginTop: 5, color: '#374151' },
});
