// src/screens/04_market/services.js [PART 1 OF 2]
// Corporate Services Matrix Dashboard and Pipeline Selection Hub

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StatusBar, StyleSheet } from 'react-native'; // FIXED: Added StyleSheet
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext';
import { useThemeStore } from '../../context/ThemeStore';
import propTypes from 'prop-types';
import { isFeatureVisible } from '../../constants/featureFlags';
import { openFeatureOrComingSoon } from '../../navigation/featureGate';

// Import high-contrast scaleable vector symbols for each distinct pipeline node
import { 
  Zap, 
  Calendar, 
  Layers, 
  Bot, 
  RefreshCw, 
  ChevronRight 
} from 'lucide-react-native';

export default function MarketServicesScreen({ navigation }) {
  const appCtx = useApp() || {};
  const themeStore = useThemeStore() || {};
  
  const currentTheme = themeStore.currentTheme || {
    surface: '#FFFFFF',
    border: '#E2E8F0',
    text: '#000000',
    muted: '#64748B',
    primary: '#D62246',
    background: '#FFFFFF'
  };
  const activeTier = themeStore.activeTier || 'STANDARD';
  const language = appCtx.language || 'en';

  // Configured data structure for the 5 marketplace pipelines
  const servicesRegistry = [
    {
      id: 'srv_immediate',
      icon: Zap,
      titleEn: 'Standard Immediate Orders',
      titleSw: 'Agizo la Sasa Hivi',
      descEn: 'On-demand local fulfillment loop for instant direct kitchen deliveries.',
      descSw: 'Chakula cha sasa hivi kinachoandaliwa na kufika haraka iwezekanavyo.',
      featureKey: 'customerMarketplace',
      targetRoute: 'HomeScreen',
      params: { initialMode: 'vertical' }
    },
    {
      id: 'srv_subscription',
      icon: RefreshCw,
      titleEn: 'Dietary Subscriptions (SubHub)',
      titleSw: 'Vipindi vya Chakula (SubHub)',
      descEn: 'Recurring meal distribution tracking system for automated nutritional routines.',
      descSw: 'Ratiba ya chakula inayojirudia yenyewe kwa ajili ya afya yako.',
      featureKey: 'subscriptionPlans',
      targetRoute: 'SubHubStack',
      params: {}
    },
    {
      id: 'srv_scheduled',
      icon: Calendar,
      titleEn: 'Advanced Scheduled Drops',
      titleSw: 'Ratiba ya Siku Zijazo',
      descEn: 'Future-dated timeline slot booking engine for verified coordinate events.',
      descSw: 'Weka oda mapema kwa ajili ya sherehe au vikao vya mbele.',
      featureKey: 'scheduledDelivery',
      targetRoute: 'UnifiedCart',
      params: { focusSection: 'SCHEDULED' }
    },
    {
      id: 'srv_corporate',
      icon: Layers,
      titleEn: 'Split Basket Corporate Matrix',
      titleSw: 'Kikapu cha Mashirika (Bulk)',
      descEn: 'Multi-vendor supply chain split processing designed for bulk industrial items.',
      descSw: 'Mifumo ya oda kubwa za mashirika inayotenganisha vyakula vya aina mbalimbali.',
      featureKey: 'corporateOrders',
      targetRoute: 'BulkStack',
      params: {}
    },
    {
      id: 'srv_ai_bundle',
      icon: Bot,
      titleEn: 'AI-Driven Smart Ordering Suite',
      titleSw: 'Uteuzi Mahiri wa AI',
      descEn: 'Algorithmic portfolio generator adding optimized budget items to your workspace.',
      descSw: 'Mfumo unaotumia akili mnemba kukuchagulia chakula bora kwa bei nafuu.',
      featureKey: 'aiRecommendations',
      targetRoute: 'AiStack',
      params: {}
    }
  ];

  const futureRegistry = [
    { id: 'future_wallet', titleEn: 'Customer Wallet', titleSw: 'Pochi ya Mteja', descEn: 'Store value, fast checkout, and future rewards settlement.', descSw: 'Hifadhi fedha kwa malipo ya haraka na zawadi zijazo.', featureKey: 'customerWallet' },
    { id: 'future_loyalty', titleEn: 'Loyalty Rewards', titleSw: 'Zawadi za Uaminifu', descEn: 'Earn points across orders and unlock member benefits.', descSw: 'Pata pointi kwa oda na ufungue faida za wanachama.', featureKey: 'loyaltyRewards' },
    { id: 'future_referral', titleEn: 'Referral Program', titleSw: 'Mpango wa Mialiko', descEn: 'Invite friends and earn incentives on successful joins.', descSw: 'Alika marafiki na upate motisha kwa usajili uliofanikiwa.', featureKey: 'referralProgram' },
    { id: 'future_community', titleEn: 'Community Feed', titleSw: 'Mtiririko wa Jamii', descEn: 'Share food stories, trends, and local recommendations.', descSw: 'Shiriki hadithi za chakula, mitindo, na mapendekezo ya eneo.', featureKey: 'communityFeed' },
    { id: 'future_premium', titleEn: 'Premium Membership', titleSw: 'Uanachama wa Premium', descEn: 'Unlock premium shipping and curated member perks.', descSw: 'Fungua usafirishaji wa premium na manufaa maalum.', featureKey: 'premiumMembership' },
    { id: 'future_promotions', titleEn: 'Smart Promotions', titleSw: 'Promos Mahiri', descEn: 'Personalized campaigns optimized by purchase behavior.', descSw: 'Kampeni binafsi zinazoboreshwa kwa tabia ya ununuzi.', featureKey: 'smartPromotions' },
    { id: 'future_giftcards', titleEn: 'Gift Cards', titleSw: 'Kadi za Zawadi', descEn: 'Send and redeem digital gift value across vendors.', descSw: 'Tuma na tumia thamani ya zawadi kidijitali kwa wauzaji.', featureKey: 'giftCards' },
    { id: 'future_analytics', titleEn: 'Analytics', titleSw: 'Uchanganuzi', descEn: 'Insights for customer behavior and platform health.', descSw: 'Taarifa za tabia ya wateja na afya ya jukwaa.', featureKey: 'analytics' },
    { id: 'future_vendor_finance', titleEn: 'Vendor Finance', titleSw: 'Fedha za Muuzaji', descEn: 'Payout insights, financing options, and risk overview.', descSw: 'Taarifa za malipo, ufadhili, na muhtasari wa hatari.', featureKey: 'vendorFinance' },
    { id: 'future_driver_incentives', titleEn: 'Driver Incentives', titleSw: 'Motisha za Dereva', descEn: 'Mission-based bonuses and weekly performance rewards.', descSw: 'Bonasi za misheni na zawadi za utendaji wa wiki.', featureKey: 'driverIncentives' },
    { id: 'future_bulk', titleEn: 'Bulk Ordering', titleSw: 'Oda kwa Wingi', descEn: 'Large coordinated ordering for events and teams.', descSw: 'Oda kubwa zilizoratibiwa kwa matukio na timu.', featureKey: 'bulkOrdering' },
    { id: 'future_adv_search', titleEn: 'Advanced Search', titleSw: 'Utafutaji wa Juu', descEn: 'Semantic and dietary-aware discovery filters.', descSw: 'Utafutaji wa kina unaojali mlo na mapendeleo.', featureKey: 'advancedSearch' },
    { id: 'future_warehouse', titleEn: 'Warehouse', titleSw: 'Ghala', descEn: 'Future inventory and stock orchestration workflows.', descSw: 'Mtiririko wa baadaye wa usimamizi wa hisa na ghala.', featureKey: 'warehouse' },
    { id: 'future_grocery', titleEn: 'Grocery', titleSw: 'Bidhaa za Dukani', descEn: 'Expansion into grocery and household essentials.', descSw: 'Upanuzi wa bidhaa za dukani na matumizi ya nyumbani.', featureKey: 'grocery' },
    { id: 'future_marketplace_expansion', titleEn: 'Marketplace Expansion', titleSw: 'Upanuzi wa Soko', descEn: 'Multi-vertical and multi-city commerce expansion.', descSw: 'Upanuzi wa biashara ya sekta nyingi na miji mingi.', featureKey: 'marketplaceExpansion' },
  ];

  const routeToPipelineNode = (service) => {
    openFeatureOrComingSoon(
      navigation,
      service.featureKey,
      service.targetRoute,
      service.params || {},
      {
        featureName: language === 'sw' ? service.titleSw : service.titleEn,
        description: language === 'sw' ? service.descSw : service.descEn,
      }
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: currentTheme.background }]} edges={['top', 'left', 'right']}>
      <StatusBar barStyle={currentTheme.background === '#FFFFFF' ? 'dark-content' : 'light-content'} backgroundColor={currentTheme.background} />
      
      {/* Structural Corporate Title Header */}
      <View style={[styles.headerBlock, { borderBottomColor: currentTheme.border }]}>
        <Text style={[styles.supertitleText, { color: currentTheme.muted }]}>Ecosystem Channels</Text>
        <Text style={[styles.headlineText, { color: currentTheme.text }]}>Marketplace Services</Text>
        <View style={[styles.tierIndicatorTag, { backgroundColor: currentTheme.primary }]}>
          <Text style={styles.tierIndicatorText}>{activeTier} ACCOUNT STATUS</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollPadding}>
        {servicesRegistry.filter((service) => isFeatureVisible(service.featureKey)).map((service) => {
          const RenderIcon = service.icon;
          const displayTitle = language === 'sw' ? service.titleSw : service.titleEn;
          const displayDesc = language === 'sw' ? service.descSw : service.descEn;

          return (
            <TouchableOpacity 
              key={service.id} 
              activeOpacity={0.85}
              style={[styles.serviceRowCard, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}
              onPress={() => routeToPipelineNode(service)}
            >
              <View style={[styles.iconHousingCircle, { backgroundColor: currentTheme.background, borderColor: currentTheme.border }]}>
                <RenderIcon size={20} color={currentTheme.primary} strokeWidth={2} />
              </View>
              
              <View style={styles.textPayloadSegment}>
                <Text style={[styles.serviceTitleText, { color: currentTheme.text }]}>{displayTitle}</Text>
                <Text style={[styles.serviceDescriptionText, { color: currentTheme.muted }]}>{displayDesc}</Text>
              </View>

              <ChevronRight size={16} color={currentTheme.muted} strokeWidth={2} />
            </TouchableOpacity>
          );
        })}

        <Text style={[styles.futureSectionTitle, { color: currentTheme.muted }]}>Coming Soon Ecosystem</Text>

        {futureRegistry.filter((feature) => isFeatureVisible(feature.featureKey)).map((feature) => {
          const displayTitle = language === 'sw' ? feature.titleSw : feature.titleEn;
          const displayDesc = language === 'sw' ? feature.descSw : feature.descEn;

          return (
            <TouchableOpacity
              key={feature.id}
              activeOpacity={0.85}
              style={[styles.serviceRowCard, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}
              onPress={() => openFeatureOrComingSoon(
                navigation,
                feature.featureKey,
                'ComingSoon',
                {},
                { featureName: displayTitle, description: displayDesc }
              )}
            >
              <View style={[styles.iconHousingCircle, { backgroundColor: currentTheme.background, borderColor: currentTheme.border }]}>
                <Bot size={20} color={currentTheme.primary} strokeWidth={2} />
              </View>

              <View style={styles.textPayloadSegment}>
                <Text style={[styles.serviceTitleText, { color: currentTheme.text }]}>{displayTitle}</Text>
                <Text style={[styles.serviceDescriptionText, { color: currentTheme.muted }]}>{displayDesc}</Text>
              </View>

              <Text style={[styles.comingSoonTag, { color: currentTheme.primary }]}>Coming Soon</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

MarketServicesScreen.propTypes = {
  navigation: propTypes.shape({
    navigate: propTypes.func.isRequired
  }).isRequired,
};

// src/screens/04_market/services.js [PART 2 OF 2]
const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollPadding: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 60 },
  headerBlock: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 16, borderBottomWidth: 1 },
  supertitleText: { fontSize: 10, fontWeight: '800', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 4 },
  headlineText: { fontSize: 24, fontWeight: 'bold', letterSpacing: -0.5, marginBottom: 8 },
  tierIndicatorTag: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  tierIndicatorText: { color: '#FFFFFF', fontSize: 9, fontWeight: '800', letterSpacing: 0.5 },
  futureSectionTitle: { fontSize: 11, fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase', marginTop: 6, marginBottom: 10 },
  serviceRowCard: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 14, elevation: 2, shadowColor: '#000000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 4 },
  iconHousingCircle: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  textPayloadSegment: { flex: 1, marginLeft: 14, paddingRight: 8 },
  serviceTitleText: { fontSize: 14, fontWeight: '700', marginBottom: 3 },
  serviceDescriptionText: { fontSize: 12, lineHeight: 16, fontWeight: '400' },
  comingSoonTag: { fontSize: 10, fontWeight: '800', letterSpacing: 0.5, textTransform: 'uppercase' }
});
