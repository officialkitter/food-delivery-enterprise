import React, { useState, useContext } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import Slider from '@react-native-community/slider';
import { AppContext } from '../AppContext';
import { getThemeStyles } from './Theme/BulkThemeFactory';
import propTypes from 'prop-types';
TierSlider.propTypes = {
  route: propTypes.object.isRequired,
  navigation: propTypes.object.isRequired,
};

export default function TierSlider({ route, navigation }) {
  const { activeTheme } = useContext(AppContext);
  const styles = getThemeStyles(activeTheme?.tier_level);
  
  // Accept initial entry parameter array if mapped via logistics intake screen
  const initialCount = route.params?.logistics?.attendance_count || 1;
  const [headcount, setHeadcount] = useState(initialCount > 30 ? 30 : initialCount);

  // Absolute pricing algorithms and structural UI engine translation bounds
  const resolveLayoutState = (count) => {
    if (count >= 1 && count <= 4) {
      return {
        layoutCode: 'SINGLE',
        title: 'Single Menu Layout',
        pricingModel: 'Standard Retail Calculation Metrics',
      };
    }
    if (count >= 5 && count <= 12) {
      return {
        layoutCode: 'FAMILY',
        title: 'Family Package Layout',
        pricingModel: 'Group Bundled Percentage Reductions',
      };
    }
    return {
      layoutCode: 'BULK',
      title: 'Social / Community Catering Bulk Layout',
      pricingModel: 'Direct Wholesale Volume Discount Matrix Tier Locked',
    };
  };

  const activeLayout = resolveLayoutState(headcount);

  return (
    <View style={styles.safeViewport}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.primaryTitle}>Scale Optimization</Text>
        <Text style={styles.secondaryHeading}>Real-Time Tier Allocation</Text>

        <View style={styles.glowHighlightCard}>
          <Text style={styles.cardHeader}>Headcount Metric: {headcount}</Text>
          <Text style={[styles.cardParagraph, { fontWeight: 'bold' }]}>
            Current Mapping: {activeLayout.title}
          </Text>
          <Text style={styles.metaLabel}>{activeLayout.pricingModel}</Text>

          <Slider
            style={styles.sliderTrackElement}
            minimumValue={1}
            maximumValue={30}
            step={1}
            value={headcount}
            onValueChange={(val) => setHeadcount(val)}
            minimumTrackTintColor={activeTheme?.tier_level === 'BASIC' ? '#FF6B00' : activeTheme?.tier_level === 'PRESIDENTIAL' ? '#D4AF37' : '#E50914'}
            maximumTrackTintColor="#555555"
            thumbTintColor={activeTheme?.tier_level === 'BASIC' ? '#FF6B00' : activeTheme?.tier_level === 'PRESIDENTIAL' ? '#D4AF37' : '#E50914'}
          />
        </View>

        <TouchableOpacity 
          style={styles.actionButtonContainer} 
          onPress={() => navigation.navigate('CateringMenu', { tierState: activeLayout.layoutCode })}
          activeOpacity={0.8}
        >
          <Text style={styles.actionButtonText}>Construct Menu Configuration</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
