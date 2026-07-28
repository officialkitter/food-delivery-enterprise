import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

export default function RecordsListScreen({ data, primaryKey }) {
  return (
    <FlatList
      data={data}
      keyExtractor={(item, index) => String(item[primaryKey] || index)}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.title}>{item.name || item.id || 'Record'}</Text>
          <Text style={styles.meta}>{JSON.stringify(item)}</Text>
        </View>
      )}
      ListEmptyComponent={<Text style={styles.empty}>No records yet.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#e9d5ff' },
  title: { fontSize: 16, fontWeight: '700', color: '#3b0764' },
  meta: { marginTop: 5, color: '#4b5563' },
  empty: { color: '#6b7280', marginTop: 22, textAlign: 'center' },
});
