import React, { useMemo } from 'react';
import propTypes from 'prop-types';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useThemeStore } from '../../context/ThemeStore';
import { SafeAreaView } from 'react-native-safe-area-context';

ChatExpiry.propTypes = {
  navigation: propTypes.shape({
    goBack: propTypes.func.isRequired,
  }).isRequired,
};

export default function ChatExpiry({ navigation }) {
  const activeTier = useThemeStore((state) => state.activeTier);
  const theme = { tier_level: activeTier || 'BASIC' };

  const themeStyles = useMemo(() => {
    switch (theme.tier_level) {
      case 'PRESIDENTIAL':
      case 'DIAMOND_ELITE':
        return {
          backgroundColor: '#000000',
          textColor: '#FFFFFF',
          subTextColor: '#A1A1AA',
          accentColor: '#D4AF37',
          borderColor: 'rgba(212, 175, 55, 0.3)'
        };
      case 'PREMIUM':
      case 'ELITE':
      case 'GOLD':
        return {
          backgroundColor: '#0B0C10',
          textColor: '#C5C6C7',
          subTextColor: '#66FCF1',
          accentColor: '#E50914',
          borderColor: '#45A29E'
        };
      case 'BASIC':
      default:
        return {
          backgroundColor: '#FFFFFF',
          textColor: '#1E1E1E',
          subTextColor: '#757575',
          accentColor: '#FF6B00',
          borderColor: '#E0E0E0'
        };
    }
  }, [theme.tier_level]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeStyles.backgroundColor }]}>
      <View style={styles.alertContent}>
        <View style={[styles.iconPlaceholder, { borderColor: themeStyles.accentColor }]}>
          <Text style={[styles.iconText, { color: themeStyles.accentColor }]}>24h</Text>
        </View>
        
        <Text style={[styles.title, { color: themeStyles.textColor }]}>
          Ephemeral Cleanup Lifecycle
        </Text>
        
        <Text style={[styles.description, { color: themeStyles.subTextColor }]}>
          This discussion thread is structurally linked via cascade deletion database rules directly to its parent post. 
          The instant an item hits its 24-hour timestamp, the automated pipeline strips all personal identifiers, 
          copies raw metadata to long-term analytical structures (HistoricalFoodTrends), and completely purges 
          active chat rows and asset binaries from current deployment layers.
        </Text>

        <TouchableOpacity
          style={[styles.acknowledgeButton, { backgroundColor: themeStyles.accentColor }]}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>Understood</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertContent: {
    paddingHorizontal: 24,
    alignItems: 'center',
    textAlign: 'center',
  },
  iconPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  iconText: {
    fontSize: 16,
    fontWeight: '700',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 12,
    textAlign: 'center',
  },
  description: {
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 32,
  },
  acknowledgeButton: {
    height: 48,
    paddingHorizontal: 32,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});
