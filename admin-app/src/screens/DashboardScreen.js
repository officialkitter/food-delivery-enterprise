import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function DashboardScreen({ dashboard }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Operations Overview</Text>
      <Text style={styles.meta}>Active customers: {dashboard?.activeCustomers ?? 0}</Text>
      <Text style={styles.meta}>Active vendors: {dashboard?.activeVendors ?? 0}</Text>
      <Text style={styles.meta}>Active drivers: {dashboard?.activeDrivers ?? 0}</Text>
      <Text style={styles.meta}>Open orders: {dashboard?.openOrders ?? 0}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#e9d5ff' },
  title: { fontSize: 16, fontWeight: '700', color: '#3b0764' },
  meta: { marginTop: 5, color: '#4b5563' },
});
