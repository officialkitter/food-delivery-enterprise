import React, { useContext } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { AppContext } from '../context/AppContext';
import { getThemeTokens } from '../../shared/theme/getThemeTokens';

export default function SavedAddress() {
  const { activeTheme } = useContext(AppContext);
  const theme = getThemeTokens(activeTheme?.tier_level || 'BASIC');

  const locations = [
    { id: '1', label: 'Home Base', path: 'Block A, Suite 402, Corporate District' },
    { id: '2', label: 'Work Headquarter', path: 'Tower 11, Financial Avenue' },
    { id: '3', label: 'Party Venue Arena', path: 'Horizon Pavilion, Waterfront Deck' }
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <FlatList 
        data={locations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.accentGlow }]}>
            <View style={styles.metaRow}>
              <Text style={[styles.label, { color: theme.indicatorCapsule }]}>{item.label}</Text>
            </View>
            <Text style={[styles.path, { color: theme.textPrimary }]}>{item.path}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { padding: 20, borderRadius: 14, marginBottom: 12, borderWidth: 1 },
  metaRow: { flexDirection: 'row', marginBottom: 6 },
  label: { fontSize: 12, fontWeight: '700', letterSpacing: 0.5 },
  path: { fontSize: 14, lineHeight: 20 }
});
