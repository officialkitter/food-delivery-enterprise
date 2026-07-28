import React, { useContext } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { AppContext } from '../AppContext';
import { getThemeStyles } from './Theme/BulkThemeFactory';
import propTypes from 'prop-types';
CateringMenu.propTypes = {
  route: propTypes.object.isRequired,
  navigation: propTypes.object.isRequired,
};

export default function CateringMenu({ route, navigation }) {
  const { activeTheme } = useContext(AppContext);
  const styles = getThemeStyles(activeTheme?.tier_level);
  
  const currentLayoutCode = route.params?.tierState || 'SINGLE';

  return (
    <View style={styles.safeViewport}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.primaryTitle}>Provisioning Grid</Text>
        <Text style={styles.secondaryHeading}>Active Context: {currentLayoutCode}</Text>

        {currentLayoutCode === 'SINGLE' && (
          <View style={styles.menuItemCardWrapper}>
            <Text style={styles.cardHeader}>Individual Unit Bento System</Text>
            <Text style={styles.cardParagraph}>
              Isolated protein profiles accompanied by standardized baseline starches. Optimized for standalone single-seat allocation constraints.
            </Text>
          </View>
        )}

        {currentLayoutCode === 'FAMILY' && (
          <View style={styles.menuItemCardWrapper}>
            <Text style={styles.cardHeader}>Centralized Family Sharing Platter Trio</Text>
            <Text style={styles.cardParagraph}>
              Dimensioned for groups up to 12. Heavy composite packaging matrix with scalable baseline sides included globally.
            </Text>
          </View>
        )}

        {currentLayoutCode === 'BULK' && (
          <View style={styles.menuItemCardWrapper}>
            <Text style={styles.cardHeader}>Industrial Buffet Grid Container - Tier Alpha</Text>
            <Text style={styles.cardParagraph}>
              Unlocks direct heating tray infrastructure deployment and real-time heavy thermal container allocations on-site.
            </Text>
          </View>
        )}

        <TouchableOpacity 
          style={styles.actionButtonContainer} 
          onPress={() => navigation.navigate('MultiBasket')}
          activeOpacity={0.8}
        >
          <Text style={styles.actionButtonText}>Proceed to Basket Evaluation</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
