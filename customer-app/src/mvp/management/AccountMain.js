import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import PropTypes from 'prop-types';
import { useThemeStore } from '../../context/ThemeStore';
import MVPGuardWrapper from '../../shared/navigation/MVPGuardWrapper';

function AccountMainContent({ navigation, guard, theme }) {
  const menuItems = [
    {
      id: 'profile-edit',
      title: 'Edit Profile Information',
      screen: 'ProfileEdit',
      isMvp: true,
    },
    {
      id: 'saved-address',
      title: 'Saved Addresses',
      screen: 'SavedAddress',
      isMvp: true,
    },
    {
      id: 'order-history',
      title: 'Order History',
      screen: 'OrderLedger',
      isMvp: true,
    },
    {
      id: 'language',
      title: 'Language Selector',
      screen: 'LangSelect',
      isMvp: true,
    },
    {
      id: 'help',
      title: 'Help and Support',
      screen: 'HelpCenter',
      isMvp: true,
      targetStack: 'SupportStack',
      stackParams: { screen: 'HelpCenter' },
    },
  ];

  const handleMenuPress = (item) => {
    if (item.targetStack) {
      guard.guardedNavigate(item.targetStack, item.stackParams || {});
      return;
    }
    if (item.screen === 'SavedAddress') {
      guard.guardedNavigate('ProfileStack', { screen: 'SavedAddress' });
      return;
    }
    guard.guardedNavigate(item.screen);
  };

  // Refactoring example requested: lock a future feature and open premium Coming Soon flow.
  const handleLoyaltyRewardsPress = () => {
    guard.guardedFeaturePress({
      featureKey: 'LOYALTY_PROGRAM',
      featureName: 'Loyalty Rewards',
      description:
        'Points accrual, tier rewards, and redemption wallets are in final enterprise design.',
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}> 
      <StatusBar barStyle={theme.statusBar || 'dark-content'} backgroundColor={theme.background} />

      <View style={[styles.header, { borderBottomColor: theme.border }]}> 
        <Text style={[styles.headerEyebrow, { color: theme.muted }]}>MVP ACCOUNT</Text>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Profile & Settings</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.menuItem, { backgroundColor: theme.surface, borderColor: theme.border }]}
            activeOpacity={0.85}
            onPress={() => handleMenuPress(item)}
          >
            <Text style={[styles.menuText, { color: theme.text }]}>{item.title}</Text>
            <Text style={[styles.menuPill, { color: theme.primary }]}>MVP</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[styles.menuItem, styles.lockedItem, { backgroundColor: theme.surface, borderColor: theme.border }]}
          activeOpacity={0.85}
          onPress={handleLoyaltyRewardsPress}
        >
          <View>
            <Text style={[styles.menuText, { color: theme.text }]}>Loyalty Rewards</Text>
            <Text style={[styles.lockedSubtitle, { color: theme.muted }]}>Post-MVP enterprise module</Text>
          </View>
          <Text style={[styles.lockedPill, { color: theme.primary }]}>Coming Soon</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

AccountMainContent.propTypes = {
  navigation: PropTypes.shape({
    navigate: PropTypes.func.isRequired,
  }).isRequired,
  guard: PropTypes.shape({
    guardedNavigate: PropTypes.func.isRequired,
    guardedFeaturePress: PropTypes.func.isRequired,
  }).isRequired,
  theme: PropTypes.shape({
    background: PropTypes.string.isRequired,
    surface: PropTypes.string.isRequired,
    border: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    muted: PropTypes.string.isRequired,
    primary: PropTypes.string.isRequired,
    statusBar: PropTypes.string,
  }).isRequired,
};

export default function AccountMain({ navigation }) {
  const themeStore = useThemeStore() || {};
  const currentTheme = themeStore.currentTheme || {
    surface: '#FFFFFF',
    border: '#E2E8F0',
    text: '#111827',
    muted: '#6B7280',
    primary: '#D62246',
    background: '#FFFFFF',
    statusBar: 'dark-content',
  };

  return (
    <MVPGuardWrapper navigation={navigation} sourceScreen="AccountMain">
      {(guard) => (
        <AccountMainContent navigation={navigation} guard={guard} theme={currentTheme} />
      )}
    </MVPGuardWrapper>
  );
}

AccountMain.propTypes = {
  navigation: PropTypes.shape({
    navigate: PropTypes.func.isRequired,
  }).isRequired,
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  headerEyebrow: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 5,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
  },
  scrollContainer: {
    padding: 16,
    paddingBottom: 90,
  },
  menuItem: {
    borderWidth: 1,
    borderRadius: 14,
    minHeight: 56,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuText: {
    fontSize: 15,
    fontWeight: '700',
  },
  menuPill: {
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  lockedItem: {
    borderStyle: 'dashed',
  },
  lockedSubtitle: {
    fontSize: 12,
    marginTop: 4,
  },
  lockedPill: {
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
});
