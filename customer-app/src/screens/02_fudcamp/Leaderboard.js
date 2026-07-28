import React, { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import propTypes from 'prop-types';
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppContext } from '../../context/AppContext';

const { width } = Dimensions.get('window');

const MOCK_LEADERBOARD = [
  { id: 'usr_001', rank: 1, name: 'Alex M.', points: 14250, reviews: 184, tier: 'PRESIDENTIAL', accuracy: '99.2%' },
  { id: 'usr_002', rank: 2, name: 'Sarah K.', points: 12840, reviews: 142, tier: 'DIAMOND_ELITE', accuracy: '98.5%' },
  { id: 'usr_003', rank: 3, name: 'David L.', points: 11100, reviews: 165, tier: 'PREMIUM', accuracy: '97.1%' },
  { id: 'usr_004', rank: 4, name: 'Elena R.', points: 9450, reviews: 98, tier: 'GOLD', accuracy: '96.4%' },
  { id: 'usr_005', rank: 5, name: 'Marcus T.', points: 8920, reviews: 112, tier: 'ELITE', accuracy: '95.8%' },
  { id: 'usr_006', rank: 6, name: 'Chloe B.', points: 7600, reviews: 84, tier: 'BASIC', accuracy: '94.2%' },
  { id: 'usr_007', rank: 7, name: 'Jordan P.', points: 7150, reviews: 79, tier: 'BASIC', accuracy: '95.0%' },
  { id: 'usr_008', rank: 8, name: 'Natasha W.', points: 6800, reviews: 71, tier: 'BASIC', accuracy: '93.7%' },
];

const LeaderboardRow = React.memo(function LeaderboardRow({ item, colors, navigation }) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => navigation.navigate('FudCampAlert', { viewedUserId: item.id })}
      style={[
        styles.listRow,
        {
          backgroundColor: colors.cardBackground,
          borderColor: colors.borderColor,
        },
      ]}
    >
      <View style={styles.rowLeftSection}>
        <Text style={[styles.rowRankText, { color: colors.secondaryText }]}>{item.rank}</Text>
        <View style={styles.rowProfileBadge}>
          <Text style={[styles.rowProfileText, { color: colors.textColor }]}>
            {item.name.substring(0, 1)}
          </Text>
        </View>
        <View style={styles.metaTextContainer}>
          <Text style={[styles.rowName, { color: colors.textColor }]}>{item.name}</Text>
          <Text style={[styles.rowSubMeta, { color: colors.secondaryText }]}>
            {item.reviews} posts • {item.accuracy} valid
          </Text>
        </View>
      </View>

      <View style={styles.rowRightSection}>
        <Text style={[styles.rowPoints, { color: colors.accentColor }]}>
          {item.points.toLocaleString()}
        </Text>
        <Text style={[styles.rowPointsLabel, { color: colors.secondaryText }]}>PTS</Text>
      </View>
    </TouchableOpacity>
  );
});

LeaderboardRow.propTypes = {
  item: propTypes.shape({
    id: propTypes.string.isRequired,
    rank: propTypes.number.isRequired,
    name: propTypes.string.isRequired,
    reviews: propTypes.number.isRequired,
    accuracy: propTypes.string.isRequired,
    points: propTypes.number.isRequired,
  }).isRequired,
  colors: propTypes.shape({
    cardBackground: propTypes.string.isRequired,
    borderColor: propTypes.string.isRequired,
    secondaryText: propTypes.string.isRequired,
    textColor: propTypes.string.isRequired,
    accentColor: propTypes.string.isRequired,
  }).isRequired,
  navigation: propTypes.shape({
    navigate: propTypes.func.isRequired,
  }).isRequired,
};

