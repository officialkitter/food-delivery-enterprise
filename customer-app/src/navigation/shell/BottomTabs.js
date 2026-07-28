import React from 'react';
import { StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Core Application Screen Viewport Layer Mappings
import Home from '../../mvp/market/Home';
import FudCampFeed from '../../screens/02_fudcamp/FudCampFeed';
import Services from '../../screens/04_market/Services';
import Favorites from '../../screens/04_market/Favorites';
import NearbyMap from '../../screens/04_market/NearbyMap';
import OrderLedger from '../../mvp/profile/OrderLedger';
import AccountMain from '../../mvp/management/AccountMain';

const Tab = createBottomTabNavigator();

export default function BottomTabAppNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="home"
      screenOptions={{ headerShown: false, contentStyle: styles.tabContent }}
      tabBar={() => null}
    >
      {/* Core Integrated Tab Screen Registry */}
      <Tab.Screen name="home" component={Home} />
      <Tab.Screen name="fudcamp" component={FudCampFeed} />
      <Tab.Screen name="service" component={Services} />
      <Tab.Screen name="favorite" component={Favorites} />
      <Tab.Screen name="nearby" component={NearbyMap} />
      <Tab.Screen name="orders" component={OrderLedger} />
      <Tab.Screen name="account" component={AccountMain} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabContent: {
    paddingBottom: 96
  }
});
