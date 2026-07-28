import React, { useState } from 'react';
import { StyleSheet, Text, View, Slider } from 'react-native';
import { useAppContext } from '../context/AppContext';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SpiceScale() {
  const { activeTheme } = useAppContext();
  const [spiceValue, setSpiceValue] = useState(0);

  const getThemeStyles = () => {
    switch (activeTheme?.tier_level) {
      case 'PREMIUM':
      case 'ELITE':
      case 'GOLD':
        return {
          bg: '#0b0c10',
          text: '#ffffff',
          warningBox: 'rgba(229, 9, 20, 0.12)',
          warningBorder: '#e50914',
          sliderThumb: '#e50914',
        };
      case 'DIAMOND_ELITE':
      case 'PRESIDENTIAL':
        return {
          bg: '#000000',
          text: '#d4af37',
          warningBox: 'rgba(212, 175, 55, 0.12)',
          warningBorder: '#d4af37',
          sliderThumb: '#d4af37',
        };
      case 'BASIC':
      default:
        return {
          bg: '#ffffff',
          text: '#000000',
          warningBox: 'rgba(255, 107, 0, 0.08)',
          warningBorder: '#ff6b00',
          sliderThumb: '#ff6b00',
        };
    }
  };

  const theme = getThemeStyles();

  const getWarningMessage = (value) => {
    if (value >= 4) return 'CRITICAL WARNING: Extreme capsaicin concentration. High physiological impact.';
    if (value >= 2) return 'CAUTION: Highly concentrated spice profile. Gastrointestinal irritation possible.';
    return 'STANDARD: Mild spice application. Well tolerated by general preferences.';
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.text }]}>Capsaicin Regulation Station</Text>
        <Text style={[styles.valueText, { color: theme.text }]}>Level: {spiceValue.toFixed(1)} / 5.0</Text>
        
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={5}
          step={0.5}
          value={spiceValue}
          onValueChange={setSpiceValue}
          minimumTrackTintColor={theme.warningBorder}
          maximumTrackTintColor="#444"
          thumbTintColor={theme.sliderThumb}
        />

        <View style={[styles.warningContainer, { backgroundColor: theme.warningBox, borderColor: theme.warningBorder }]}>
          <Text style={[styles.warningTitle, { color: theme.text }]}>SYSTEM GRAPHICAL WARNING</Text>
          <Text style={[styles.warningText, { color: theme.text }]}>{getWarningMessage(spiceValue)}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  valueText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 32,
  },
  slider: {
    width: '100%',
    height: 40,
    marginBottom: 40,
  },
  warningContainer: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
  },
  warningTitle: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 6,
  },
  warningText: {
    fontSize: 14,
    lineHeight: 20,
  },
});
