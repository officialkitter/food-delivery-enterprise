import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppContext } from '../context/AppContext';

import propTypes from 'prop-types';

CurrencyCalc.propTypes = {
  route: propTypes.object.isRequired,
};

export default function CurrencyCalc({ route }) {
  const { activeTheme } = useContext(AppContext);
  const theme = getThemeTokens(activeTheme?.tier_level || 'BASIC');
  const { targetCurrency } = route.params || { targetCurrency: 'USD' };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.card, { backgroundColor: theme.surface }]}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>Computational Cross-Border Mathematics</Text>
        <Text style={[styles.formula, { color: theme.textSecondary }]}>Base Conversion Pipeline: 1.00 USD</Text>
        <Text style={[styles.result, { color: theme.indicatorCapsule }]}>Target Matrix Value: {targetCurrency} Evaluation</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { padding: 24, borderRadius: 16 },
  title: { fontSize: 16, fontWeight: '600', marginBottom: 12 },
  formula: { fontSize: 14, marginVertical: 4 },
  result: { fontSize: 15, fontWeight: '700', marginTop: 12 }
});