export default function Leaderboard({ navigation }) {
  const { themeState } = useContext(AppContext);
  const activeTheme = themeState?.activeTheme || { tier_level: 'BASIC' };

  const [isLoading, setIsLoading] = useState(true);
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [activeFilter, setActiveFilter] = useState('GLOBAL');

  useEffect(() => {
    let isMounted = true;

    const fetchLeaderboardMetrics = async () => {
      try {
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 600));
        if (isMounted) {
          setLeaderboardData(MOCK_LEADERBOARD);
        }
      } catch (error) {
        console.error('Leaderboard retrieval fault:', error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchLeaderboardMetrics();

    return () => {
      isMounted = false;
    };
  }, [activeFilter]);

  const getThemeStyles = useCallback(() => {
    switch (activeTheme.tier_level) {
      case 'DIAMOND_ELITE':
      case 'PRESIDENTIAL':
        return {
          backgroundColor: '#000000',
          cardBackground: '#0B0C10',
          textColor: '#FFFFFF',
          secondaryText: '#A1A1A1',
          accentColor: '#D4AF37',
          borderColor: 'rgba(212, 175, 55, 0.2)',
          podiumGold: '#D4AF37',
          podiumSilver: '#C0C0C0',
          podiumBronze: '#CD7F32',
        };
      case 'PREMIUM':
      case 'ELITE':
      case 'GOLD':
        return {
          backgroundColor: '#0B0C10',
          cardBackground: '#1F2833',
          textColor: '#C5C6C7',
          secondaryText: '#66FCF1',
          accentColor: '#E50914',
          borderColor: 'rgba(229, 9, 20, 0.2)',
          podiumGold: '#FFD700',
          podiumSilver: '#E6E6E6',
          podiumBronze: '#D2691E',
        };
      case 'BASIC':
      default:
        return {
          backgroundColor: '#FFFFFF',
          cardBackground: '#F8F9FA',
          textColor: '#212529',
          secondaryText: '#6C757D',
          accentColor: '#FF6B00',
          borderColor: 'rgba(255, 107, 0, 0.15)',
          podiumGold: '#FFA500',
          podiumSilver: '#B0C4DE',
          podiumBronze: '#8B4513',
        };
    }
  }, [activeTheme.tier_level]);

  const colors = useMemo(() => getThemeStyles(), [getThemeStyles]);
  const topThree = leaderboardData.slice(0, 3);
  const remainingUsers = leaderboardData.slice(3);

  const renderPodiumPosition = useCallback((items, rankOrder) => {
    const item = items.find((entry) => entry.rank === rankOrder);

    if (!item) {
      return <View style={styles.podiumColumnPlaceholder} />;
    }

    let blockHeight = 80;
    let rankColor = colors.podiumBronze;

    if (rankOrder === 1) {
      blockHeight = 120;
      rankColor = colors.podiumGold;
    } else if (rankOrder === 2) {
      blockHeight = 100;
      rankColor = colors.podiumSilver;
    }

    return (
      <View style={styles.podiumColumn}>
        <View style={[styles.avatarCircle, { borderColor: rankColor }]}>
          <Text style={[styles.avatarText, { color: colors.textColor }]}>
            {item.name.substring(0, 2).toUpperCase()}
          </Text>
        </View>
        <Text style={[styles.podiumName, { color: colors.textColor }]} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={[styles.podiumPoints, { color: colors.accentColor }]}>
          {item.points.toLocaleString()} pts
        </Text>
        <View
          style={[
            styles.podiumBlock,
            {
              height: blockHeight,
              backgroundColor: colors.cardBackground,
              borderColor: rankColor,
            },
          ]}
        >
          <Text style={[styles.podiumRankNumber, { color: rankColor }]}>{rankOrder}</Text>
        </View>
      </View>
    );
  }, [colors]);

  const renderItem = useCallback(
    ({ item }) => <LeaderboardRow item={item} colors={colors} navigation={navigation} />,
    [colors, navigation],
  );

  if (isLoading) {
    return (
      <View style={[styles.loaderContainer, { backgroundColor: colors.backgroundColor }]}>
        <ActivityIndicator size="large" color={colors.accentColor} />
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.backgroundColor }]}>
      <View style={styles.filterBar}>
        {['GLOBAL', 'WEEKLY'].map((type) => (
          <TouchableOpacity
            key={type}
            activeOpacity={0.7}
            onPress={() => setActiveFilter(type)}
            style={[
              styles.filterTab,
              activeFilter === type && { borderBottomColor: colors.accentColor, borderBottomWidth: 2 },
            ]}
          >
            <Text style={[styles.filterTabText, { color: activeFilter === type ? colors.textColor : colors.secondaryText }]}>
              {type} TIMELINES
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {leaderboardData.length >= 3 && (
        <View style={styles.podiumWrapper}>
          {renderPodiumPosition(topThree, 2)}
          {renderPodiumPosition(topThree, 1)}
          {renderPodiumPosition(topThree, 3)}
        </View>
      )}

      <FlatList
        data={remainingUsers}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

Leaderboard.propTypes = {
  navigation: propTypes.shape({
    navigate: propTypes.func.isRequired,
  }).isRequired,
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  loaderContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBar: {
    flexDirection: 'row',
    height: 48,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(128, 128, 128, 0.2)',
  },
  filterTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterTabText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  podiumWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 16,
    height: 240,
  },
  podiumColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  podiumColumnPlaceholder: {
    flex: 1,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(128, 128, 128, 0.1)',
    marginBottom: 6,
  },
  avatarText: {
    fontSize: 12,
    fontWeight: '700',
  },
  podiumName: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 2,
    maxWidth: width * 0.25,
  },
  podiumPoints: {
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 8,
  },
  podiumBlock: {
    width: '85%',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderWidth: 1,
    borderBottomWidth: 0,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 12,
  },
  podiumRankNumber: {
    fontSize: 22,
    fontWeight: '800',
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
  },
  rowLeftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  rowRankText: {
    fontSize: 14,
    fontWeight: '700',
    width: 24,
    textAlign: 'center',
  },
  rowProfileBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(128, 128, 128, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
  },
  rowProfileText: {
    fontSize: 14,
    fontWeight: '600',
  },
  metaTextContainer: {
    flex: 1,
  },
  rowName: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 2,
  },
  rowSubMeta: {
    fontSize: 12,
  },
  rowRightSection: {
    alignItems: 'flex-end',
    paddingLeft: 8,
  },
  rowPoints: {
    fontSize: 15,
    fontWeight: '700',
  },
  rowPointsLabel: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  scrollContainer: {
    paddingHorizontal: 16,
    paddingBottom: 32,
    paddingTop: 8,
  },
});
