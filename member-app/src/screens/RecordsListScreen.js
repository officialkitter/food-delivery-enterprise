import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

export default function RecordsListScreen({ data, primaryKey }) {
  return (
    <FlatList
      data={data}
      keyExtractor={(item, index) => String(item[primaryKey] || index)}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.title}>{item.title || item.name || item.question || 'Record'}</Text>
          <Text style={styles.meta}>{item.description || item.answer || item.status || ''}</Text>
        </View>
      )}
      ListEmptyComponent={<Text style={styles.empty}>No records available.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#fde68a' },
  title: { fontSize: 16, fontWeight: '700', color: '#78350f' },
  meta: { marginTop: 5, color: '#57534e' },
  empty: { color: '#6b7280', marginTop: 22, textAlign: 'center' },
});
