import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { AppContext } from '../context/AppContext';
import propTypes from 'prop-types';

LangSelect.propTypes = {
  navigation: propTypes.object.isRequired,
};

export default function LangSelect({ navigation }) {
  const { activeTheme } = useContext(AppContext);
  const theme = getThemeTokens(activeTheme?.tier_level || 'BASIC');

  const languages = [
    { code: 'EN', name: 'English (Global Spectrum)' },
    { code: 'SW', name: 'Kiswahili (Regional Hub)' },
    { code: 'FR', name: 'Français (Euro Platform)' }
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {languages.map((lang) => (
        <TouchableOpacity 
          key={lang.code}
          style={[styles.tile, { backgroundColor: theme.surface, borderColor: theme.accentGlow }]}
          onPress={() => navigation.navigate('LangConfig', { lang: lang.code })}
        >
          <Text style={[styles.code, { color: theme.indicatorCapsule }]}>{lang.code}</Text>
          <Text style={[styles.name, { color: theme.textPrimary }]}>{lang.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  tile: { flexDirection: 'row', alignItems: 'center', padding: 20, borderRadius: 12, marginBottom: 12, borderWidth: 1 },
  code: { fontSize: 16, fontWeight: '700', marginRight: 16 },
  name: { fontSize: 15, fontWeight: '500' }
});
