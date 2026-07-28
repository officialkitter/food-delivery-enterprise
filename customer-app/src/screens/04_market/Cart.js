// src/screens/04_market/Cart.js [PART 1 OF 2]
import React, { useRef, useEffect, useMemo } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  StatusBar, 
  Dimensions, 
  Platform, 
  Animated 
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext'; 
import { useThemeStore } from '../../context/ThemeStore'; 
import PropTypes from 'prop-types';
import { Trash2, Minus, Plus, ShieldAlert, ArrowRight } from 'lucide-react-native';
import { BUZA_THEMES } from '../../constants/Themes';

const { width } = Dimensions.get('window');

export function CartLineItem({ item, theme, onUpdateCount, onRemove, formatPrice }) {
  const rowFade = useRef(new Animated.Value(0)).current;
  const rowScale = useRef(new Animated.Value(0.96)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(rowFade, { toValue: 1, duration: 350, useNativeDriver: true }),
      Animated.timing(rowScale, { toValue: 1, duration: 350, useNativeDriver: true })
    ]).start();
  }, []);

  const targetItemUuid = item.cart_item_uuid || item.id;

  const triggerRemovalSequence = () => {
    Animated.parallel([
      Animated.timing(rowFade, { toValue: 0, duration: 250, useNativeDriver: true }),
      Animated.timing(rowScale, { toValue: 0.92, duration: 250, useNativeDriver: true })
    ]).start(() => onRemove(targetItemUuid));
  };

  const currentCount = item.quantity || item.quantitative_count || 1;
  const calculatedSubtotal = formatPrice((item.price || 0) * currentCount);

  return (
    <Animated.View style={[itemStyles.cardWrapper, { backgroundColor: theme.surface, borderColor: theme.border, opacity: rowFade, transform: [{ scale: rowScale }] }]}> 
      <View style={itemStyles.itemDetails}>
        <View style={[itemStyles.badgePill, { backgroundColor: theme.accentMuted }]}> 
          <Text style={[itemStyles.badgeText, { color: theme.accent }]}>ORDER</Text>
        </View>
        <Text style={[itemStyles.titleText, { color: theme.textPrimary }]}>{item.name}</Text>
        {item.vendorName ? (
          <Text style={[itemStyles.vendorText, { color: theme.textSecondary }]}>{item.vendorName}</Text>
        ) : null}
        {item.selectedAdditions?.map((mod, idx) => (
          <Text key={mod.id || idx} style={[itemStyles.modificationText, { color: theme.accent }]}>+ {mod.nameEn || mod.name || ''}</Text>
        ))}
        <Text style={[itemStyles.priceStamp, { color: theme.textSecondary }]}>Unit {formatPrice(item.price)}</Text>
      </View>

      <View style={itemStyles.actionController}>
        <Text style={[itemStyles.totalOutput, { color: theme.textPrimary }]}>{calculatedSubtotal}</Text>
        
        <View style={[itemStyles.counterTrack, { borderColor: theme.border, backgroundColor: theme.background }]}> 
          <TouchableOpacity activeOpacity={0.8} style={itemStyles.counterTrigger} onPress={() => onUpdateCount(targetItemUuid, Math.max(0, currentCount - 1))}>
            <Minus size={10} color={theme.textSecondary} strokeWidth={3} />
          </TouchableOpacity>
          <Text style={[itemStyles.counterValue, { color: theme.textPrimary }]}>{currentCount}</Text>
          <TouchableOpacity activeOpacity={0.8} style={itemStyles.counterTrigger} onPress={() => onUpdateCount(targetItemUuid, currentCount + 1)}>
            <Plus size={10} color={theme.textSecondary} strokeWidth={3} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity activeOpacity={0.8} style={[itemStyles.dismissAction, { backgroundColor: theme.accentMuted }]} onPress={triggerRemovalSequence}>
          <Trash2 size={11} color={theme.accent} style={{ marginRight: 4 }} />
          <Text style={[itemStyles.dismissActionText, { color: theme.accent }]}>Remove</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

CartLineItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    cart_item_uuid: PropTypes.string,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    quantity: PropTypes.number,
    quantitative_count: PropTypes.number,
    selectedAdditions: PropTypes.arrayOf(PropTypes.shape({
      id: PropTypes.string,
      nameEn: PropTypes.string,
      nameSw: PropTypes.string
    }))
  }).isRequired,
  theme: PropTypes.object.isRequired,
  onUpdateCount: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
  formatPrice: PropTypes.func.isRequired
};

