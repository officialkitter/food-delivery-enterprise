import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { useAppStore } from './AppContext';

export const VendorLeader = () => {
  const { activeTheme } = useAppStore();
  const [loading, setLoading] = useState(true);
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    const fetchLeaderboardSequence = setTimeout(() => {
      const parsedData = [
        { placementRank: 1, storeName: 'Forge & Fire Kitchens', velocityDelta: '+48.2%', aggregatedIndex: 4.92 },
        { placementRank: 2, storeName: 'Sizzle & Roast Co.', velocityDelta: '+31.9%', aggregatedIndex: 4.78 },
        { placementRank: 3, storeName: 'Rise & Grind Bakery Collective', velocityDelta: '+19.5%', aggregatedIndex: 4.65 },
        { placementRank: 4, storeName: 'The Ramen Laboratory', velocityDelta: '+12.1%', aggregatedIndex: 4.51 }
      ];
      setLeaderboard(parsedData);
      setLoading(false);
    }, 600);

    return () => clearTimeout(fetchLeaderboardSequence);
  }, []);

  const styles = StyleSheet.create({
    screenWrapper: {
      flex: 1,
      backgroundColor: activeTheme.backgroundColor,
      paddingHorizontal: 16,
      paddingTop: 16,
    },
    descriptorText: {
      fontSize: 12,
      fontWeight: '700',
      color: activeTheme.textColor,
      letterSpacing: 1.2,
      textTransform: 'uppercase',
      marginBottom: 4,
    },
    subTextInfo: {
      fontSize: 13,
      color: activeTheme.subTextColor,
      marginBottom: 20,
      lineHeight: 18,
    },
    rowLayout: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: activeTheme.surfaceColor,
      borderColor: activeTheme.borderColor,
      borderWidth: 1,
      borderRadius: 10,
      paddingVertical: 14,
      paddingHorizontal: 16,
      marginBottom: 10,
    },
    rankBadge: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: activeTheme.textColor,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 14,
    },
    rankDigit: {
      fontSize: 12,
      fontWeight: '800',
      color: activeTheme.backgroundColor,
    },
    identityBlock: {
      flex: 1,
    },
    merchantTitle: {
      fontSize: 14,
      fontWeight: '700',
      color: activeTheme.textColor,
      marginBottom: 2,
    },
    velocityMetric: {
      fontSize: 11,
      fontWeight: '600',
      color: activeTheme.textColor,
      opacity: 0.8,
    },
    evaluationScore: {
      fontSize: 16,
      fontWeight: '800',
      color: activeTheme.textColor,
      textAlign: 'right',
    },
    scoreCaption: {
      fontSize: 9,
      color: activeTheme.subTextColor,
      textAlign: 'right',
    },
    centeredLoader: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    }
  });

  if (loading) {
    return (
      <View style={styles.centeredLoader}>
        <ActivityIndicator size="small" color={activeTheme.textColor} />
      </View>
    );
  }

  const renderLeaderRow = ({ item }) => {
    return (
      <View style={styles.rowLayout}>
        <View style={styles.rankBadge}>
          <Text style={styles.rankDigit}>#{item.placementRank}</Text>
        </View>

        <View style={styles.identityBlock}>
          <Text style={styles.merchantTitle} numberOfLines={1}>
            {item.storeName}
          </Text>
          <Text style={styles.velocityMetric}>
            Order Growth: {item.velocityDelta}
          </Text>
        </View>

        <View>
          <Text style={styles.evaluationScore}>{item.aggregatedIndex}</Text>
          <Text style={styles.scoreCaption}>INDEX SCORE</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.screenWrapper}>
      <Text style={styles.descriptorText}>Merchant Velocity Matrix</Text>
      <Text style={styles.subTextInfo}>
        Dynamic public ranking tracking local kitchen velocity shifts calculated by review parsing scripts.
      </Text>

      <FlatList
        data={leaderboard}
        keyExtractor={(item) => item.placementRank.toString()}
        renderItem={renderLeaderRow}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default VendorLeader;
