import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  addMenuItem,
  getHealth,
  getSignedUpload,
  getVendorOrders,
  updateVendorOrderStatus,
} from './src/services/api';
import DashboardScreen from './src/screens/DashboardScreen';
import OrdersScreen from './src/screens/OrdersScreen';
import MenuScreen from './src/screens/MenuScreen';
import AvailabilityScreen from './src/screens/AvailabilityScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const TABS = ['Dashboard', 'Orders', 'Menu', 'Availability', 'Profile'];

export default function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState([]);
  const [health, setHealth] = useState(null);
  const [message, setMessage] = useState('Ready');
  const [menuName, setMenuName] = useState('');
  const [menuPrice, setMenuPrice] = useState('12000');

  const load = async () => {
    setLoading(true);
    try {
      const [ordersResult, healthResult] = await Promise.all([getVendorOrders('demo-vendor'), getHealth()]);
      setOrders((ordersResult && ordersResult.data) || []);
      setHealth((healthResult && healthResult.dependencies) || null);
      setMessage('Vendor systems synchronized');
    } catch (error) {
      setMessage(`Sync issue: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const setStatus = async (orderId, nextStatus) => {
    setLoading(true);
    try {
      await updateVendorOrderStatus(orderId, nextStatus);
      await load();
      setMessage(`Order updated to ${nextStatus}`);
    } catch (error) {
      setMessage(`Update failed: ${error.message}`);
      setLoading(false);
    }
  };

  const createMenu = async () => {
    if (!menuName.trim()) {
      setMessage('Enter menu item name first');
      return;
    }

    setLoading(true);
    try {
      const signature = await getSignedUpload();
      await addMenuItem({
        vendorId: 'demo-vendor',
        nameEn: menuName,
        nameSw: menuName,
        descEn: 'Created from vendor app',
        descSw: 'Imeundwa kutoka vendor app',
        priceTzs: Number(menuPrice),
        imageUrl: `https://res.cloudinary.com/${signature?.data?.cloudName || 'demo'}/image/upload/demo.jpg`,
      });
      setMenuName('');
      await load();
      setMessage('Menu item created');
    } catch (error) {
      setMessage(`Menu creation failed: ${error.message}`);
      setLoading(false);
    }
  };

  const renderBody = () => {
    if (loading) return <ActivityIndicator size="large" color="#0a7" />;

    if (activeTab === 'Dashboard') {
      return <DashboardScreen ordersCount={orders.length} health={health} message={message} />;
    }

    if (activeTab === 'Orders') {
      return <OrdersScreen orders={orders} onSetStatus={setStatus} />;
    }

    if (activeTab === 'Menu') {
      return (
        <MenuScreen
          menuName={menuName}
          menuPrice={menuPrice}
          onNameChange={setMenuName}
          onPriceChange={setMenuPrice}
          onCreate={createMenu}
        />
      );
    }

    if (activeTab === 'Availability') {
      return <AvailabilityScreen />;
    }

    return <ProfileScreen />;
  };

  return (
    <SafeAreaView style={styles.root}>
      <Text style={styles.header}>Vendor Operations App</Text>
      <View style={styles.tabRow}>
        {TABS.map((tab) => (
          <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={[styles.tab, activeTab === tab && styles.tabActive]}>
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.syncBtn} onPress={load}><Text style={styles.syncText}>Refresh</Text></TouchableOpacity>
      <View style={styles.body}>{renderBody()}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#f8f8ff', paddingHorizontal: 14 },
  header: { fontSize: 22, fontWeight: '800', marginTop: 10, marginBottom: 12, color: '#1f1f3d' },
  tabRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
  tab: { paddingVertical: 8, paddingHorizontal: 10, borderRadius: 12, backgroundColor: '#e5e7eb' },
  tabActive: { backgroundColor: '#be185d' },
  tabText: { fontSize: 12, color: '#1f2937' },
  tabTextActive: { color: '#fff' },
  syncBtn: { alignSelf: 'flex-end', backgroundColor: '#1d4ed8', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8, marginBottom: 10 },
  syncText: { color: '#fff', fontWeight: '700' },
  body: { flex: 1 },
});
