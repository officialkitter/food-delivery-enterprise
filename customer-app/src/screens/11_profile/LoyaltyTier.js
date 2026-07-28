import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppContext } from '../context/AppContext';

export default function LoyaltyTier() {
  const { activeTheme } = useContext(AppContext);
  const theme = getThemeTokens(activeTheme?.tier_level || 'BASIC');

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.progressCard, { backgroundColor: theme.surface }]}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>Milestone Architecture Progress</Text>
        <View style={[styles.ringPlaceholder, { borderColor: theme.indicatorCapsule, backgroundColor: theme.accentGlow }]}>
          <Text style={[styles.ringText, { color: theme.textPrimary }]}>94%</Text>
        </View>
        <Text style={[styles.badgeText, { color: theme.textSecondary }]}>Unlocked Community Badge: Elite Vanguard</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  progressCard: { padding: 24, borderRadius: 16, alignItems: 'center' },
  title: { fontSize: 16, fontWeight: '600', marginBottom: 20 },
  ringPlaceholder: { width: 140, height: 140, borderRadius: 70, borderWidth: 8, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  ringText: { fontSize: 24, fontWeight: '700' },
  badgeText: { fontSize: 13, fontWeight: '500' }
});