export default function Cart({ navigation }) {
  const insets = useSafeAreaInsets();
  const appCtx = useApp() || {};
  const coreCartItems = appCtx.cart || [];
  
  const handleUpdateQuantity = appCtx.updateCartQuantity || appCtx.handleUpdateQuantity || (() => {});
  const removeFromCart = appCtx.removeFromCartUniversal || (() => {});
  const formatPrice = appCtx.formatPrice || ((p) => `${p || 0}`);
  const isAuthenticated = appCtx.isAuthenticated ?? true;

  const themeStore = useThemeStore() || {};
  const activeTier = themeStore.activeTier || 'BASIC';
  const baseTheme = themeStore.currentTheme || BUZA_THEMES[activeTier]?.light || BUZA_THEMES.BASIC.light;
  const currentTheme = {
    background: baseTheme.background || '#FFFFFF',
    surface: baseTheme.surface || '#F8F9FA',
    surfaceElevated: baseTheme.surface || '#FFFFFF',
    border: baseTheme.border || '#E2E2E2',
    borderActive: baseTheme.primary || '#FF6B00',
    textPrimary: baseTheme.text || '#111210',
    textSecondary: baseTheme.muted || '#888888',
    accent: baseTheme.primary || '#FF6B00',
    accentMuted: baseTheme.activeCapsuleBg || 'rgba(255, 107, 0, 0.08)',
    statusBar: baseTheme.statusBar || 'dark-content',
  };

  const partitionedMatrix = useMemo(() => {
    const defaultStructure = {
      STANDARD: { label: 'Standard Immediate Orders', clusters: {} },
      SUBSCRIPTION: { label: 'Dietary Subscriptions (SubHub)', clusters: {} },
      SCHEDULED: { label: 'Advanced Scheduled Drops', clusters: {} }
    };

    coreCartItems.forEach(item => {
      const incomingType = (item.type || item.orderType || 'STANDARD').toUpperCase();
      const targetType = defaultStructure[incomingType] ? incomingType : 'STANDARD';
      const clusterId = item.vendorId || item.vendor_cluster || 'global_merchant';
      const vendorLabel = item.vendorName || item.vendor_name || 'Global Merchant Node';

      if (!defaultStructure[targetType].clusters[clusterId]) {
        defaultStructure[targetType].clusters[clusterId] = { vendorName: vendorLabel, items: [] };
      }
      defaultStructure[targetType].clusters[clusterId].items.push(item);
    });

    return defaultStructure;
  }, [coreCartItems]);

  const computeSectionTotal = (clusters) => {
    let sectionSum = 0;
    Object.keys(clusters).forEach(clusterId => {
      clusters[clusterId].items.forEach(item => {
        const count = item.quantity || item.quantitative_count || 1;
        sectionSum += (item.price || 0) * count;
      });
    });
    return sectionSum;
  };
// src/screens/04_market/Cart.js [PART 2 OF 2]
  const hasItemsInWorkspace = coreCartItems.length > 0;
  const calculateGrandTotal = () => {
    return coreCartItems.reduce((total, item) => {
      const count = item.quantity || item.quantitative_count || 1;
      return total + ((item.price || 0) * count);
    }, 0);
  };

  const handlePipelineExecution = () => {
    if (!isAuthenticated) {
      navigation.navigate('GuestRestrict');
    } else {
      navigation.navigate('SubHubStack', {
        screen: 'CheckoutPanel',
        params: {
          rawDataset: coreCartItems,
          computedTotal: calculateGrandTotal()
        }
      });
    }
  };

  return (
    <View style={[layoutStyles.viewportContainer, { backgroundColor: currentTheme.background }]}>
      <StatusBar barStyle={currentTheme.statusBar} backgroundColor={currentTheme.background} />
      
      <View style={[layoutStyles.headerBar, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}>
        <Text style={[layoutStyles.headerHeadline, { color: currentTheme.textPrimary }]}>Unified Checkout Engine</Text>
        <View style={[layoutStyles.tierBadge, { backgroundColor: currentTheme.accentMuted, borderColor: currentTheme.borderActive }]}>
          <Text style={[layoutStyles.tierBadgeText, { color: currentTheme.accent }]}>{activeTier} PIPELINE</Text>
        </View>
      </View>

      {hasItemsInWorkspace ? (
        <View style={{ flex: 1 }}>
          <ScrollView style={layoutStyles.scrollViewport} contentContainerStyle={layoutStyles.contentWrapper} showsVerticalScrollIndicator={false}>
            {Object.keys(partitionedMatrix).map(fulfillmentKey => {
              const partition = partitionedMatrix[fulfillmentKey];
              const clusterKeys = Object.keys(partition.clusters);
              if (clusterKeys.length === 0) return null;

              const sectionTotal = computeSectionTotal(partition.clusters);

              return (
                <View key={fulfillmentKey} style={layoutStyles.fulfillmentSection}>
                  <View style={[layoutStyles.fulfillmentHeader, { borderBottomColor: currentTheme.border }]}>
                    <Text style={[layoutStyles.fulfillmentTitle, { color: currentTheme.textPrimary }]}>{partition.label}</Text>
                    <Text style={[layoutStyles.fulfillmentTotal, { color: currentTheme.accent }]}>{formatPrice(sectionTotal)}</Text>
                  </View>

                  {clusterKeys.map(clusterId => {
                    const cluster = partition.clusters[clusterId];
                    return (
                      <View key={clusterId} style={[layoutStyles.clusterContainer, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}>
                        <View style={[layoutStyles.clusterHeaderBar, { backgroundColor: currentTheme.surfaceElevated, borderBottomColor: currentTheme.border }]}>
                          <Text style={[layoutStyles.clusterHeaderText, { color: currentTheme.textSecondary }]}>{cluster.vendorName}</Text>
                        </View>
                        {cluster.items.map(lineItem => (
                          <CartLineItem 
                            key={lineItem.cart_item_uuid || `${lineItem.id}-${lineItem.orderType}`}
                            item={lineItem}
                            theme={currentTheme}
                            onUpdateCount={handleUpdateQuantity}
                            onRemove={removeFromCart}
                            formatPrice={formatPrice}
                          />
                        ))}
                      </View>
                    );
                  })}
                </View>
              );
            })}
          </ScrollView>

          <View style={[footerStyles.footerFixedContainer, { backgroundColor: currentTheme.surface, borderTopColor: currentTheme.border, paddingBottom: Platform.OS === 'ios' ? Math.max(insets.bottom, 20) : 20 }]}>
            <View style={footerStyles.pricingSummaryRow}>
              <View>
                <Text style={[footerStyles.summaryLabel, { color: currentTheme.textSecondary }]}>Aggregate Gross Total</Text>
                <Text style={[footerStyles.itemCountLabel, { color: currentTheme.textSecondary }]}>{coreCartItems.length} systems configured</Text>
              </View>
              <Text style={[footerStyles.grandPriceOutput, { color: currentTheme.accent }]}>{formatPrice(calculateGrandTotal())}</Text>
            </View>

            <TouchableOpacity style={[footerStyles.executionButton, { backgroundColor: currentTheme.accent }]} activeOpacity={0.8} onPress={handlePipelineExecution}>
              <Text style={[footerStyles.executionButtonText, { color: currentTheme.background }]}>Proceed to Verification</Text>
              <ArrowRight size={14} color={currentTheme.background} strokeWidth={2.5} style={{ marginLeft: 6 }} />
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={layoutStyles.emptyStateBox}>
          <ShieldAlert size={44} color={currentTheme.textSecondary} strokeWidth={1.5} />
          <Text style={[layoutStyles.emptyStateMessage, { color: currentTheme.textPrimary }]}>No active configurations</Text>
          <Text style={[layoutStyles.emptyStateSub, { color: currentTheme.textSecondary }]}>Your enterprise workspace database is currently clear of item streams.</Text>
        </View>
      )}
    </View>
  );
}

Cart.propTypes = {
  navigation: PropTypes.shape({
    navigate: PropTypes.func.isRequired
  }).isRequired
};

// src/screens/04_market/Cart.js [PART 3 OF 3]
const itemStyles = StyleSheet.create({
  cardWrapper: {
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 12,
    marginBottom: 10,
  },
  itemDetails: { flex: 1, paddingRight: 12 },
  badgePill: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999, marginBottom: 8 },
  badgeText: { fontSize: 9, fontWeight: '800', letterSpacing: 0.8 },
  titleText: { fontSize: 14, fontWeight: '700', letterSpacing: -0.2 },
  vendorText: { fontSize: 11, marginTop: 2 },
  modificationText: { fontSize: 11, fontWeight: '500', marginTop: 2 },
  priceStamp: { fontSize: 11, marginTop: 4 },
  actionController: { alignItems: 'flex-end', minWidth: 132 },
  totalOutput: { fontSize: 14, fontWeight: '800' },
  counterTrack: { flexDirection: 'row', alignItems: 'center', height: 34, borderRadius: 999, borderWidth: 1, marginTop: 8, overflow: 'hidden' },
  counterTrigger: { width: 36, height: '100%', alignItems: 'center', justifyContent: 'center' },
  counterValue: { paddingHorizontal: 8, fontSize: 12, fontWeight: '700', textAlign: 'center', minWidth: 24 },
  dismissAction: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 5, borderRadius: 999, marginTop: 8 },
  dismissActionText: { fontSize: 9, fontWeight: '700', textTransform: 'uppercase' }
});

