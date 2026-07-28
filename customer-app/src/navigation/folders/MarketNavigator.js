// src/navigation/folders/MarketNavigator.js
import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { AppContext } from '../../context/AppContext';

// Multi-Vendor Storefront Screen Targets
import Home from '../../mvp/market/Home';
import Discovery from '../../mvp/market/Discovery';
import StoreCatalog from '../../mvp/market/StoreCatalog';
import ProductDetail from '../../mvp/market/ProductDetail';
import NearbyStores from '../../screens/04_market/NearbyStores';
import NearbyMap from '../../screens/04_market/NearbyMap';
import FilterDrawer from '../../mvp/market/FilterDrawer';
import DietaryFilter from '../../screens/04_market/DietaryFilter';
import AsymmetricGrid from '../../screens/04_market/AsymmetricGrid';
import StoreStatus from '../../screens/04_market/StoreStatus';
import SmallStrip from '../../screens/04_market/SmallStrip';
import Favorites from '../../screens/04_market/Favorites';
import Cart from '../../mvp/market/Cart'
import Services from '../../screens/04_market/Services';

// Standalone verification placeholder block to capture customization modifier routing
function LocalMockItemCustomizeScreen() {
  return (
    <View style={styles.mockOverlayContainer}>
      <Text style={styles.mockTitle}>Granular Customization Screen Active</Text>
      <Text style={styles.mockMeta}>Isolated Testing Stack Sandbox Endpoint [05_custom/ItemCustomize]</Text>
    </View>
  );
}

const Stack = createStackNavigator();

export default function MarketNavigator() {
  const { activeTheme } = useContext(AppContext);
  const isDark = activeTheme.tier_level !== 'BASIC';

  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: { 
          backgroundColor: activeTheme.bg, 
          shadowColor: 'transparent',
          elevation: 0,
          borderBottomWidth: 1,
          borderBottomColor: isDark ? 'rgba(255,255,255,0.08)' : '#E4E5E7'
        },
        headerTintColor: activeTheme.text,
        cardStyle: { backgroundColor: activeTheme.bg },
        headerTitleStyle: { 
          fontSize: 12, 
          fontWeight: '700', 
          textTransform: 'uppercase', 
          letterSpacing: 0.5 
        },
        headerBackTitleVisible: false,
      }}
    >
      <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
      <Stack.Screen name="Discovery" component={Discovery} options={{ title: 'Search Matrix' }} />
      <Stack.Screen name="StoreCatalog" component={StoreCatalog} options={{ title: 'Merchant Menu' }} />
      <Stack.Screen name="ProductDetail" component={ProductDetail} options={{ title: 'Product Layout' }} />
      <Stack.Screen name="NearbyStores" component={NearbyStores} options={{ title: 'Kitchen Radar' }} />
      <Stack.Screen name="NearbyMap" component={NearbyMap} options={{ headerShown: false }} />
      <Stack.Screen name="FilterDrawer" component={FilterDrawer} options={{ presentation: 'transparentModal', headerShown: false }} />
      <Stack.Screen name="DietaryFilter" component={DietaryFilter} options={{ presentation: 'modal', title: 'Dietary Matrix' }} />
      <Stack.Screen name="AsymmetricGrid" component={AsymmetricGrid} options={{ title: 'Curated Gallery' }} />
      <Stack.Screen name="StoreStatus" component={StoreStatus} options={{ title: 'Merchant Notice' }} />
      <Stack.Screen name="SmallStrip" component={SmallStrip} options={{ title: 'Micro Compositions' }} />
      <Stack.Screen name="Favorites" component={Favorites} options={{ title: 'Favorites' }} />
      <Stack.Screen name="Cart" component={Cart} options={{ title: 'Your Cart' }} />
      <Stack.Screen name="Services" component={Services} options={{ title: 'Services' }} />
      <Stack.Screen name="ItemCustomize" component={LocalMockItemCustomizeScreen} options={{ title: 'Configure Dish Options' }} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  mockOverlayContainer: { flex: 1, backgroundColor: '#0B0C10', justifyContent: 'center', alignItems: 'center', padding: 24 },
  mockTitle: { color: '#FF6B00', fontSize: 15, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5, textAlign: 'center' },
  mockMeta: { color: 'rgba(255,255,255,0.4)', fontSize: 12, marginTop: 8, textAlign: 'center', fontFamily: 'monospace' }
});
