// src/screens/04_market/FilterDrawer.js [PART 1 OF 2]
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useApp } from '../../context/AppContext';
import { useThemeStore } from '../../context/ThemeStore';
import { X } from 'lucide-react-native';
import propTypes from 'prop-types';

const drawerTranslations = {
  en: {
    heading: 'Discovery Configuration',
    priceLabel: 'TARGET PRICE MATRIX BRACKET',
    sortLabel: 'SORT ALGORITHM PRIORITY',
    applyBtn: 'Apply Constraints',
    speed: 'Velocity Optimal',
    rating: 'Maximum Reputation',
    cost: 'Base Asset Ascending'
  },
  sw: {
    heading: 'Marekebisho ya Utafutaji',
    priceLabel: 'KIWANGO CHA BEI KILICHOLENGWA',
    sortLabel: 'ALGORITHMI YA UPANGAJI',
    applyBtn: 'Tekeleza Vigezo',
    speed: 'Haraka Zaidi',
    rating: 'Sifa ya Juu Kabisa',
    cost: 'Bei ya Chini Kwanza'
  }
};

export default function FilterDrawer({ navigation }) {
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
  const t = drawerTranslations[lang];

  const [priceTier, setPriceTier] = useState('$$');
  const [sortingOption, setSortingOption] = useState('speed');

  const priceOptions = ['$', '$$', '$$$', '$$$$'];
  const sortOptions = [
    { key: 'speed', label: t.speed },
    { key: 'rating', label: t.rating },
    { key: 'cost', label: t.cost }
  ];
// src/screens/04_market/FilterDrawer.js [PART 2 OF 2]
  return (
    <View style={styles.modalOverlayWrapper}>
      <TouchableOpacity style={styles.dismissBackdropMask} activeOpacity={1} onPress={() => navigation.goBack()} />
      
      <View style={[styles.utilityPanelSheet, { backgroundColor: currentTheme.background }]}>
        <View style={[styles.drawerTopHeader, { borderBottomColor: currentTheme.border }]}>
          <Text style={[styles.drawerTitle, { color: currentTheme.text }]}>{t.heading}</Text>
          <TouchableOpacity style={styles.closeTouchHitbox} onPress={() => navigation.goBack()}>
            <X size={18} color={currentTheme.text} strokeWidth={2.5} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.drawerScrollPadding} showsVerticalScrollIndicator={false}>
          <Text style={[styles.groupLabel, { color: currentTheme.muted }]}>{t.priceLabel}</Text>
          <View style={styles.selectorOptionRow}>
            {priceOptions.map((opt) => {
              const isSelected = priceTier === opt;
              return (
                <TouchableOpacity
                  key={opt}
                  onPress={() => setPriceTier(opt)}
                  style={[styles.quadrantSelectionButton, {
                    backgroundColor: isSelected ? 'rgba(214, 34, 70, 0.08)' : currentTheme.surface,
                    borderColor: isSelected ? currentTheme.primary : currentTheme.border
                  }]}
                >
                  <Text style={[styles.selectionLabel, { color: isSelected ? currentTheme.primary : currentTheme.text }]}>
                    {opt}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={[styles.groupLabel, { color: currentTheme.muted, marginTop: 24 }]}>{t.sortLabel}</Text>
          {sortOptions.map((opt) => {
            const isSelected = sortingOption === opt.key;
            return (
              <TouchableOpacity
                key={opt.key}
                onPress={() => setSortingOption(opt.key)}
                style={[styles.sortingListRow, { borderBottomColor: currentTheme.border }]}
              >
                <Text style={[styles.sortingRowText, { color: currentTheme.text, fontWeight: isSelected ? '700' : '500' }]}>
                  {opt.label}
                </Text>
                <View style={[styles.radioOuterCircle, { borderColor: isSelected ? currentTheme.primary : currentTheme.border }]}>
                  {isSelected && <View style={[styles.radioInnerDot, { backgroundColor: currentTheme.primary }]} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={[styles.drawerActionFooter, { backgroundColor: currentTheme.surface, borderTopColor: currentTheme.border }]}>
          <TouchableOpacity 
            style={[styles.commitFilterButton, { backgroundColor: currentTheme.primary }]}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.commitButtonText}>{t.applyBtn}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

FilterDrawer.propTypes = {
  navigation: propTypes.shape({
    goBack: propTypes.func.isRequired
  }).isRequired,
};

const styles = StyleSheet.create({
  modalOverlayWrapper: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' },
  dismissBackdropMask: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  utilityPanelSheet: { borderTopLeftRadius: 16, borderTopRightRadius: 16, maxHeight: '75%' },
  drawerTopHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1 },
  drawerTitle: { fontSize: 15, fontWeight: '700', letterSpacing: -0.3 },
  closeTouchHitbox: { padding: 4 },
  drawerScrollPadding: { padding: 16, paddingBottom: 32 },
  groupLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 0.6 },
  selectorOptionRow: { flexDirection: 'row', marginTop: 10, marginHorizontal: -4 },
  quadrantSelectionButton: { flex: 1, height: 40, borderWidth: 1, borderRadius: 6, marginHorizontal: 4, alignItems: 'center', justifyContent: 'center' },
  selectionLabel: { fontSize: 13, fontWeight: '600' },
  sortingListRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1 },
  sortingRowText: { fontSize: 13, fontWeight: '400' },
  radioOuterCircle: { width: 18, height: 18, borderRadius: 9, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  radioInnerDot: { width: 8, height: 8, borderRadius: 4 },
  drawerActionFooter: { padding: 16, borderTopWidth: 1 },
  commitFilterButton: { height: 44, borderRadius: 6, alignItems: 'center', justifyContent: 'center', width: '100%' },
  commitButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' }
});
