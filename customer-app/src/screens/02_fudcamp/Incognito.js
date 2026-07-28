import React, { useState } from 'react';
import { StyleSheet, Text, View, Switch, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '../../context/AppContext';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Incognito() {
  const navigation = useNavigation();
  const { activeTheme } = useAppTheme();

  const [isIncognito, setIsIncognito] = useState(false);
  const [anonymizeLocation, setAnonymizeLocation] = useState(true);
  const [purgeChatReceipts, setPurgeChatReceipts] = useState(false);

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
          borderColor: 'rgba(212, 175, 55, 0.2)'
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
          borderColor: 'rgba(229, 9, 20, 0.2)'
        };
      case 'BASIC':
      default:
        return {
          backgroundColor: '#FFFFFF',
          cardBackground: '#F8F9FA',
          textColor: '#212529',
          secondaryText: '#6C757D',
          accentColor: '#FF6B00',
          borderColor: 'rgba(255, 107, 0, 0.15)'
        };
    }
  };

  const colors = getThemeStyles();

  const handleToggleIncognito = (value) => {
    setIsIncognito(value);
    if (value) {
      Alert.alert(
        'Identity Concealed',
        'Your public account handles will look anonymous across all live 24h FudCamp feeds.'
      );
    }
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.backgroundColor }]}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.headerContainer}>
          <Text style={[styles.headerTitle, { color: colors.textColor }]}>Privacy Configurations</Text>
          <Text style={[styles.headerSubtitle, { color: colors.secondaryText }]}>
            Toggle masking variables for active session identities inside the volatile system matrix.
          </Text>
        </View>

        <View style={[styles.statusBanner, { backgroundColor: colors.cardBackground, borderColor: colors.borderColor }]}>
          <View style={styles.statusTextContainer}>
            <Text style={[styles.statusTitle, { color: colors.textColor }]}>
              Current State: {isIncognito ? 'ANONYMOUS ROUTING' : 'PUBLIC PROFILING'}
            </Text>
            <Text style={[styles.statusDesc, { color: colors.secondaryText }]}>
              {isIncognito 
                ? 'Your metadata fields are substituted with randomized hex codes.' 
                : 'Your validated profile credentials are visible to active nodes.'}
            </Text>
          </View>
        </View>

        <View style={styles.settingsGroup}>
          <View style={[styles.settingRow, { borderBottomColor: colors.borderColor }]}>
            <View style={styles.settingTextContainer}>
              <Text style={[styles.settingTitle, { color: colors.textColor }]}>Global Incognito Mode</Text>
              <Text style={[styles.settingDesc, { color: colors.secondaryText }]}>
                Mask profile handle with anonymous systemic alias strings.
              </Text>
            </View>
            <Switch
              value={isIncognito}
              onValueChange={handleToggleIncognito}
              trackColor={{ false: '#767577', true: colors.accentColor }}
              thumbColor={isIncognito ? '#FFFFFF' : '#F4F3F4'}
            />
          </View>

          <View style={[styles.settingRow, { borderBottomColor: colors.borderColor }]}>
            <View style={styles.settingTextContainer}>
              <Text style={[styles.settingTitle, { color: colors.textColor }]}>Obfuscate Spatial Coordinates</Text>
              <Text style={[styles.settingDesc, { color: colors.secondaryText }]}>
                Fuzzen absolute geographical coordinates on the feed maps.
              </Text>
            </View>
            <Switch
              value={anonymizeLocation}
              onValueChange={setAnonymizeLocation}
              disabled={!isIncognito}
              trackColor={{ false: '#767577', true: colors.accentColor }}
              thumbColor={anonymizeLocation ? '#FFFFFF' : '#F4F3F4'}
            />
          </View>

          <View style={[styles.settingRow, { borderBottomColor: colors.borderColor, borderBottomWidth: 0 }]}>
            <View style={styles.settingTextContainer}>
              <Text style={[styles.settingTitle, { color: colors.textColor }]}>Enforce Volatile Purge Paths</Text>
              <Text style={[styles.settingDesc, { color: colors.secondaryText }]}>
                Instruct background tasks to drop non-anonymized analytical trails immediately.
              </Text>
            </View>
            <Switch
              value={purgeChatReceipts}
              onValueChange={setPurgeChatReceipts}
              trackColor={{ false: '#767577', true: colors.accentColor }}
              thumbColor={purgeChatReceipts ? '#FFFFFF' : '#F4F3F4'}
            />
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.saveButton, { backgroundColor: colors.accentColor }]}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <Text style={styles.saveButtonText}>Apply Configurations</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1
  },
  scrollContainer: {
    padding: 16
  },
  headerContainer: {
    marginBottom: 24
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
  statusBanner: {
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 24,
    flexDirection: 'row',
    alignItems: 'center'
  },
  statusTextContainer: {
    flex: 1
  },
  statusTitle: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 4
  },
  statusDesc: {
    fontSize: 12,
    lineHeight: 16
  },
  settingsGroup: {
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 32
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
    paddingHorizontal: 4,
    borderBottomWidth: StyleSheet.hairlineWidth
  },
  settingTextContainer: {
    flex: 1,
    paddingRight: 16
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4
  },
  settingDesc: {
    fontSize: 13,
    lineHeight: 18
  },
  saveButton: {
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
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.3
  }
});
