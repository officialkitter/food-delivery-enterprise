import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  acceptAssignment,
  completeDelivery,
  getDriverQueue,
  getEarnings,
  getHealth,
} from './src/services/api';
import DashboardScreen from './src/screens/DashboardScreen';
import QueueScreen from './src/screens/QueueScreen';
import EarningsScreen from './src/screens/EarningsScreen';

const TABS = ['Dashboard', 'Queue', 'Navigation', 'Pickup', 'Delivery', 'Earnings'];

export default function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [loading, setLoading] = useState(false);
  const [health, setHealth] = useState(null);
  const [queue, setQueue] = useState([]);
  const [earnings, setEarnings] = useState(null);
  const [message, setMessage] = useState('Ready');

  const hasData = useMemo(() => queue.length > 0, [queue]);

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const [healthData, queueData, earningsData] = await Promise.all([
        getHealth(),
        getDriverQueue(),
        getEarnings(),
      ]);
      setHealth(healthData?.dependencies || null);
      setQueue(queueData?.data || []);
      setEarnings(earningsData?.data || null);
      setMessage('Synced successfully');
    } catch (error) {
      setMessage(`Sync failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleAccept = async (assignmentId) => {
    setLoading(true);
    try {
      await acceptAssignment(assignmentId);
      await loadDashboard();
      setMessage('Assignment accepted');
    } catch (error) {
      setMessage(`Accept failed: ${error.message}`);
      setLoading(false);
    }
  };

  const handleComplete = async (assignmentId) => {
    setLoading(true);
    try {
      await completeDelivery(assignmentId);
      await loadDashboard();
      setMessage('Delivery completed');
    } catch (error) {
      setMessage(`Completion failed: ${error.message}`);
      setLoading(false);
    }
  };

  const renderScreen = () => {
    if (loading) {
      return <ActivityIndicator size="large" color="#0a7" />;
    }

    if (activeTab === 'Dashboard') {
      return <DashboardScreen health={health} queueCount={queue.length} message={message} />;
    }

    if (activeTab === 'Queue' || activeTab === 'Navigation' || activeTab === 'Pickup' || activeTab === 'Delivery') {
      return <QueueScreen queue={hasData ? queue : []} onAccept={handleAccept} onComplete={handleComplete} />;
    }

    return <EarningsScreen earnings={earnings} />;
  };

  return (
    <SafeAreaView style={styles.root}>
      <Text style={styles.header}>Driver Operations App</Text>
      <View style={styles.tabRow}>
        {TABS.map((tab) => (
          <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={[styles.tab, activeTab === tab && styles.tabActive]}>
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.syncBtn} onPress={loadDashboard}>
        <Text style={styles.syncText}>Refresh</Text>
      </TouchableOpacity>

      <View style={styles.body}>{renderScreen()}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#f6faf9', paddingHorizontal: 14 },
  header: { fontSize: 22, fontWeight: '800', marginTop: 10, marginBottom: 12, color: '#112' },
  tabRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
  tab: { paddingVertical: 8, paddingHorizontal: 10, borderRadius: 12, backgroundColor: '#dfe8e5' },
  tabActive: { backgroundColor: '#0a7' },
  tabText: { fontSize: 12, color: '#173' },
  tabTextActive: { color: '#fff' },
  syncBtn: { alignSelf: 'flex-end', backgroundColor: '#14532d', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8, marginBottom: 10 },
  syncText: { color: '#fff', fontWeight: '700' },
  body: { flex: 1 },
});
