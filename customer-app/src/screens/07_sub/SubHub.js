import React, { useContext, useMemo, useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, StatusBar, Dimensions, FlatList } from 'react-native';
import { AppContext } from '../../context/AppContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import propTypes from 'prop-types';

SubHub.propTypes = {
  navigation: propTypes.object.isRequired
};

const { width } = Dimensions.get('window');

const SUBSCRIPTION_PRODUCTS = [
  {
    id: 'sub_corp_lunch',
    title: 'Daily Corporate Lunch Package',
    description: 'Automated Monday-to-Friday programmatic mid-day nutrition matrix optimized for workplace productivity metrics.',
    price: 145.00,
    interval: 'WEEKLY',
    deliveriesCount: 5,
    tag: 'Enterprise'
  },
  {
    id: 'sub_fit_prep',
    title: 'Weekly Fitness Meal Prep Plans',
    description: 'Precision macronutrient-balanced fuel drops designed for systemic physical conditioning regimens.',
    price: 520.00,
    interval: 'MONTHLY',
    deliveriesCount: 20,
    tag: 'Performance'
  },
  {
    id: 'sub_gourmet_drop',
    title: 'Presidential Gastronomy Curations',
    description: 'Elite ultra-premium culinary provisions featuring luxury raw materials from certified global suppliers.',
    price: 1250.00,
    interval: 'MONTHLY',
    deliveriesCount: 12,
    tag: 'Luxury'
  }
];

export default function SubHub({ navigation }) {
  const { state, dispatch } = useContext(AppContext);
  const { activeTheme } = state;
  const [activeTab, setActiveTab] = useState('ALL');

  const theme = useMemo(() => {
    switch (activeTheme?.tier_level) {
      case 'PRESIDENTIAL':
        return {
          bg: '#000000',
          cardBg: 'rgba(20, 20, 20, 0.96)',
          textMain: '#FFFFFF',
          textMuted: '#A0A0A0',
          accent: '#D4AF37',
          accentGlow: 'rgba(212, 175, 55, 0.12)',
          border: '#2C2C2C',
          barStyle: 'light-content'
        };
      case 'PREMIUM':
      case 'ELITE':
      case 'GOLD':
        return {
          bg: '#0B0C10',
          cardBg: 'rgba(31, 40, 51, 0.94)',
          textMain: '#C5C6C7',
          textMuted: '#45A29E',
          accent: '#E50914',
          accentGlow: 'rgba(229, 9, 20, 0.12)',
          border: '#1F2833',
          barStyle: 'light-content'
        };
      case 'BASIC':
      default:
        return {
          bg: '#FFFFFF',
          cardBg: 'rgba(255, 255, 255, 0.94)',
          textMain: '#1A1A1A',
          textMuted: '#666666',
          accent: '#FF6B00',
          accentGlow: 'rgba(255, 107, 0, 0.08)',
          border: '#E0E0E0',
          barStyle: 'dark-content'
        };
    }
  }, [activeTheme]);

  const handleInitializeSubscription = (packageItem) => {
    dispatch({
      type: 'STAGE_SUBSCRIPTION_INTENT',
      payload: packageItem
    });
    navigation.navigate('ScheduleWheel', { packageId: packageItem.id });
  };

  const renderPackageItem = ({ item }) => (
    <View style={[styles.card, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
      <View style={styles.cardHeader}>
        <Text style={[styles.packageTitle, { color: theme.textMain }]}>{item.title}</Text>
        <View style={[styles.tagBadge, { backgroundColor: theme.accentGlow, borderColor: theme.accent }]}>
          <Text style={[styles.tagText, { color: theme.accent }]}>{item.tag}</Text>
        </View>
      </View>
      
      <Text style={[styles.packageDesc, { color: theme.textMuted }]}>{item.description}</Text>
      
      <View style={[styles.divider, { backgroundColor: theme.border }]} />
      
      <View style={styles.cardFooter}>
        <View>
          <Text style={[styles.priceLabel, { color: theme.textMuted }]}>Fulfillment Aggregate</Text>
          <Text style={[styles.priceValue, { color: theme.textMain }]}>
            ${item.price.toFixed(2)}<Text style={styles.intervalText}> / {item.interval}</Text>
          </Text>
        </View>
        
        <TouchableOpacity
          style={[styles.subscribeButton, { backgroundColor: theme.accent }]}
          onPress={() => handleInitializeSubscription(item)}
        >
          <Text style={styles.subscribeButtonText}>Configure Matrix</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={theme.barStyle} />
      
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <Text style={[styles.headerTitle, { color: theme.textMain }]}>Subscription Hub</Text>
        <Text style={[styles.headerSubtitle, { color: theme.textMuted }]}>
          Programmatic recurring meal logistics management panel
        </Text>
      </View>

      <View style={styles.tabBar}>
        {['ALL', 'ENTERPRISE', 'PERFORMANCE', 'LUXURY'].map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[
              styles.tabItem,
              activeTab === tab && { borderBottomColor: theme.accent }
            ]}
          >
            <Text style={[
              styles.tabText, 
              { color: activeTab === tab ? theme.accent : theme.textMuted }
            ]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={SUBSCRIPTION_PRODUCTS.filter(p => activeTab === 'ALL' || p.tag.toUpperCase() === activeTab)}
        keyExtractor={(item) => item.id}
        renderItem={renderPackageItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 12,
    marginTop: 4,
  },
  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  tabItem: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  listContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  packageTitle: {
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
    marginRight: 8,
  },
  tagBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    borderWidth: 0.5,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  packageDesc: {
    fontSize: 13,
    lineHeight: 18,
    marginTop: 8,
  },
  divider: {
    height: 1,
    vMargin: 12,
    marginVertical: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceLabel: {
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  priceValue: {
    fontSize: 18,
    fontWeight: '800',
  },
  intervalText: {
    fontSize: 12,
    fontWeight: '400',
  },
  subscribeButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  subscribeButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
