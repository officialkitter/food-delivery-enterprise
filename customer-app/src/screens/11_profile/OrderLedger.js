import React, { useContext } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { AppContext } from '../context/AppContext';
import { getThemeTokens } from '../../shared/theme/getThemeTokens';

export default function OrderLedger() {
  const { activeTheme } = useContext(AppContext);
  const theme = getThemeTokens(activeTheme?.tier_level || 'BASIC');

  const operationalLogs = [
    { id: 'TX-9021', date: '2026-06-10', amount: '1,420.00', status: 'DELIVERED', type: 'Community Catering' },
    { id: 'TX-4410', date: '2026-06-08', amount: '120.50', status: 'DELIVERED', type: 'Single Custom Plate' }
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <FlatList 
        data={operationalLogs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: theme.surface }]}>
            <View style={styles.row}>
              <Text style={[styles.txId, { color: theme.textPrimary }]}>{item.id}</Text>
              <Text style={[styles.status, { color: theme.indicatorCapsule }]}>{item.status}</Text>
            </View>
            <View style={styles.row}>
              <Text style={[styles.meta, { color: theme.textSecondary }]}>{item.date} | {item.type}</Text>
              <Text style={[styles.amount, { color: theme.textPrimary }]}>${item.amount}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { padding: 18, borderRadius: 12, marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 4 },
  txId: { fontSize: 15, fontWeight: '600' },
  status: { fontSize: 12, fontWeight: '700' },
  meta: { fontSize: 13 },
  amount: { fontSize: 15, fontWeight: '700' }
});
