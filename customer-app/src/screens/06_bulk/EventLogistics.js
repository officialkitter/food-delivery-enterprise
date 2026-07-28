import React, { useState, useContext } from 'react';
import propTypes from 'prop-types';
import { View, Text, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { AppContext } from '../AppContext';
import { getThemeStyles } from './Theme/BulkThemeFactory';

EventLogistics.propTypes = {
  navigation: propTypes.shape({
    navigate: propTypes.func.isRequired,
  }).isRequired,
};

export default function EventLogistics({ navigation }) {
  const { activeTheme } = useContext(AppContext);
  const styles = getThemeStyles(activeTheme?.tier_level);

  // Structural MongoDB Data Mapping Fields
  const [taxIdentifier, setTaxIdentifier] = useState('');
  const [expectedAttendance, setExpectedAttendance] = useState('');
  const [billingProfileId, setBillingProfileId] = useState('');

  const handleLogisticsValidation = () => {
    if (!taxIdentifier || !expectedAttendance || !billingProfileId) {
      return; // Absolute validation shield
    }
    // Object matches MongoDB document serialization criteria
    const corporatePayload = {
      tax_identifier: taxIdentifier,
      attendance_count: Number.parseInt(expectedAttendance, 10),
      billing_profile_id: billingProfileId,
    };
    
    navigation.navigate('TierSlider', { logistics: corporatePayload });
  };

  return (
    <View style={styles.safeViewport}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.primaryTitle}>Logistics Mapping</Text>
        <Text style={styles.secondaryHeading}>Enterprise Validation Layer</Text>

        <Text style={styles.formFieldLabel}>Corporate Tax Registration ID</Text>
        <TextInput
          style={styles.textInputElement}
          value={taxIdentifier}
          onChangeText={setTaxIdentifier}
          placeholder="SEC-TAX-99841"
          placeholderTextColor="#777777"
          autoCapitalize="characters"
        />

        <Text style={styles.formFieldLabel}>Target Headcount Parameters</Text>
        <TextInput
          style={styles.textInputElement}
          value={expectedAttendance}
          onChangeText={setExpectedAttendance}
          placeholder="Minimum value 1"
          placeholderTextColor="#777777"
          keyboardType="numeric"
        />

        <Text style={styles.formFieldLabel}>Centralized Billing Contract Profile ID</Text>
        <TextInput
          style={styles.textInputElement}
          value={billingProfileId}
          onChangeText={setBillingProfileId}
          placeholder="ACC-BILL-MASTER-01"
          placeholderTextColor="#777777"
          autoCapitalize="none"
        />

        <TouchableOpacity 
          style={styles.actionButtonContainer} 
          onPress={handleLogisticsValidation}
          activeOpacity={0.8}
        >
          <Text style={styles.actionButtonText}>Initialize Scale Matrices</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

EventLogistics.propTypes = {
  navigation: propTypes.shape({
    navigate: propTypes.func.isRequired,
  }).isRequired,
};
