import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAppStore } from '../AppContext';
import { getThemeStyles } from './Theme/BulkThemeFactory';

export default function BulkWelcome() {
  const navigation = useNavigation();
  const app = useAppStore();
  const activeTheme = app.activeTheme || app.themeState || { tier_level: 'BASIC' };
  const styles = getThemeStyles(activeTheme?.tier_level || 'BASIC');

  return (
    <View style={styles.safeViewport}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.primaryTitle}>Bulk Operations</Text>
        <Text style={styles.secondaryHeading}>High Volume Institutional Provisioning</Text>
        
        <View style={styles.informationalCard}>
          <Text style={styles.cardHeader}>Temporal Cutoff Thresholds</Text>
          <Text style={styles.cardParagraph}>
            All high-volume configurations and corporate drop frameworks demand a structural 24-hour advance reservation milestone to guarantee supply network stability.
          </Text>
        </View>

        <View style={styles.informationalCard}>
          <Text style={styles.cardHeader}>Dynamic Tier Transformation</Text>
          <Text style={styles.cardParagraph}>
            Our integrated scaling infrastructure matches storefront schemas instantly based on aggregate participant parameters, unlocking localized wholesale discounting matrices dynamically.
          </Text>
        </View>

        <TouchableOpacity 
          style={styles.actionButtonContainer} 
          onPress={() => navigation.navigate('EventLogistics')}
          activeOpacity={0.8}
        >
          <Text style={styles.actionButtonText}>Proceed to Logistics Setup</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
