import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getFaq, getMemberBenefits, getMemberComingSoon, getMemberProfile } from './src/services/api';
import DashboardScreen from './src/screens/DashboardScreen';
import RecordsListScreen from './src/screens/RecordsListScreen';

const TABS = ['Dashboard', 'Benefits', 'Wallet', 'Subscriptions', 'Support'];

export default function App() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState(null);
  const [benefits, setBenefits] = useState([]);
  const [comingSoon, setComingSoon] = useState([]);
  const [faq, setFaq] = useState([]);

  const load = async () => {
    setLoading(true);
    try {
      const [p, b, c, f] = await Promise.all([
        getMemberProfile(),
        getMemberBenefits(),
        getMemberComingSoon(),
        getFaq(),
      ]);
      setProfile(p.data || null);
      setBenefits(b.data || []);
      setComingSoon(c.data || []);
      setFaq(f.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const body = () => {
    if (loading) return <ActivityIndicator size="large" color="#d97706" />;

    if (activeTab === 'Dashboard') {
      return <DashboardScreen profile={profile} />;
    }

    if (activeTab === 'Benefits') return <RecordsListScreen data={benefits} primaryKey="id" />;

    if (activeTab === 'Wallet' || activeTab === 'Subscriptions') {
      return <RecordsListScreen data={comingSoon.filter((x) => x.group === activeTab.toLowerCase())} primaryKey="id" />;
    }

    return <RecordsListScreen data={faq} primaryKey="id" />;
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top, paddingBottom: Math.max(insets.bottom, 8) }]}>
      <Text style={styles.header}>Member Experience App</Text>
      <View style={styles.tabRow}>
        {TABS.map((tab) => (
          <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={[styles.tab, activeTab === tab && styles.tabActive]}>
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.syncBtn} onPress={load}><Text style={styles.syncText}>Refresh</Text></TouchableOpacity>
      <View style={styles.body}>{body()}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fffbeb', paddingHorizontal: 14 },
  header: { fontSize: 22, fontWeight: '800', marginTop: 10, marginBottom: 12, color: '#7c2d12' },
  tabRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
  tab: { paddingVertical: 8, paddingHorizontal: 10, borderRadius: 12, backgroundColor: '#fde68a' },
  tabActive: { backgroundColor: '#b45309' },
  tabText: { fontSize: 12, color: '#92400e' },
  tabTextActive: { color: '#fff' },
  syncBtn: { alignSelf: 'flex-end', backgroundColor: '#7c2d12', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8, marginBottom: 10 },
  syncText: { color: '#fff', fontWeight: '700' },
  body: { flex: 1 },
});