const layoutStyles = StyleSheet.create({
  viewportContainer: { flex: 1 },
  headerBar: { paddingHorizontal: 16, height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1 },
  headerHeadline: { fontSize: 16, fontWeight: '700', letterSpacing: -0.3 },
  tierBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 4, borderWidth: 1 },
  tierBadgeText: { fontSize: 9, fontWeight: '700' },
  scrollViewport: { flex: 1 },
  contentWrapper: { paddingTop: 12, paddingBottom: 110 },
  fulfillmentSection: { marginBottom: 20 },
  fulfillmentHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingBottom: 8, borderBottomWidth: 1, marginBottom: 10 },
  fulfillmentTitle: { fontSize: 12, fontWeight: '700', letterSpacing: 0.5, textTransform: 'uppercase' },
  fulfillmentTotal: { fontSize: 12, fontWeight: '700' },
  clusterContainer: { marginHorizontal: 12, borderRadius: 14, borderWidth: 1, overflow: 'hidden', marginBottom: 12 },
  clusterHeaderBar: { paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: 1 },
  clusterHeaderText: { fontSize: 12, fontWeight: '600' },
  emptyStateBox: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  emptyStateMessage: { fontSize: 16, fontWeight: '700', marginTop: 14 },
  emptyStateSub: { fontSize: 12, lineHeight: 18, textAlign: 'center', marginTop: 6 }
});

const footerStyles = StyleSheet.create({
  footerFixedContainer: { position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: 16, paddingTop: 12, borderTopWidth: 1 },
  pricingSummaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  summaryLabel: { fontSize: 12, fontWeight: '600' },
  itemCountLabel: { fontSize: 11, marginTop: 2 },
  grandPriceOutput: { fontSize: 18, fontWeight: '800' },
  executionButton: { height: 48, borderRadius: 999, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  executionButtonText: { fontSize: 14, fontWeight: '700' }
});
