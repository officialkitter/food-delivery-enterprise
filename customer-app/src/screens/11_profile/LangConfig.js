import React, { useContext } from 'react';
import propTypes from 'prop-types';
import { View, Text, StyleSheet } from 'react-native';
import { AppContext } from '../context/AppContext';

export default function LangConfig({ route }) {
  const { activeTheme } = useContext(AppContext);
  const theme = getThemeTokens(activeTheme?.tier_level || 'BASIC');
  const { lang } = route.params || { lang: 'EN' };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.card, { backgroundColor: theme.surface }]}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>Localization Engine Parameters</Text>
        <Text style={[styles.desc, { color: theme.textSecondary }]}>Active Code Pipeline Target: {lang}</Text>
        <Text style={[styles.desc, { color: theme.textSecondary }]}>Layout Alignment Strategy: Left-To-Right (LTR)</Text>
      </View>
    </View>
  );
}

LangConfig.propTypes = {
  route: propTypes.shape({
    params: propTypes.shape({
      lang: propTypes.string,
    }),
  }),
};

LangConfig.defaultProps = {
  route: undefined,
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { padding: 24, borderRadius: 16 },
  title: { fontSize: 16, fontWeight: '600', marginBottom: 12 },
  desc: { fontSize: 14, marginTop: 6 }
});
