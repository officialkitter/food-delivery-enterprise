import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function OrdersScreen({ orders, onSetStatus }) {
  if (!orders.length) return <Text style={styles.empty}>No active orders yet.</Text>;

  return (
    <FlatList
      data={orders}
      keyExtractor={(item, index) => String(item.id || index)}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.title}>Order #{item.id || 'N/A'}</Text>
          <Text style={styles.meta}>Status: {item.status || 'NEW'}</Text>
          <View style={styles.row}>
            <TouchableOpacity style={styles.primaryBtn} onPress={() => onSetStatus(item.id, 'PREPARING')}>
              <Text style={styles.btnText}>Preparing</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryBtn} onPress={() => onSetStatus(item.id, 'READY')}>
              <Text style={styles.btnText}>Ready</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#e5e7eb' },
  title: { fontSize: 16, fontWeight: '700', color: '#111827' },
  meta: { marginTop: 5, color: '#374151' },
  row: { flexDirection: 'row', gap: 10, marginTop: 10 },
  primaryBtn: { backgroundColor: '#059669', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, alignSelf: 'flex-start' },
  secondaryBtn: { backgroundColor: '#0ea5e9', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, alignSelf: 'flex-start' },
  btnText: { color: '#fff', fontWeight: '700' },
  empty: { color: '#6b7280', marginTop: 22, textAlign: 'center' },
});
