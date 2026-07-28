import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { AppContext } from '../context/AppContext';
import propTypes from 'prop-types';

CurrencyPick.propTypes = {
  navigation: propTypes.object.isRequired,
};

export default function CurrencyPick({ navigation }) {
  const { activeTheme } = useContext(AppContext);
  const theme = getThemeTokens(activeTheme?.tier_level || 'BASIC');

  const regions = ['USD', 'KES', 'TZS', 'EUR'];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.card, { backgroundColor: theme.surface }]}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>Base Display Currency Spectrum</Text>
        {regions.map((cur) => (
          <TouchableOpacity 
            key={cur}
            style={[styles.row, { borderBottomColor: theme.accentGlow }]}
            onPress={() => navigation.navigate('CurrencyCalc', { targetCurrency: cur })}
          >
            <Text style={[styles.curText, { color: theme.textPrimary }]}>{cur}</Text>
            <View style={[styles.dot, { backgroundColor: theme.indicatorCapsule }]} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { padding: 20, borderRadius: 16 },
  title: { fontSize: 15, fontWeight: '600', marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1 },
  curText: { fontSize: 15, fontWeight: '600' },
  dot: { width: 8, height: 8, borderRadius: 4 }
});
