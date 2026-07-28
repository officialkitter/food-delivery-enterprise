import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { AppContext } from '../context/AppContext';
import { getThemeTokens } from '../../shared/theme/getThemeTokens';
import propTypes from 'prop-types';

AccountMain.propTypes = {
  navigation: propTypes.object.isRequired,
};

export default function AccountMain({ navigation }) {
  const { activeTheme } = useContext(AppContext);
  const theme = getThemeTokens(activeTheme?.tier_level || 'BASIC');

  const menuItems = [
    { title: 'Privacy & Security Matrix', screen: 'HubMatrix' },
    { title: 'Edit Profile Information', screen: 'ProfileEdit' },
    { title: 'Geographic Address Library', screen: 'SavedAddress' },
    { title: 'Notification Matrix Configurations', screen: 'NotifySetup' },
    { title: 'Language Selector', screen: 'LangSelect' },
    { title: 'System Transaction Ledger', screen: 'OrderLedger' },
    { title: 'Loyalty Tiers & Achievements', screen: 'LoyaltyTier' },
    { title: 'Referral Pipeline', screen: 'ReferralShare' },
    { title: 'Currency Management', screen: 'CurrencyPick' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBarToken} />
      <View style={[styles.header, { backgroundColor: theme.surface }]}>
        <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>Account Architecture</Text>
        <View style={[styles.tierCapsule, { backgroundColor: theme.accentGlow }]}>
          <Text style={[styles.tierText, { color: theme.indicatorCapsule }]}>{theme.tier}</Text>
        </View>
      </View>
      
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {menuItems.map((item, idx) => (
          <TouchableOpacity
            key={[idx]}
            style={[styles.menuItem, { backgroundColor: theme.surface, borderColor: theme.accentGlow }]}
            activeOpacity={0.8}
            onPress={() => navigation.navigate(item.screen)}
          >
            <Text style={[styles.menuText, { color: theme.textPrimary }]}>{item.title}</Text>
            <View style={[styles.indicator, { backgroundColor: theme.indicatorCapsule }]} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContainer: { padding: 16, paddingBottom: 100 },
  header: { paddingStack: 24, paddingHorizontal: 20, paddingBottom: 20, paddingTop: 60, borderBottomWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  headerTitle: { fontSize: 22, fontWeight: '700', letterSpacing: -0.5 },
  tierCapsule: { marginTop: 8, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12, alignSelf: 'flex-start' },
  tierText: { fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  menuItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 18, borderRadius: 14, marginBottom: 12, borderWidth: 1 },
  menuText: { fontSize: 15, fontWeight: '500' },
  indicator: { width: 6, height: 6, borderRadius: 3 }
});
