import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function QueueScreen({ queue, onAccept, onComplete }) {
  if (!queue.length) {
    return <Text style={styles.empty}>No assignments available right now.</Text>;
  }

  return (
    <FlatList
      data={queue}
      keyExtractor={(item) => item.assignmentId}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.title}>{item.vendorName} {'->'} {item.customerName}</Text>
          <Text style={styles.meta}>Status: {item.status}</Text>
          <Text style={styles.meta}>Distance: {item.distanceKm} km</Text>
          <View style={styles.row}>
            <TouchableOpacity style={styles.primaryBtn} onPress={() => onAccept(item.assignmentId)}>
              <Text style={styles.btnText}>Accept</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryBtn} onPress={() => onComplete(item.assignmentId)}>
              <Text style={styles.btnText}>Complete</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#e3ece8' },
  title: { fontSize: 16, fontWeight: '700', color: '#123' },
  meta: { marginTop: 5, color: '#445' },
  row: { flexDirection: 'row', gap: 10, marginTop: 10 },
  primaryBtn: { backgroundColor: '#0b7', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  secondaryBtn: { backgroundColor: '#1d4ed8', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  btnText: { color: '#fff', fontWeight: '700' },
  empty: { color: '#556', marginTop: 22, textAlign: 'center' },
});
