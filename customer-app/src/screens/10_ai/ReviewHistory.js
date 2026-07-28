import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useAppStore } from './AppContext';

export const ReviewHistory = () => {
  const { activeTheme, interceptPostDeletion } = useAppStore();

  const [historyItems, setHistoryItems] = useState([
    { id: 'rev-01', merchantName: 'Forge & Fire Kitchens', dateStr: 'Yesterday', stars: 5, comment: 'Exceptional texture profile.' },
    { id: 'rev-02', merchantName: 'Rise & Grind Bakery Collective', dateStr: '3 days ago', stars: 4, comment: 'Sourdough crust was perfectly hydrated.' },
    { id: 'rev-03', merchantName: 'Urban Wok Station', dateStr: '1 week ago', stars: 2, comment: 'High sodium tracking saturation detected.' },
  ]);

  const removeHistoryItem = (currentItems, targetId) =>
    currentItems.filter((item) => item.id !== targetId);

  const triggerLocalEviction = (targetId) => {
    interceptPostDeletion(targetId, () => {
      setHistoryItems((currentItems) => removeHistoryItem(currentItems, targetId));
    });
  };

  const styles = StyleSheet.create({
    viewWrapper: {
      flex: 1,
      backgroundColor: activeTheme.backgroundColor,
      paddingHorizontal: 16,
      paddingTop: 16,
    },
    metaLabel: {
      fontSize: 11,
      fontWeight: '700',
      color: activeTheme.textColor,
      letterSpacing: 1.2,
      textTransform: 'uppercase',
      marginBottom: 16,
    },
    historyItemWrapper: {
      backgroundColor: activeTheme.surfaceColor,
      borderColor: activeTheme.borderColor,
      borderWidth: 1,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
    },
    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 6,
    },
    brandTitle: {
      fontSize: 15,
      fontWeight: '700',
      color: activeTheme.textColor,
      flex: 1,
    },
    timestamp: {
      fontSize: 11,
      color: activeTheme.subTextColor,
    },
    starDisplayRow: {
      flexDirection: 'row',
      marginBottom: 8,
    },
    starIndicator: {
      fontSize: 11,
      fontWeight: '800',
      color: activeTheme.textColor,
      marginRight: 4,
    },
    bodyText: {
      fontSize: 13,
      color: activeTheme.subTextColor,
      lineHeight: 18,
      marginBottom: 12,
    },
    evictActionLink: {
      alignSelf: 'flex-end',
      paddingVertical: 4,
      paddingHorizontal: 8,
      borderRadius: 4,
      backgroundColor: activeTheme.accentGlow,
    },
    evictActionText: {
      fontSize: 10,
      fontWeight: '700',
      color: activeTheme.textColor,
    },
  });

  const renderHistoryNode = ({ item }) => (
    <View style={styles.historyItemWrapper}>
      <View style={styles.headerRow}>
        <Text style={styles.brandTitle} numberOfLines={1}>
          {item.merchantName}
        </Text>
        <Text style={styles.timestamp}>{item.dateStr}</Text>
      </View>
      <View style={styles.starDisplayRow}>
        {Array.from({ length: item.stars }).map((_, starIndex) => (
          <Text key={`${item.id}-${starIndex}`} style={styles.starIndicator}>
            ★
          </Text>
        ))}
      </View>
      <Text style={styles.bodyText}>{item.comment}</Text>
      <TouchableOpacity
        style={styles.evictActionLink}
        onPress={() => triggerLocalEviction(item.id)}
      >
        <Text style={styles.evictActionText}>PURGE RECORD FROM DISK</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.viewWrapper}>
      <Text style={styles.metaLabel}>Archived Submissions Ledger</Text>
      <FlatList
        data={historyItems}
        keyExtractor={(item) => item.id}
        renderItem={renderHistoryNode}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default ReviewHistory;
