import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { useAppStore } from './AppContext';

export const IntegratedForm = () => {
  const { activeTheme } = useAppStore();
  const [textReview, setTextReview] = useState('');
  const [flavorSweet, setFlavorSweet] = useState(3);
  const [flavorSavory, setFlavorSavory] = useState(4);
  const [flavorSpicy, setFlavorSpicy] = useState(1);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: activeTheme.backgroundColor,
      paddingHorizontal: 16,
      paddingTop: 16,
    },
    label: {
      fontSize: 12,
      fontWeight: '700',
      color: activeTheme.textColor,
      letterSpacing: 1,
      textTransform: 'uppercase',
      marginBottom: 6,
    },
    inputArea: {
      backgroundColor: activeTheme.surfaceColor,
      borderColor: activeTheme.borderColor,
      borderWidth: 1,
      borderRadius: 10,
      padding: 12,
      fontSize: 14,
      color: activeTheme.textColor,
      textAlignVertical: 'top',
      height: 100,
      marginBottom: 20,
    },
    charCounter: {
      textAlign: 'right',
      fontSize: 11,
      color: activeTheme.subTextColor,
      marginTop: -16,
      marginBottom: 20,
    },
    matrixBox: {
      backgroundColor: activeTheme.surfaceColor,
      borderColor: activeTheme.borderColor,
      borderWidth: 1,
      borderRadius: 12,
      padding: 16,
      marginBottom: 20,
    },
    sliderRow: {
      marginBottom: 14,
    },
    sliderLabelContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 4,
    },
    sliderLabel: {
      fontSize: 13,
      color: activeTheme.textColor,
      fontWeight: '600',
    },
    sliderValue: {
      fontSize: 13,
      fontWeight: '700',
      color: activeTheme.textColor,
    },
    barTrack: {
      height: 6,
      backgroundColor: activeTheme.borderColor,
      borderRadius: 3,
      flexDirection: 'row',
      position: 'relative',
    },
    barFill: {
      height: '100%',
      backgroundColor: activeTheme.textColor,
      borderRadius: 3,
    },
    nodeOptionRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 6,
    },
    nodeValuePoint: {
      fontSize: 10,
      color: activeTheme.subTextColor,
      width: 20,
      textAlign: 'center',
    },
    publishButton: {
      backgroundColor: activeTheme.textColor,
      borderRadius: 8,
      paddingVertical: 14,
      alignItems: 'center',
      marginBottom: 40,
    },
    publishButtonText: {
      fontSize: 13,
      fontWeight: '700',
      color: activeTheme.backgroundColor,
      letterSpacing: 1,
    }
  });

  const renderSlider = (label, val, setter) => {
    const percentage = (val / 5) * 100;
    return (
      <View style={styles.sliderRow}>
        <View style={styles.sliderLabelContainer}>
          <Text style={styles.sliderLabel}>{label}</Text>
          <Text style={styles.sliderValue}>{val} / 5</Text>
        </View>
        <View style={styles.barTrack}>
          <View style={[styles.barFill, { width: `${percentage}%` }]} />
        </View>
        <View style={styles.nodeOptionRow}>
          {[1, 2, 3, 4, 5].map((v) => (
            <TouchableOpacity key={v} onPress={() => setter(v)}>
              <Text style={[styles.nodeValuePoint, val === v && { fontWeight: '700', color: activeTheme.textColor }]}>
                {v}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.label}>Micro-Review Content (Max 150 Characters)</Text>
      <TextInput
        style={styles.inputArea}
        multiline
        maxLength={150}
        placeholder="Input raw evaluation data to be pushed into the live volatile community feed..."
        placeholderTextColor={activeTheme.subTextColor}
        value={textReview}
        onChangeText={setTextReview}
      />
      <Text style={styles.charCounter}>{textReview.length} / 150</Text>

      <Text style={styles.label}>Flavor Matrix Vectors (Supabase Synchronization)</Text>
      <View style={styles.matrixBox}>
        {renderSlider('Sweet Notes Calibration', flavorSweet, setFlavorSweet)}
        {renderSlider('Savory Umami Profiling', flavorSavory, setFlavorSavory)}
        {renderSlider('Spicy Capsaicin Density', flavorSpicy, setFlavorSpicy)}
      </View>

      <TouchableOpacity style={styles.publishButton} onPress={() => {}}>
        <Text style={styles.publishButtonText}>BROADCAST TO FUDCAMP FEED</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default IntegratedForm;
