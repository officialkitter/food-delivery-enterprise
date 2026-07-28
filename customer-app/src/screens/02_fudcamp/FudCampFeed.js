// src/screens/02_fudcamp/FudCampFeed.js [PART 1 OF 2]
import React, { useState, useEffect } from 'react';
import propTypes from 'prop-types';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeStore } from '../../context/ThemeStore';
import { useApp } from '../../context/AppContext';
import { CustomIcon } from '../../components/CustomIcon';

const { width } = Dimensions.get('window');

// Mock data modeling a direct real-time snapshot feed returning out of active Supabase stream connections
const MOCK_SOCIAL_POSTS = [
  {
    post_id: 'p_feed_01',
    username: '@ChefKizito_Dar',
    media_cdn_url: 'https://unsplash.com',
    created_at: Date.now() - 3600000, // Shared 1 hour ago
    expires_at: Date.now() + 82800000, // 23 Hours remaining inside the loop
    food_data: {
      dish_name: 'Smoked Swahili Spareribs',
      category: 'Street Food',
      star_rating: 5,
      flavor_matrix: { sweet: 3, savory: 5, spicy: 4, sour: 1, bitter: 1 }
    }
  },
  {
    post_id: 'p_feed_02',
    username: '@Salma_Planners',
    media_cdn_url: 'https://unsplash.com',
    created_at: Date.now() - 82800000, // Shared 23 hours ago
    expires_at: Date.now() + 3600000,  // Exactly 1 hour remaining before permanent database wipe
    food_data: {
      dish_name: 'Premium Seafood Pilau Platter',
      category: 'Fine Dining',
      star_rating: 4,
      flavor_matrix: { sweet: 1, savory: 5, spicy: 3, sour: 2, bitter: 1 }
    }
  }
];

