import React, { useContext } from 'react';
import { View, Text, StyleSheet, Switch, ScrollView } from 'react-native';
import { AppContext } from '../context/AppContext';

export default function HubMatrix() {
  const { activeTheme } = useContext(AppContext);
  const theme = getThemeTokens(activeTheme?.tier_level || 'BASIC');

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.section, { backgroundColor: theme.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Privacy Matrix</Text>
        <View style={styles.row}>
          <Text style={[styles.rowText, { color: theme.textSecondary }]}>Anonymize FudCamp Metadata</Text>
          <Switch trackColor={{ true: theme.indicatorCapsule }} value={true} onValueChange={() => {}} />
        </View>
        <View style={styles.row}>
          <Text style={[styles.rowText, { color: theme.textSecondary }]}>Cascade Post-Deletion Chains</Text>
          <Switch trackColor={{ true: theme.indicatorCapsule }} value={true} onValueChange={() => {}} />
        </View>
      </View>

      <View style={[styles.section, { backgroundColor: theme.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Payment Authorization Security</Text>
        <View style={styles.row}>
          <Text style={[styles.rowText, { color: theme.textSecondary }]}>Biometric Hardware Authentication</Text>
          <Switch trackColor={{ true: theme.indicatorCapsule }} value={false} onValueChange={() => {}} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  section: { padding: 20, borderRadius: 16, marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '600', marginBottom: 16, letterSpacing: 0.5 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12 }
});
