import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import propTypes from 'prop-types';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeStore } from '../../context/ThemeStore';

function ComingSoonScreen({ navigation, route }) {
  const { currentTheme } = useThemeStore();
  const featureName = route?.params?.featureName || 'Feature';
  const description =
    route?.params?.description ||
    'This capability is already planned in the platform roadmap and will be available in a future release.';

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: currentTheme.background }]}> 
      <View style={[styles.card, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}> 
        <Text style={[styles.badge, { color: currentTheme.primary }]}>Coming Soon</Text>
        <Text style={[styles.title, { color: currentTheme.text }]}>{featureName}</Text>
        <Text style={[styles.description, { color: currentTheme.muted }]}>{description}</Text>

        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={[styles.button, { backgroundColor: currentTheme.primary }]}
        >
          <Text style={[styles.buttonText, { color: currentTheme.background }]}>Back to App</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

ComingSoonScreen.propTypes = {
  navigation: propTypes.shape({
    goBack: propTypes.func.isRequired,
  }).isRequired,
  route: propTypes.shape({
    params: propTypes.shape({
      featureName: propTypes.string,
      description: propTypes.string,
    }),
  }),
};

ComingSoonScreen.defaultProps = {
  route: undefined,
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 22,
  },
  badge: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 20,
  },
  button: {
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '700',
  },
});

export default ComingSoonScreen;