export default function FudCampFeed({ navigation }) {
  const insets = useSafeAreaInsets();
  const { currentTheme } = useThemeStore();
  const { language } = useApp();

  const [posts] = useState(MOCK_SOCIAL_POSTS);
  const [systemTime, setSystemTime] = useState(Date.now());

  const lang = language === 'sw' ? 'sw' : 'en';

  // Tick calculation matrix engine forces card timers to count down active hours live every second
  useEffect(() => {
    const trackingIntervalTick = setInterval(() => {
      setSystemTime(Date.now());
    }, 1000);
    return () => clearInterval(trackingIntervalTick);
  }, []);

  const calculateRemainingTimeTokenString = (expirationTimestamp) => {
    const distanceDeltaInMilliseconds = expirationTimestamp - systemTime;
    if (distanceDeltaInMilliseconds <= 0) return 'EXPIRED';

    const structuralHours = Math.floor((distanceDeltaInMilliseconds % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const structuralMinutes = Math.floor((distanceDeltaInMilliseconds % (1000 * 60 * 60)) / (1000 * 60));
    const structuralSeconds = Math.floor((distanceDeltaInMilliseconds % (1000 * 60)) / (1000));

    // Pad values into professional dual digit strings (e.g. 04:22:09)
    const hh = structuralHours.toString().padStart(2, '0');
    const mm = structuralMinutes.toString().padStart(2, '0');
    const ss = structuralSeconds.toString().padStart(2, '0');

    return `${hh}:${mm}:${ss}`;
  };
// src/screens/02_fudcamp/FudCampFeed.js [PART 2 OF 2]
  return (
    <View style={[styles.canvas, { backgroundColor: currentTheme.background }]}>
      
      {/* Social Navigation Hub Header Segment */}
      <View style={[styles.socialContextBar, { paddingTop: Math.max(insets.top, 12), borderBottomColor: currentTheme.border }]}>
        <Text style={[styles.socialTitleHeading, { color: currentTheme.text }]}>FUDCAMP WORLD FEED</Text>
        <Text style={[styles.socialSubHeading, { color: currentTheme.muted }]}>
          {lang === 'en' ? 'TEMPORARY 24-HOUR CULINARY TELEMETRY' : 'MLISHO WA MUDA WA MASAA 24 YA CHAKULA'}
        </Text>
      </View>

      {/* Main Structural Scrolling Feed List */}
      <FlatList
        data={posts}
        keyExtractor={(item) => item.post_id}
        contentContainerStyle={styles.scrollContentPadding}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const timeRemaining = calculateRemainingTimeTokenString(item.expires_at);
          const isNearExpiration = item.expires_at - systemTime < 3600000; // Under 1 hour left triggers critical warnings

          return (
            <View style={[styles.socialPostCardFrame, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}>
              
              {/* Card Meta Tracking Header Line */}
              <View style={styles.cardHeaderLine}>
                <View style={styles.userProfileIdent}>
                  <Text style={[styles.usernameText, { color: currentTheme.text }]}>{item.username}</Text>
                  <View style={[styles.categoryBadgeChip, { backgroundColor: currentTheme.activeCapsuleBg }]}>
                    <Text style={[styles.categoryBadgeText, { color: currentTheme.primary }]}>{item.food_data.category.toUpperCase()}</Text>
                  </View>
                </View>

                {/* Ticking Ticker Shell */}
                <View style={[styles.countdownTickerBox, { borderColor: isNearExpiration ? '#D62246' : currentTheme.border }]}>
                  <CustomIcon name="clock" size={10} color={isNearExpiration ? '#D62246' : currentTheme.primary} />
                  <Text style={[styles.countdownTickerText, { color: isNearExpiration ? '#D62246' : currentTheme.text }]}>
                    {timeRemaining}
                  </Text>
                </View>
              </View>

              {/* Core Image Presentation Matrix */}
              <Image source={{ uri: item.media_cdn_url }} style={styles.cardMediaImageCanvas} />

              {/* Explicit Details & Flavor Matrix Integers Display */}
              <View style={styles.cardDetailsEnclosure}>
                <View style={styles.dishTitleRow}>
                  <Text style={[styles.dishHeaderName, { color: currentTheme.text }]}>{item.food_data.dish_name}</Text>
                  <View style={styles.starDisplayCluster}>
                    {new Array(item.food_data.star_rating).fill(null).map((_, i) => (
                      <CustomIcon key={`${item.post_id}-star-${i}`} name="star" size={12} color="#C5A059" />
                    ))}
                  </View>
                </View>

                {/* Clean Numeric Flavor Metrics Bar Layout (Zero Emojis) */}
                <View style={[styles.flavorMatrixProfileBox, { backgroundColor: currentTheme.background, borderColor: currentTheme.border }]}>
                  <Text style={[styles.flavorMatrixLabel, { color: currentTheme.muted }]}>FLAVOR SPECTRUM METRICS:</Text>
                  <Text style={[styles.flavorValueString, { color: currentTheme.text }]}>
                    SWT {item.food_data.flavor_matrix.sweet}  •  SAV {item.food_data.flavor_matrix.savory}  •  SPC {item.food_data.flavor_matrix.spicy}  •  SOUR {item.food_data.flavor_matrix.sour}  •  BIT {item.food_data.flavor_matrix.bitter}
                  </Text>
                </View>

                {/* Interactive Flow Routing Bars (Triggers Floating Chats) */}
                <TouchableOpacity 
                  style={[styles.socialActionRowTriggerButton, { backgroundColor: currentTheme.activeCapsuleBg }]}
                  onPress={() => navigation.navigate('PostChat', { postId: item.post_id })}
                >
                  <CustomIcon name="message" size={14} color={currentTheme.primary} />
                  <Text style={[styles.socialActionTriggerText, { color: currentTheme.primary }]}>
                    {lang === 'en' ? 'ENTER VOLATILE DISCUSSION LOG' : 'INGIA KWENYE MAZUNGUMZO YA MUDA'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />

      {/* Primary Creation Action Overlay Anchor Shortcut */}
      <TouchableOpacity 
        style={[styles.floatingSubmissionActionButtonCircle, { backgroundColor: currentTheme.primary, shadowColor: currentTheme.primary }]}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('FudCampPost')}
      >
        <CustomIcon name="plus" size={24} color={currentTheme.background} />
      </TouchableOpacity>
    </View>
  );
}

FudCampFeed.propTypes = {
  navigation: propTypes.shape({
    navigate: propTypes.func.isRequired,
  }).isRequired,
};

const styles = StyleSheet.create({
  canvas: { flex: 1 },
  socialContextBar: { paddingHorizontal: 16, borderBottomWidth: 1, paddingBottom: 12, alignItems: 'center' },
  socialTitleHeading: { fontSize: 16, fontWeight: '800', letterSpacing: 0.5 },
  socialSubHeading: { fontSize: 9, fontWeight: '700', letterSpacing: 1, marginTop: 4, textAlign: 'center' },
  scrollContentPadding: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 120 },
  socialPostCardFrame: { borderRadius: 20, borderWidth: 1, overflow: 'hidden', marginBottom: 20 },
  cardHeaderLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12 },
  userProfileIdent: { flexDirection: 'row', alignItems: 'center' },
  usernameText: { fontSize: 14, fontWeight: '700', letterSpacing: -0.2 },
  categoryBadgeChip: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, marginLeft: 8 },
  categoryBadgeText: { fontSize: 9, fontWeight: '800', letterSpacing: 0.5 },
  countdownTickerBox: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, borderWidth: 1 },
  countdownTickerText: { fontSize: 11, fontWeight: '800', fontVariant: ['tabular-nums'], marginLeft: 4 },
  cardMediaImageCanvas: { width: '100%', height: 260, backgroundColor: '#E5E5EA' },
  cardDetailsEnclosure: { padding: 14 },
  dishTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  dishHeaderName: { fontSize: 16, fontWeight: '700', width: '70%' },
  starDisplayCluster: { flexDirection: 'row' },
  flavorMatrixProfileBox: { padding: 10, borderRadius: 12, borderWidth: 1, marginBottom: 14 },
  flavorMatrixLabel: { fontSize: 9, fontWeight: '800', letterSpacing: 0.5, marginBottom: 4 },
  flavorValueString: { fontSize: 11, fontWeight: '700', letterSpacing: 0.2 },
  socialActionRowTriggerButton: { height: 40, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  socialActionTriggerText: { fontSize: 11, fontWeight: '700', letterSpacing: 0.3, marginLeft: 8 },
  floatingSubmissionActionButtonCircle: { position: 'absolute', bottom: 90, right: 20, width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 8, zIndex: 99 }
});
