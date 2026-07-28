// src/navigation/shell/ShellLayout.js [PART 1 OF 2]
// Core App Shell Layout Framework and Dynamic Tab Viewport Matrix

import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeStore } from '../../context/ThemeStore'; 
import { CustomIcon } from '../../components/CustomIcon';
import GuestRestrictionBanner from '../../components/GuestRestrictionBanner';
import propTypes from 'prop-types';

// Standalone Tab Content Dependencies
import FudCampFeed from '../../screens/02_fudcamp/FudCampFeed';
import OrderLedger from '../../screens/11_profile/OrderLedger';
import AccountMain from '../../screens/11_profile/AccountMain';

// Import the official child navigator stack to establish correct screen routing pathways
import MarketNavigator from '../folders/MarketNavigator';

export default function ShellLayout({ navigation }) {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('home');
  const { currentTheme } = useThemeStore();

  // 1. Core Viewport Processing Factory
  const renderMarketStackBranch = () => {
    // FIXED: Mounts full nested navigators to expose child destinations like Cart natively
    return <MarketNavigator />;
  };

  // 2. Global 7-Tab Viewport Matrix
  const renderActiveViewport = () => {
    switch (activeTab) {
      case 'home':      return renderMarketStackBranch(); 
      case 'fudcamp':   return <FudCampFeed navigation={navigation} />;
      case 'service':   return renderMarketStackBranch(); 
      case 'favorite':  return renderMarketStackBranch();
      case 'nearby':    return renderMarketStackBranch();
      case 'orders':    return <OrderLedger navigation={navigation} />;
      case 'account':   return <AccountMain navigation={navigation} />;
      default:          return renderMarketStackBranch();
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background, paddingTop: insets.top }]}>
      <StatusBar barStyle={currentTheme.statusBar} backgroundColor={currentTheme.background} />
      <GuestRestrictionBanner />

      <View style={styles.viewport}>
        {renderActiveViewport()}
      </View>

      <View style={[styles.horizonDockWrapper, { bottom: Math.max(insets.bottom, 12), backgroundColor: currentTheme.glassBackground, borderColor: currentTheme.border }]}>
        <View style={styles.tabCluster}>
          <TouchableOpacity style={[styles.dockCell, activeTab === 'home' && [styles.activeCapsule, { backgroundColor: currentTheme.activeCapsuleBg }]]} activeOpacity={0.7} onPress={() => setActiveTab('home')}>
            <CustomIcon name="home" size={20} color={activeTab === 'home' ? currentTheme.primary : currentTheme.muted} />
            {activeTab === 'home' && <View style={[styles.activeIndicatorLine, { backgroundColor: currentTheme.primary }]} />}
          </TouchableOpacity>

          <TouchableOpacity style={[styles.dockCell, activeTab === 'fudcamp' && [styles.activeCapsule, { backgroundColor: currentTheme.activeCapsuleBg }]]} activeOpacity={0.7} onPress={() => setActiveTab('fudcamp')}>
            <CustomIcon name="fudcamp" size={20} color={activeTab === 'fudcamp' ? currentTheme.primary : currentTheme.muted} />
            {activeTab === 'fudcamp' && <View style={[styles.activeIndicatorLine, { backgroundColor: currentTheme.primary }]} />}
          </TouchableOpacity>

          <TouchableOpacity style={[styles.dockCell, activeTab === 'service' && [styles.activeCapsule, { backgroundColor: currentTheme.activeCapsuleBg }]]} activeOpacity={0.7} onPress={() => setActiveTab('service')}>
            <CustomIcon name="service" size={20} color={activeTab === 'service' ? currentTheme.primary : currentTheme.muted} />
            {activeTab === 'service' && <View style={[styles.activeIndicatorLine, { backgroundColor: currentTheme.primary }]} />}
          </TouchableOpacity>
        </View>

        <View style={styles.centerHorizonAnchor}>
          <View style={[styles.outerCutoutRing, { backgroundColor: currentTheme.glassBackground, borderColor: currentTheme.border }]}>
            <TouchableOpacity style={[styles.centralActionSphere, { backgroundColor: currentTheme.primary, shadowColor: currentTheme.primary }]} activeOpacity={0.85} onPress={() => setActiveTab('orders')}>
              <CustomIcon name="delivery-scooter" size={22} color={currentTheme.background} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.tabCluster}>
          <TouchableOpacity style={[styles.dockCell, activeTab === 'favorite' && [styles.activeCapsule, { backgroundColor: currentTheme.activeCapsuleBg }]]} activeOpacity={0.7} onPress={() => setActiveTab('favorite')}>
            <CustomIcon name="heart" size={20} color={activeTab === 'favorite' ? currentTheme.primary : currentTheme.muted} />
            {activeTab === 'favorite' && <View style={[styles.activeIndicatorLine, { backgroundColor: currentTheme.primary }]} />}
          </TouchableOpacity>

          <TouchableOpacity style={[styles.dockCell, activeTab === 'nearby' && [styles.activeCapsule, { backgroundColor: currentTheme.activeCapsuleBg }]]} activeOpacity={0.7} onPress={() => setActiveTab('nearby')}>
            <CustomIcon name="map-pin" size={20} color={activeTab === 'nearby' ? currentTheme.primary : currentTheme.muted} />
            {activeTab === 'nearby' && <View style={[styles.activeIndicatorLine, { backgroundColor: currentTheme.primary }]} />}
          </TouchableOpacity>

          <TouchableOpacity style={[styles.dockCell, activeTab === 'account' && [styles.activeCapsule, { backgroundColor: currentTheme.activeCapsuleBg }]]} activeOpacity={0.7} onPress={() => setActiveTab('account')}>
            <CustomIcon name="user-profile" size={20} color={activeTab === 'account' ? currentTheme.primary : currentTheme.muted} />
            {activeTab === 'account' && <View style={[styles.activeIndicatorLine, { backgroundColor: currentTheme.primary }]} />}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

ShellLayout.propTypes = {
  navigation: propTypes.shape({
    navigate: propTypes.func.isRequired,
  }).isRequired,
};
// src/navigation/shell/ShellLayout.js [PART 2 OF 2]
const styles = StyleSheet.create({
  container: { flex: 1 },
  viewport: { flex: 1 },
  horizonDockWrapper: { position: 'absolute', left: 12, right: 12, height: 64, borderRadius: 32, borderWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 6, shadowColor: '#000000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.12, shadowRadius: 20, elevation: 10 },
  tabCluster: { flex: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', height: '100%' },
  dockCell: { alignItems: 'center', justifyContent: 'center', width: 44, height: 44, borderRadius: 22 },
  activeCapsule: { position: 'relative' },
  activeIndicatorLine: { position: 'absolute', bottom: -2, width: 12, height: 3, borderRadius: 1.5 },
  centerHorizonAnchor: { width: 68, height: 68, top: -14, justifyContent: 'center', alignItems: 'center', zIndex: 99 },
  outerCutoutRing: { width: 64, height: 64, borderRadius: 32, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  centralActionSphere: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center', elevation: 6, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5 }
});
