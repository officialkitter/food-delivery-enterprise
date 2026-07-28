import React, { useContext } from 'react';
import propTypes from 'prop-types';
import { Platform, StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { AppContext } from '../../context/AppContext';
import { THEMES } from './theme';

export default function DmTimer({ route, navigation }) {
  const { activeTheme } = useContext(AppContext);
  const theme = THEMES[activeTheme?.tier_level] || THEMES.BASIC;
  const { expiresAt } = route.params || { expiresAt: Date.now() + 3600000 };

  const calculateRemainingSeconds = () => {
    return Math.max(0, Math.round((expiresAt - Date.now()) / 1000));
  };

  return (
    <View style={styles.overlayContainer}>
      <View style={[styles.modalCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
        <Text style={[styles.title, { color: theme.text }]}>Cryptographic Life Cycle</Text>
        <Text style={[styles.subtitle, { color: theme.subText }]}>
          Automated cron routines drop and overwrite baseline tables instantly on zero counts.
        </Text>
        
        <View style={[styles.timerContainer, { backgroundColor: theme.glow }]}>
          <Text style={[styles.timerValue, { color: theme.accent }]}>
            {calculateRemainingSeconds()}s
          </Text>
        </View>

        <TouchableOpacity 
          style={[styles.closeButton, { backgroundColor: theme.accent }]} 
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.closeButtonText}>Acknowledge Pipeline</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

DmTimer.propTypes = {
  route: propTypes.shape({
    params: propTypes.shape({
      expiresAt: propTypes.number,
    }),
  }),
  navigation: propTypes.shape({
    goBack: propTypes.func.isRequired,
  }).isRequired,
};

const styles = StyleSheet.create({
  overlayContainer: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center', padding: 24 },
  modalCard: { width: '100%', padding: 24, borderRadius: 20, borderWidth: 1, alignItems: 'center' },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 13, textAlign: 'center', marginBottom: 20, lineHeight: 18 },
  timerContainer: { paddingVertical: 16, paddingHorizontal: 32, borderRadius: 12, marginBottom: 24 },
  timerValue: { fontSize: 32, fontWeight: '800', fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' },
  closeButton: { width: '100%', height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  closeButtonText: { color: '#FFFFFF', fontWeight: '600', fontSize: 15 },
});
