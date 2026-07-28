import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator
} from 'react-native';
import propTypes from 'prop-types';
import { useThemeStore } from '../../context/ThemeStore';

const MOCK_ALERTS = [
  {
    id: 'alert-1',
    notification_type: 'FEED_EVENT',
    created_at: new Date().toISOString(),
    payload_message: 'A fresh culinary drop is nearing its expiry window.',
    target_post_id: 'p_feed_01',
    read: false,
  },
  {
    id: 'alert-2',
    notification_type: 'MENTION',
    created_at: new Date(Date.now() - 1800000).toISOString(),
    payload_message: 'Your post was mentioned in the live discussion hub.',
    read: true,
  },
];

export default function FudCampAlert({ navigation }) {
  const { currentTheme } = useThemeStore();
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setAlerts(MOCK_ALERTS);
    setLoading(false);
  }, []);

  const markAlertAsRead = (alertId) => {
    setAlerts((prevAlerts) =>
      prevAlerts.map((item) =>
        item.id === alertId ? { ...item, read: true } : item,
      ),
    );
  };

  const handleAlertInteraction = (alert) => {
    markAlertAsRead(alert.id);

    if (alert.target_post_id) {
      navigation.navigate('PostChat', { postId: alert.target_post_id });
    }
  };

  const renderAlertItem = ({ item }) => {
    const messageStyle = {
      color: currentTheme.text,
      fontWeight: item.read ? '400' : '600',
    };

    return (
      <TouchableOpacity
        style={[
          styles.alertRow,
          {
            backgroundColor: currentTheme.surface,
            borderLeftColor: item.read ? 'transparent' : currentTheme.primary,
          },
        ]}
        activeOpacity={0.8}
        onPress={() => handleAlertInteraction(item)}
      >
        <View style={styles.textBlock}>
          <View style={styles.rowHeader}>
            <Text style={[styles.typeLabel, { color: currentTheme.text, opacity: 0.4 }]}>
              {item.notification_type || 'FEED_EVENT'}
            </Text>
            <Text style={[styles.timestamp, { color: currentTheme.text, opacity: 0.3 }]}>
              {new Date(item.created_at).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Text>
          </View>
          <Text style={[styles.message, messageStyle]}>{item.payload_message}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: currentTheme.text }]}>Interaction Buffer</Text>
        <Text style={[styles.subtitle, { color: currentTheme.text, opacity: 0.5 }]}>
          Volatile telemetry alerts, mentions, and cascade warnings
        </Text>
      </View>

      {loading ? (
        <ActivityIndicator size="small" color={currentTheme.text} style={styles.loader} />
      ) : (
        <FlatList
          data={alerts}
          renderItem={renderAlertItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listWrapper}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={[styles.emptyText, { color: currentTheme.text, opacity: 0.4 }]}>
              No real-time signal entries populated in this lifecycle window.
            </Text>
          }
        />
      )}
    </View>
  );
}

FudCampAlert.propTypes = {
  navigation: propTypes.shape({
    navigate: propTypes.func.isRequired,
  }).isRequired,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 60
  },
  header: {
    marginBottom: 20
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.5
  },
  subtitle: {
    fontSize: 12,
    marginTop: 4
  },
  loader: {
    flex: 1,
    justifyContent: 'center'
  },
  listWrapper: {
    paddingBottom: 120
  },
  alertRow: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    borderLeftWidth: 4,
    flexDirection: 'row',
    alignItems: 'center'
  },
  textBlock: {
    flex: 1
  },
  rowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4
  },
  typeLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5
  },
  timestamp: {
    fontSize: 10
  },
  message: {
    fontSize: 13,
    lineHeight: 18
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 13
  }
});
