import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAppStore } from './AppContext';
import { useRoute } from '@react-navigation/native';

export const VendorEvaluate = () => {
  const { activeTheme } = useAppStore();
  const route = useRoute();
  const { merchantName } = route.params || { merchantName: 'Default Merchant' };

  const [tasteScore, setTasteScore] = useState(4);
  const [cleanlinessScore, setCleanlinessScore] = useState(5);
  const [packagingScore, setPackagingScore] = useState(4);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: activeTheme.backgroundColor,
      paddingHorizontal: 16,
      paddingTop: 16,
    },
    merchantHeader: {
      fontSize: 22,
      fontWeight: '800',
      color: activeTheme.textColor,
      marginBottom: 4,
    },
    subHeader: {
      fontSize: 12,
      color: activeTheme.subTextColor,
      letterSpacing: 1,
      textTransform: 'uppercase',
      marginBottom: 24,
    },
    parameterGroup: {
      backgroundColor: activeTheme.surfaceColor,
      borderColor: activeTheme.borderColor,
      borderWidth: 1,
      borderRadius: 12,
      padding: 16,
      marginBottom: 16,
    },
    parameterLabel: {
      fontSize: 14,
      fontWeight: '700',
      color: activeTheme.textColor,
      marginBottom: 2,
    },
    parameterDescription: {
      fontSize: 11,
      color: activeTheme.subTextColor,
      marginBottom: 12,
    },
    matrixRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    matrixNode: {
      flex: 1,
      height: 36,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: activeTheme.borderColor,
      borderRadius: 6,
      marginHorizontal: 3,
    },
    activeNode: {
      backgroundColor: activeTheme.textColor,
      borderColor: activeTheme.textColor,
    },
    nodeText: {
      fontSize: 12,
      fontWeight: '600',
      color: activeTheme.textColor,
    },
    activeNodeText: {
      color: activeTheme.backgroundColor,
      fontWeight: '700',
    },
    submitButton: {
      backgroundColor: activeTheme.activeCapsule,
      borderColor: activeTheme.borderColor,
      borderWidth: StyleSheet.hairlineWidth,
      borderRadius: 10,
      paddingVertical: 14,
      alignItems: 'center',
      marginTop: 10,
      marginBottom: 30,
    },
    submitText: {
      fontSize: 13,
      fontWeight: '700',
      color: activeTheme.textColor,
      letterSpacing: 1,
    }
  });

  const renderMatrixSelector = (currentValue, setterFn) => {
    return (
      <View style={styles.matrixRow}>
        {[1, 2, 3, 4, 5].map((index) => {
          const isSelected = currentValue === index;
          return (
            <TouchableOpacity
              key={`matrix-option-${index}`}
              style={[styles.matrixNode, isSelected && styles.activeNode]}
              onPress={() => setterFn(index)}
            >
              <Text style={[styles.nodeText, isSelected && styles.activeNodeText]}>
                {index}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.merchantHeader}>{merchantName}</Text>
      <Text style={styles.subHeader}>Granular Merchant Performance Auditing Matrix</Text>

      <View style={styles.parameterGroup}>
        <Text style={styles.parameterLabel}>Taste Consistency Index</Text>
        <Text style={styles.parameterDescription}>Flavor preservation across discrete checkout events.</Text>
        {renderMatrixSelector(tasteScore, setTasteScore)}
      </View>

      <View style={styles.parameterGroup}>
        <Text style={styles.parameterLabel}>Kitchen Cleanliness Metrics</Text>
        <Text style={styles.parameterDescription}>Compliance verification via user physical pickup inspection data.</Text>
        {renderMatrixSelector(cleanlinessScore, setCleanlinessScore)}
      </View>

      <View style={styles.parameterGroup}>
        <Text style={styles.parameterLabel}>Packaging Configuration Integrity</Text>
        <Text style={styles.parameterDescription}>Thermal baseline preservation and structural spill protection performance.</Text>
        {renderMatrixSelector(packagingScore, setPackagingScore)}
      </View>

      <TouchableOpacity style={styles.submitButton} onPress={() => {}}>
        <Text style={styles.submitText}>COMMIT EVALUATION SCORECARD</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default VendorEvaluate;
