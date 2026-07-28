import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function AvailabilityScreen() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Availability</Text>
      <Text style={styles.meta}>Open now and accepting orders.</Text>
      <Text style={styles.meta}>Tip: connect to your vendor profile settings for schedules.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#e5e7eb' },
  title: { fontSize: 16, fontWeight: '700', color: '#111827' },
  meta: { marginTop: 5, color: '#374151' },
});
