import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Animated,
  Dimensions,
  Alert
} from 'react-native';
import { useThemeStore } from '../../context/ThemeStore';

const { width } = Dimensions.get('window');

const DEFAULT_BATTLE = {
  id: 'demo-battle',
  left_votes: 42,
  right_votes: 58,
  left_merchant_name: 'Mikoko Grill',
  left_dish_name: 'Charcoal Seafood Mix',
  right_merchant_name: 'Kibandasky Kitchen',
  right_dish_name: 'Spiced Pilau Royale',
  status: 'ACTIVE'
};

export default function FoodBattle() {
  const { currentTheme } = useThemeStore();
  const [activeBattle, setActiveBattle] = useState(null);
  const [hasVoted, setHasVoted] = useState(false);

  const leftScale = useRef(new Animated.Value(1)).current;
  const rightScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    setActiveBattle(DEFAULT_BATTLE);
  }, []);

  const castVote = (side) => {
    if (hasVoted) {
      Alert.alert('System Lockout', 'Vote allocation already verified for this volatile cycle.');
      return;
    }

    const incrementField = side === 'LEFT' ? 'left_votes' : 'right_votes';
    const targetAnimation = side === 'LEFT' ? leftScale : rightScale;

    Animated.sequence([
      Animated.timing(targetAnimation, { toValue: 1.1, duration: 150, useNativeDriver: true }),
      Animated.timing(targetAnimation, { toValue: 1, duration: 150, useNativeDriver: true })
    ]).start();

    setActiveBattle((prev) => ({
      ...prev,
      [incrementField]: (prev[incrementField] || 0) + 1,
    }));
    setHasVoted(true);
  };

  if (!activeBattle) {
    return (
      <View style={[styles.container, { backgroundColor: currentTheme.background }, styles.centered]}>
        <Text style={{ color: currentTheme.text, opacity: 0.5 }}>
          Awaiting next local computational matchup parameters...
        </Text>
      </View>
    );
  }

  const totalVotes = (activeBattle.left_votes || 0) + (activeBattle.right_votes || 0);
  const leftPercentage = totalVotes > 0 ? ((activeBattle.left_votes / totalVotes) * 100).toFixed(0) : 50;
  const rightPercentage = totalVotes > 0 ? ((activeBattle.right_votes / totalVotes) * 100).toFixed(0) : 50;

  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: currentTheme.text }]}>
          Crowd-Sourced Battle Ground
        </Text>
        <Text style={[styles.subtitle, { color: currentTheme.text, opacity: 0.5 }]}>
          Decentralized architectural performance assessment
        </Text>
      </View>

      <View style={styles.arenaContainer}>
        <Animated.View style={[{ transform: [{ scale: leftScale }] }]}>
          <TouchableOpacity
            style={[styles.competitorCard, { backgroundColor: currentTheme.surface }]}
            activeOpacity={0.85}
            onPress={() => castVote('LEFT')}
          >
            <Text style={[styles.merchantName, { color: currentTheme.text }]}>
              {activeBattle.left_merchant_name}
            </Text>
            <Text style={[styles.dishName, { color: currentTheme.text, opacity: 0.6 }]}>
              {activeBattle.left_dish_name}
            </Text>
            {hasVoted && (
              <Text style={[styles.percentageText, { color: currentTheme.text }]}>
                {leftPercentage}%
              </Text>
            )}
          </TouchableOpacity>
        </Animated.View>

        <View style={[styles.dividerCircle, { backgroundColor: currentTheme.background, borderColor: currentTheme.primary }]}>
          <Text style={[styles.dividerText, { color: currentTheme.text }]}>VS</Text>
        </View>

        <Animated.View style={[{ transform: [{ scale: rightScale }] }]}>
          <TouchableOpacity
            style={[styles.competitorCard, { backgroundColor: currentTheme.surface }]}
            activeOpacity={0.85}
            onPress={() => castVote('RIGHT')}
          >
            <Text style={[styles.merchantName, { color: currentTheme.text }]}>
              {activeBattle.right_merchant_name}
            </Text>
            <Text style={[styles.dishName, { color: currentTheme.text, opacity: 0.6 }]}>
              {activeBattle.right_dish_name}
            </Text>
            {hasVoted && (
              <Text style={[styles.percentageText, { color: currentTheme.text }]}>
                {rightPercentage}%
              </Text>
            )}
          </TouchableOpacity>
        </Animated.View>
      </View>

      {hasVoted && (
        <View style={styles.metricsWrapper}>
          <View style={[styles.trackBar, { backgroundColor: currentTheme.surface }]}>
            <View style={[styles.fillBar, { width: `${leftPercentage}%`, backgroundColor: currentTheme.primary }]} />
          </View>
          <Text style={[styles.totalVotesText, { color: currentTheme.text, opacity: 0.4 }]}>
            Aggregate verified inputs: {totalVotes}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  header: {
    alignItems: 'center',
    marginBottom: 40
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.5
  },
  subtitle: {
    fontSize: 12,
    marginTop: 4
  },
  arenaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'relative'
  },
  competitorCard: {
    width: (width - 64) / 2,
    height: 240,
    borderRadius: 20,
    padding: 16,
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8
  },
  merchantName: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center'
  },
  dishName: {
    fontSize: 12,
    textAlign: 'center'
  },
  percentageText: {
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -1
  },
  dividerCircle: {
    position: 'absolute',
    left: (width - 40) / 2 - 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10
  },
  dividerText: {
    fontSize: 12,
    fontWeight: '800'
  },
  metricsWrapper: {
    marginTop: 40,
    alignItems: 'center'
  },
  trackBar: {
    width: '100%',
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12
  },
  fillBar: {
    height: '100%'
  },
  totalVotesText: {
    fontSize: 12,
    fontWeight: '600'
  }
});
