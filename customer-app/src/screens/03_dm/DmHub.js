import React, { useContext, useEffect, useState } from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity, StatusBar } from 'react-native';
import { AppContext } from '../../context/AppContext';
import { THEMES } from './theme';

export default function DmHub({ navigation }) {
  const { activeTheme } = useContext(AppContext);
  const theme = THEMES[activeTheme?.tier_level] || THEMES.BASIC;
  const [threads, setThreads] = useState([]);

  useEffect(() => {
    // Mocking real-time feed subscription data structure from Supabase
    const mockThreads = [
      { id: '1', username: 'Alex_Chef', lastMessage: 'The secret spice is operational.', expiresAt: Date.now() + 36000000 },
      { id: '2', username: 'Elena_Fud', lastMessage: 'Media file sent.', expiresAt: Date.now() + 72000000 },
    ];
    setThreads(mockThreads);
  }, []);

  const renderItem = ({ item }) => {
    const hoursLeft = Math.max(0, Math.round((item.expiresAt - Date.now()) / 360000));
    return (
      <TouchableOpacity 
        style={[styles.threadCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}
        onPress={() => navigation.navigate('DmRoom', { threadId: item.id, username: item.username })}
      >
        <View style={styles.contentContainer}>
          <Text style={[styles.username, { color: theme.text }]}>{item.username}</Text>
          <Text style={[styles.lastMessage, { color: theme.subText }]} numberOfLines={1}>{item.lastMessage}</Text>
        </View>
        <TouchableOpacity 
          style={[styles.timerBadge, { backgroundColor: theme.glow }]}
          onPress={() => navigation.navigate('DmTimer', { expiresAt: item.expiresAt })}
        >
          <Text style={[styles.timerText, { color: theme.accent }]}>{hoursLeft}h left</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.barStyle} />
      <FlatList
        data={threads}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  listContainer: { padding: 16 },
  threadCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  contentContainer: { flex: 1, marginRight: 12 },
  username: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  lastMessage: { fontSize: 14 },
  timerBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  timerText: { fontSize: 12, fontWeight: '700' },
});
