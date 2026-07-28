import React, { useState, useContext } from 'react';
import propTypes from 'prop-types';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput, ActivityIndicator, Alert } from 'react-native';
import { AppContext } from '../../context/AppContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const REPORT_REASONS = [
  { id: 'fake_review', label: 'Suspicious / Fake Merchant Review' },
  { id: 'inappropriate_media', label: 'Inappropriate or Offensive Media' },
  { id: 'scam_fraud', label: 'Scam, Fraud, or Deceptive Commercial Practices' },
  { id: 'harassment', label: 'Harassment or Targeted Abuse' },
  { id: 'incorrect_location', label: 'Misleading or Fraudulent Geographical Tags' }
];

export default function ReportContent({ route, navigation }) {
  const { themeState } = useContext(AppContext);
  const activeTheme = themeState?.activeTheme || { tier_level: 'BASIC' };

  const [selectedReason, setSelectedReason] = useState(null);
  const [additionalDetails, setAdditionalDetails] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getThemeStyles = () => {
    switch (activeTheme.tier_level) {
      case 'DIAMOND_ELITE':
      case 'PRESIDENTIAL':
        return {
          backgroundColor: '#000000',
          cardBackground: '#0B0C10',
          textColor: '#FFFFFF',
          secondaryText: '#A1A1A1',
          accentColor: '#D4AF37',
          borderColor: 'rgba(212, 175, 55, 0.2)',
          inputBackground: '#12131C'
        };
      case 'PREMIUM':
      case 'ELITE':
      case 'GOLD':
        return {
          backgroundColor: '#0B0C10',
          cardBackground: '#1F2833',
          textColor: '#C5C6C7',
          secondaryText: '#66FCF1',
          accentColor: '#E50914',
          borderColor: 'rgba(229, 9, 20, 0.2)',
          inputBackground: '#151A21'
        };
      case 'BASIC':
      default:
        return {
          backgroundColor: '#FFFFFF',
          cardBackground: '#F8F9FA',
          textColor: '#212529',
          secondaryText: '#6C757D',
          accentColor: '#FF6B00',
          borderColor: 'rgba(255, 107, 0, 0.15)',
          inputBackground: '#EEEEEE'
        };
    }
  };

  const colors = getThemeStyles();

  const handleSelectReason = (id) => {
    setSelectedReason(id);
  };

  const handleSubmitReport = async () => {
    if (!selectedReason) {
      Alert.alert('Selection Required', 'Please select a primary reason for reporting this content.');
      return;
    }

    setIsSubmitting(true);
    try {
      // API request simulation targeting Supabase / MongoDB backend infrastructure
      await new Promise((resolve) => setTimeout(resolve, 1200));
      
      Alert.alert(
        'Report Submitted',
        'Thank you. Your report has been flagged for immediate automated moderation review.',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } catch {
      Alert.alert('Submission Error', 'Failed to transmit moderation data. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.backgroundColor }]}>
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <View style={styles.headerContainer}>
          <Text style={[styles.headerTitle, { color: colors.textColor }]}>Moderation Portal</Text>
          <Text style={[styles.headerSubtitle, { color: colors.secondaryText }]}>
            Flag fraudulent reviews or suspicious activity to maintain FudCamp system integrity.
          </Text>
        </View>

        <View style={styles.sectionContainer}>
          <Text style={[styles.sectionLabel, { color: colors.textColor }]}>Select Violation Reason</Text>
          {REPORT_REASONS.map((reason) => {
            const isSelected = selectedReason === reason.id;
            return (
              <TouchableOpacity
                key={reason.id}
                activeOpacity={0.8}
                onPress={() => handleSelectReason(reason.id)}
                style={[
                  styles.reasonCard,
                  {
                    backgroundColor: colors.cardBackground,
                    borderColor: isSelected ? colors.accentColor : colors.borderColor,
                    borderWidth: isSelected ? 1.5 : 1
                  }
                ]}
              >
                <Text style={[styles.reasonText, { color: colors.textColor }]}>{reason.label}</Text>
                <View
                  style={[
                    styles.radioButton,
                    { borderColor: isSelected ? colors.accentColor : colors.secondaryText }
                  ]}
                >
                  {isSelected && <View style={[styles.radioInner, { backgroundColor: colors.accentColor }]} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.sectionContainer}>
          <Text style={[styles.sectionLabel, { color: colors.textColor }]}>Additional Documentation</Text>
          <TextInput
            style={[
              styles.textInput,
              {
                backgroundColor: colors.inputBackground,
                color: colors.textColor,
                borderColor: colors.borderColor
              }
            ]}
            placeholder="Provide relevant specific details regarding this violation asset..."
            placeholderTextColor={colors.secondaryText}
            multiline
            numberOfLines={4}
            maxLength={300}
            value={additionalDetails}
            onChangeText={setAdditionalDetails}
          />
        </View>

        <View style={styles.actionContainer}>
          <TouchableOpacity
            style={[styles.submitButton, { backgroundColor: colors.accentColor }]}
            onPress={handleSubmitReport}
            disabled={isSubmitting}
            activeOpacity={0.8}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <Text style={styles.submitButtonText}>Submit Moderation Ticket</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => navigation.goBack()}
            disabled={isSubmitting}
          >
            <Text style={[styles.cancelButtonText, { color: colors.secondaryText }]}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

ReportContent.propTypes = {
  route: propTypes.shape({
    params: propTypes.shape({
      targetPostId: propTypes.string,
      merchantId: propTypes.string,
    }),
  }),
  navigation: propTypes.shape({
    goBack: propTypes.func.isRequired,
  }).isRequired,
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1
  },
  scrollContainer: {
    padding: 16,
    paddingBottom: 40
  },
  headerContainer: {
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(128, 128, 128, 0.3)'
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.5,
    marginBottom: 6
  },
  headerSubtitle: {
    fontSize: 14,
    lineHeight: 20
  },
  sectionContainer: {
    marginBottom: 24
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12
  },
  reasonCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1
  },
  reasonText: {
    fontSize: 15,
    fontWeight: '500',
    flex: 1,
    paddingRight: 12
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center'
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5
  },
  textInput: {
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    height: 100,
    textAlignVertical: 'top',
    borderWidth: 1
  },
  actionContainer: {
    marginTop: 12
  },
  submitButton: {
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.3
  },
  cancelButton: {
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12
  },
  cancelButtonText: {
    fontSize: 15,
    fontWeight: '500'
  }
});
