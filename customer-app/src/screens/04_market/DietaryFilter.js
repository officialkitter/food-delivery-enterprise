// src/screens/04_market/DietaryFilter.js [PART 1 OF 2]
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext';
import { useThemeStore } from '../../context/ThemeStore';
import { X } from 'lucide-react-native';
import propTypes from 'prop-types';

const dietaryTranslations = {
  en: {
    title: 'Dietary Constraint Engine',
    subtitle: 'Active Lifestyle Overlays',
    enforce: 'Enforce Selection',
    halal: 'Halal Certified',
    vegan: 'Strict Vegan',
    keto: 'Ketogenic Architecture',
    allergen: 'Allergen Warn-Exclusion'
  },
  sw: {
    title: 'Marekebisho ya Lishe',
    subtitle: 'Vigezo vya Maisha Unayoishi',
    enforce: 'Thibitisha Uchaguzi',
    halal: 'Iliyothibitishwa Halal',
    vegan: 'Chakula cha Mboga Tu',
    keto: 'Mfumo wa Ketogenic',
    allergen: 'Arifa ya Mzio wa Chakula'
  }
};

export default function DietaryFilter({ navigation }) {
  const insets = useSafeAreaInsets();
  const appCtx = useApp() || {};
  const language = appCtx.language || 'en';

  const themeStore = useThemeStore() || {};
  const currentTheme = themeStore.currentTheme || {
    surface: '#FFFFFF',
    border: '#E2E8F0',
    text: '#000000',
    muted: '#64748B',
    primary: '#D62246',
    background: '#FFFFFF'
  };

  const lang = language === 'sw' ? 'sw' : 'en';
  const t = dietaryTranslations[lang];

  const DIETARY_PROFILES = [
    { id: 'halal', label: t.halal, code: 'HL' },
    { id: 'vegan', label: t.vegan, code: 'VG' },
    { id: 'keto', label: t.keto, code: 'KT' },
    { id: 'allergen', label: t.allergen, code: 'AL' }
  ];

  const [selectedProfiles, setSelectedProfiles] = useState([]);

  const toggleProfile = (id) => {
    setSelectedProfiles(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };
// src/screens/04_market/DietaryFilter.js [PART 2 OF 2]
  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <View style={[styles.topContextBar, { paddingTop: Math.max(insets.top, 12), backgroundColor: currentTheme.surface, borderBottomColor: currentTheme.border }]}>
        <View style={styles.headerTopLine}>
          <Text style={[styles.locationString, { color: currentTheme.text }]}>{t.title}</Text>
          <TouchableOpacity style={styles.closeTouchHitbox} onPress={() => navigation.goBack()}>
            <X size={18} color={currentTheme.text} strokeWidth={2.5} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.mainScrollPadding} showsVerticalScrollIndicator={false}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitleText, { color: currentTheme.muted }]}>{t.subtitle}</Text>
        </View>

        {DIETARY_PROFILES.map((profile) => {
          const isSelected = selectedProfiles.includes(profile.id);
          return (
            <TouchableOpacity
              key={profile.id}
              onPress={() => toggleProfile(profile.id)}
              style={[styles.dietaryRowCard, { 
                borderColor: isSelected ? currentTheme.primary : currentTheme.border, 
                backgroundColor: isSelected ? 'rgba(214, 34, 70, 0.06)' : currentTheme.surface 
              }]}
              activeOpacity={0.8}
            >
              <View style={[styles.profileBadgeLayout, { backgroundColor: currentTheme.primary }]}>
                <Text style={styles.profileCodeText}>{profile.code}</Text>
              </View>
              
              <Text style={[styles.profileLabel, { color: currentTheme.text, fontWeight: isSelected ? '700' : '500' }]}>
                {profile.label}
              </Text>
              
              <View style={[styles.checkCircle, { borderColor: isSelected ? currentTheme.primary : currentTheme.border }]}>
                {isSelected && <View style={[styles.innerCheckedDot, { backgroundColor: currentTheme.primary }]} />}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={[styles.stickyFooter, { paddingBottom: Math.max(insets.bottom, 16), backgroundColor: currentTheme.surface, borderTopColor: currentTheme.border }]}>
        <TouchableOpacity 
          style={[styles.applyButton, { backgroundColor: currentTheme.primary }]} 
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.applyButtonText}>{t.enforce} ({selectedProfiles.length})</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

DietaryFilter.propTypes = {
  navigation: propTypes.shape({
    goBack: propTypes.func.isRequired
  }).isRequired,
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  topContextBar: { paddingHorizontal: 16, borderBottomWidth: 1, paddingBottom: 14 },
  headerTopLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  locationString: { fontSize: 15, fontWeight: '700', letterSpacing: -0.3 },
  closeTouchHitbox: { padding: 4 },
  mainScrollPadding: { paddingBottom: 120, paddingHorizontal: 16 },
  sectionHeader: { marginTop: 20, marginBottom: 12 },
  sectionTitleText: { fontSize: 10, fontWeight: '700', letterSpacing: 0.6, textTransform: 'uppercase' },
  dietaryRowCard: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 8, borderWidth: 1, marginBottom: 10 },
  profileBadgeLayout: { width: 32, height: 32, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  profileCodeText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  profileLabel: { flex: 1, marginLeft: 14, fontSize: 13 },
  checkCircle: { width: 18, height: 18, borderRadius: 9, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  innerCheckedDot: { width: 8, height: 8, borderRadius: 4 },
  stickyFooter: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, borderTopWidth: 1 },
  applyButton: { height: 44, borderRadius: 6, alignItems: 'center', justifyContent: 'center', width: '100%' },
  applyButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' }
});
