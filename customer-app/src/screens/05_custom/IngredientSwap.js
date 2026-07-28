import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { useAppContext } from '../context/AppContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const AVAILABLE_SWAPS = [
  { id: 's1', original: 'Standard White Flour', replacement: 'Oat Flour Alternative', impact: 'Gluten-Free Matrix' },
  { id: 's2', original: 'Whole Milk', replacement: 'Almond Milk Extract', impact: 'Lactose-Free Profile' },
  { id: 's3', original: 'Refined Sugar', replacement: 'Stevia Concentrate', impact: 'Zero Calorie Baseline' },
];

export default function IngredientSwap() {
  const { activeTheme } = useAppContext();
  const [activeSwaps, setActiveSwaps] = useState([]);

  const toggleSwap = (swapId) => {
    if (activeSwaps.includes(swapId)) {
      setActiveSwaps(activeSwaps.filter(id => id !== swapId));
    } else {
      setActiveSwaps([...activeSwaps, swapId]);
    }
  };

  const getThemeStyles = () => {
    switch (activeTheme?.tier_level) {
      case 'PREMIUM':
      case 'ELITE':
      case 'GOLD':
        return {
          bg: '#0b0c10',
          card: '#1f2833',
          text: '#ffffff',
          subtext: '#888888',
          border: '#e50914',
          active: 'rgba(229, 9, 20, 0.12)',
        };
      case 'DIAMOND_ELITE':
      case 'PRESIDENTIAL':
        return {
          bg: '#000000',
          card: '#111111',
          text: '#d4af37',
          subtext: '#aa8c2c',
          border: '#d4af37',
          active: 'rgba(212, 175, 55, 0.12)',
        };
      case 'BASIC':
      default:
        return {
          bg: '#ffffff',
          card: '#f8f9fa',
          text: '#000000',
          subtext: '#666666',
          border: '#ff6b00',
          active: 'rgba(255, 107, 0, 0.08)',
        };
    }
  };

  const theme = getThemeStyles();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={[styles.headerText, { color: theme.text }]}>Direct Substitution Framework</Text>
        
        {AVAILABLE_SWAPS.map((swap) => {
          const isSelected = activeSwaps.includes(swap.id);
          return (
            <TouchableOpacity
              key={swap.id}
              activeOpacity={0.85}
              style={[
                styles.swapCard,
                { backgroundColor: theme.card },
                isSelected && { borderColor: theme.border, borderWidth: 1, backgroundColor: theme.active }
              ]}
              onPress={() => toggleSwap(swap.id)}
            >
              <View style={styles.row}>
                <View style={styles.column}>
                  <Text style={[styles.originalText, { color: theme.subtext }]}>{swap.original}</Text>
                  <Text style={[styles.replacementText, { color: theme.text }]}>→ {swap.replacement}</Text>
                </View>
                <View style={[styles.badge, { backgroundColor: theme.bg, borderColor: theme.border, borderWidth: 0.5 }]}>
                  <Text style={[styles.badgeText, { color: theme.text }]}>{swap.impact}</Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    padding: 20,
  },
  headerText: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 20,
    letterSpacing: 0.4,
  },
  swapCard: {
    padding: 18,
    borderRadius: 12,
    marginBottom: 14,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  column: {
    flex: 0.65,
  },
  originalText: {
    fontSize: 12,
    textDecorationLine: 'line-through',
    marginBottom: 4,
  },
  replacementText: {
    fontSize: 15,
    fontWeight: '600',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
