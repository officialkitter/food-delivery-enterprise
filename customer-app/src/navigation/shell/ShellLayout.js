import React, { useEffect, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, StatusBar, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeStore } from '../../context/ThemeStore'; 
import { CustomIcon } from '../../components/CustomIcon';
import GuestRestrictionBanner from '../../components/GuestRestrictionBanner';

// FIXED: Remove RootNavigator imports completely from this file to break the require cycle!
import { navigateGlobal, navigationRef } from '../navigationRef';

// Import the background stack renderer down here
import RootNavigator from '../RootNavigator';

const { width, height } = Dimensions.get('window');
const MAIN_TAB_ROUTE_NAMES = ['home', 'fudcamp', 'service', 'favorite', 'nearby', 'orders', 'account'];

export default function ShellLayout() {
  const insets = useSafeAreaInsets();
  
  const themeStore = useThemeStore() || {};
  const currentTheme = themeStore.currentTheme || {
    glassBackground: '#FFFFFF',
    border: '#E2E8F0',
    primary: '#D62246',
    muted: '#64748B',
    background: '#FFFFFF',
    statusBar: 'dark-content'
  };

  const [activeTab, setActiveTab] = useState('home');
  const [showShellDock, setShowShellDock] = useState(false);

  useEffect(() => {
    const syncShellState = () => {
      if (!navigationRef.isReady()) {
        setShowShellDock(false);
        return;
      }

      const route = navigationRef.getCurrentRoute();
      const routeName = route?.params?.screen || route?.name;
      const isMainTabRoute = MAIN_TAB_ROUTE_NAMES.includes(routeName);

      setShowShellDock(isMainTabRoute);

      if (isMainTabRoute && routeName) {
        setActiveTab(routeName);
      }
    };

    syncShellState();
    return navigationRef.addListener?.('state', syncShellState);
  }, []);

  // FIXED: Execute inner tab transitions using your absolute navigation reference channel
  const handleTabPress = (targetRoute) => {
    setActiveTab(targetRoute);
    
    // Nested screens inside your bottom tab layout map directly to these string identifiers
    navigateGlobal('mainShellApp', {
      screen: targetRoute
    });
  };
  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <StatusBar barStyle={currentTheme.statusBar} backgroundColor={currentTheme.background} />
      
      <GuestRestrictionBanner />

      {/* Main Core Viewport Content Window Area */}
      <View style={[styles.mainViewportWorkspace, showShellDock && { paddingBottom: 96 + Math.max(insets.bottom, 12) }]}> 
        <RootNavigator />
      </View>

      {/* Premium Floating Horizon Menu Bar Dock Layout */}
      {showShellDock && (
        <View style={[styles.horizonDockWrapper, { bottom: Math.max(insets.bottom, 12), backgroundColor: currentTheme.glassBackground, borderColor: currentTheme.border }]}>
          
          {/* Left Control Cluster Matrix */}
          <View style={styles.tabCluster}>
          <TouchableOpacity style={styles.dockCell} activeOpacity={0.7} onPress={() => handleTabPress('home')}>
            <CustomIcon name="home" size={20} color={activeTab === 'home' ? currentTheme.primary : currentTheme.muted} />
            {activeTab === 'home' && <View style={[styles.activeIndicatorLine, { backgroundColor: currentTheme.primary }]} />}
          </TouchableOpacity>

          <TouchableOpacity style={styles.dockCell} activeOpacity={0.7} onPress={() => handleTabPress('fudcamp')}>
            <CustomIcon name="fudcamp" size={20} color={activeTab === 'fudcamp' ? currentTheme.primary : currentTheme.muted} />
            {activeTab === 'fudcamp' && <View style={[styles.activeIndicatorLine, { backgroundColor: currentTheme.primary }]} />}
          </TouchableOpacity>

          <TouchableOpacity style={styles.dockCell} activeOpacity={0.7} onPress={() => handleTabPress('service')}>
            <CustomIcon name="service" size={20} color={activeTab === 'service' ? currentTheme.primary : currentTheme.muted} />
            {activeTab === 'service' && <View style={[styles.activeIndicatorLine, { backgroundColor: currentTheme.primary }]} />}
          </TouchableOpacity>
        </View>

        {/* Central Intersecting Action Sphere Anchor */}
        <View style={styles.centerHorizonAnchor}>
          <View style={[styles.outerCutoutRing, { backgroundColor: currentTheme.glassBackground, borderColor: currentTheme.border }]}>
            <TouchableOpacity style={[styles.centralActionSphere, { backgroundColor: currentTheme.primary }]} activeOpacity={0.85} onPress={() => handleTabPress('orders')}>
              <CustomIcon name="delivery-scooter" size={22} color={currentTheme.background} />
            </TouchableOpacity>
          </View>
        </View>

          {/* Right Control Cluster Matrix */}
          <View style={styles.tabCluster}>
            <TouchableOpacity style={styles.dockCell} activeOpacity={0.7} onPress={() => handleTabPress('favorite')}>
              <CustomIcon name="heart" size={20} color={activeTab === 'favorite' ? currentTheme.primary : currentTheme.muted} />
              {activeTab === 'favorite' && <View style={[styles.activeIndicatorLine, { backgroundColor: currentTheme.primary }]} />}
            </TouchableOpacity>

            <TouchableOpacity style={styles.dockCell} activeOpacity={0.7} onPress={() => handleTabPress('nearby')}>
              <CustomIcon name="map-pin" size={20} color={activeTab === 'nearby' ? currentTheme.primary : currentTheme.muted} />
              {activeTab === 'nearby' && <View style={[styles.activeIndicatorLine, { backgroundColor: currentTheme.primary }]} />}
            </TouchableOpacity>

            <TouchableOpacity style={styles.dockCell} activeOpacity={0.7} onPress={() => handleTabPress('account')}>
              <CustomIcon name="user-profile" size={20} color={activeTab === 'account' ? currentTheme.primary : currentTheme.muted} />
              {activeTab === 'account' && <View style={[styles.activeIndicatorLine, { backgroundColor: currentTheme.primary }]} />}
            </TouchableOpacity>
          </View>

        </View>
      )}
    </View>
  );
}
ShellLayout.propTypes = {};
const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  mainViewportWorkspace: {
    flex: 1,
    width: '100%',
    height: '100%'
  },
  horizonDockWrapper: { 
    position: 'absolute', 
    left: 12, 
    right: 12, 
    height: 64, 
    borderRadius: 32, 
    borderWidth: 1, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingHorizontal: 6, 
    shadowColor: '#000000', 
    shadowOffset: { width: 0, height: 10 }, 
    shadowOpacity: 0.12, 
    shadowRadius: 20, 
    elevation: 10, 
    zIndex: 100 
  },
  tabCluster: { 
    flex: 4, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-around', 
    height: '100%' 
  },
  dockCell: { 
    alignItems: 'center', 
    justifyContent: 'center', 
    width: 44, 
    height: 44, 
    borderRadius: 22 
  },
  activeIndicatorLine: { 
    position: 'absolute', 
    bottom: -2, 
    width: 12, 
    height: 3, 
    borderRadius: 1.5 
  },
  centerHorizonAnchor: { 
    width: 68, 
    height: 68, 
    top: -14, 
    justifyContent: 'center', 
    alignItems: 'center', 
    zIndex: 99 
  },
  outerCutoutRing: { 
    width: 64, 
    height: 64, 
    borderRadius: 32, 
    borderWidth: 1, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  centralActionSphere: { 
    width: 52, 
    height: 52, 
    borderRadius: 26, 
    alignItems: 'center', 
    justifyContent: 'center', 
    elevation: 6, 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.3, 
    shadowRadius: 5 
  }
});
