import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { AppContext } from '../context/AppContext';


export default function ReferralShare() {
  const { activeTheme } = useContext(AppContext);
  const theme = getThemeTokens(activeTheme?.tier_level || 'BASIC');

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.card, { backgroundColor: theme.surface }]}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>Unique Tracking Link Pipeline</Text>
        <Text style={[styles.body, { color: theme.textSecondary }]}>
          Distribute this tracking link to instantly increment active asset credit balance parameters.
        </Text>
        <View style={[styles.linkBox, { backgroundColor: theme.background, borderColor: theme.accentGlow }]}>
          <Text style={[styles.linkText, { color: theme.indicatorCapsule }]}>https://buza.io</Text>
        </View>
        <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.indicatorCapsule }]}>
          <Text style={styles.actionText}>Copy Tracking URL</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { padding: 24, borderRadius: 16 },
  title: { fontSize: 16, fontWeight: '600', marginBottom: 12 },
  body: { fontSize: 14, lineHeight: 22, marginBottom: 16 },
  linkBox: { padding: 14, borderRadius: 8, borderWidth: 1, marginBottom: 20 },
  linkText: { fontSize: 13, fontWeight: '600' },
  actionBtn: { height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  actionText: { color: '#FFFFFF', fontWeight: '600' }
});
