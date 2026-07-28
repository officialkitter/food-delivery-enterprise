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
  getAdminDashboard,
  getAdminDrivers,
  getAdminOrders,
  getAdminReports,
  getAdminUsers,
  getAdminVendors,
} from './src/services/api';
import DashboardScreen from './src/screens/DashboardScreen';
import RecordsListScreen from './src/screens/RecordsListScreen';

const TABS = ['Dashboard', 'Users', 'Vendors', 'Drivers', 'Orders', 'Reports'];

export default function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [loading, setLoading] = useState(false);
  const [dashboard, setDashboard] = useState(null);
  const [users, setUsers] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [reports, setReports] = useState([]);

  const load = async () => {
    setLoading(true);
    try {
      const [d, u, v, dr, o, r] = await Promise.all([
        getAdminDashboard(),
        getAdminUsers(),
        getAdminVendors(),
        getAdminDrivers(),
        getAdminOrders(),
        getAdminReports(),
      ]);
      setDashboard(d.data || null);
      setUsers(u.data || []);
      setVendors(v.data || []);
      setDrivers(dr.data || []);
      setOrders(o.data || []);
      setReports(r.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const body = () => {
    if (loading) return <ActivityIndicator size="large" color="#6d28d9" />;

    if (activeTab === 'Dashboard') {
      return <DashboardScreen dashboard={dashboard} />;
    }
    if (activeTab === 'Users') return <RecordsListScreen data={users} primaryKey="id" />;
    if (activeTab === 'Vendors') return <RecordsListScreen data={vendors} primaryKey="id" />;
    if (activeTab === 'Drivers') return <RecordsListScreen data={drivers} primaryKey="id" />;
    if (activeTab === 'Orders') return <RecordsListScreen data={orders} primaryKey="id" />;
    return <RecordsListScreen data={reports} primaryKey="id" />;
  };

  return (
    <SafeAreaView style={styles.root}>
      <Text style={styles.header}>Admin Control Center</Text>
      <View style={styles.tabRow}>
        {TABS.map((tab) => (
          <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={[styles.tab, activeTab === tab && styles.tabActive]}>
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.syncBtn} onPress={load}><Text style={styles.syncText}>Refresh</Text></TouchableOpacity>
      <View style={styles.body}>{body()}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#f5f3ff', paddingHorizontal: 14 },
  header: { fontSize: 22, fontWeight: '800', marginTop: 10, marginBottom: 12, color: '#2e1065' },
  tabRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
  tab: { paddingVertical: 8, paddingHorizontal: 10, borderRadius: 12, backgroundColor: '#e9d5ff' },
  tabActive: { backgroundColor: '#6d28d9' },
  tabText: { fontSize: 12, color: '#581c87' },
  tabTextActive: { color: '#fff' },
  syncBtn: { alignSelf: 'flex-end', backgroundColor: '#4c1d95', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8, marginBottom: 10 },
  syncText: { color: '#fff', fontWeight: '700' },
  body: { flex: 1 },
});
