import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function EarningsScreen({ earnings }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Earnings Summary</Text>
      <Text style={styles.meta}>Completed deliveries: {earnings?.completedDeliveries ?? 0}</Text>
      <Text style={styles.meta}>Today total: {earnings?.todayTotalTzs ?? 0} TZS</Text>
      <Text style={styles.meta}>Week total: {earnings?.weekTotalTzs ?? 0} TZS</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#e3ece8' },
  title: { fontSize: 16, fontWeight: '700', color: '#123' },
  meta: { marginTop: 5, color: '#445' },
});
