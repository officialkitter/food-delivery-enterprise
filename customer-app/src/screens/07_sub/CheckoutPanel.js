import React, { useContext, useMemo, useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, StatusBar, Dimensions, Animated, ActivityIndicator } from 'react-native';
import { AppContext } from '../../context/AppContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import propTypes from 'prop-types';
CheckoutPanel.propTypes = {
  navigation: propTypes.object.isRequired,
  route: propTypes.object
};

const { width, height } = Dimensions.get('window');

export default function CheckoutPanel({ navigation, route }) {
  const { state, dispatch } = useContext(AppContext);
  const { activeTheme } = state;

  // Local calculation and processing flags
  const [isSubmitting, setIsSubmitting] = useState(false);
  const scrollY = useMemo(() => new Animated.Value(0), []);

  // Structural theme configuration mappings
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
          textMuted: '#66FCF1',
          accent: '#E50914',
          accentGlow: 'rgba(229, 9, 20, 0.12)',
          border: '#45A29E',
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

  // Extract basket splits from state
  const cartItems = state?.cart?.items || [];
  const appliedPromo = state?.cart?.appliedPromo || null;

  // Financial distribution equations
  const computation = useMemo(() => {
    let baseTotal = 0;
    let subscriptionTotal = 0;
    let scheduledTotal = 0;

    cartItems.forEach(item => {
      const itemCost = (item.price || 0) * (item.quantity || 1);
      if (item.type === 'Subscription') {
        subscriptionTotal += itemCost;
      } else if (item.type === 'Scheduled') {
        scheduledTotal += itemCost;
      } else {
        baseTotal += itemCost;
      }
    });

    const subTotal = baseTotal + subscriptionTotal + scheduledTotal;
    const serviceSurcharge = subTotal > 0 ? 4.50 : 0.00;
    const deliveryBoundaryFee = subTotal > 0 ? 2.99 : 0.00;
    
    let discount = 0;
    if (appliedPromo) {
      discount = appliedPromo.type === 'PERCENT' 
        ? subTotal * (appliedPromo.value / 100) 
        : appliedPromo.value;
    }

    const finalGrandTotal = Math.max(0, (subTotal + serviceSurcharge + deliveryBoundaryFee) - discount);

    return {
      subTotal: subTotal.toFixed(2),
      serviceSurcharge: serviceSurcharge.toFixed(2),
      deliveryBoundaryFee: deliveryBoundaryFee.toFixed(2),
      discount: discount.toFixed(2),
      finalGrandTotal: finalGrandTotal.toFixed(2)
    };
  }, [cartItems, appliedPromo]);

  const handleExecutePayment = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    
    // Simulating transactional clearing pipeline
    setTimeout(() => {
      setIsSubmitting(false);
      dispatch({ type: 'CLEAR_ACTIVE_cart' });
      navigation.navigate('LogisticNavigator', { screen: 'TrackingDashboard' });
    }, 2000);
  };

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={theme.barStyle} />
      
      {/* Header View */}
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <Text style={[styles.backText, { color: theme.accent }]}>Back</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.textMain }]}>Secure Checkout</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        {/* Dynamic Tier Indicator */}
        <View style={[styles.tierBadge, { backgroundColor: theme.accentGlow, borderColor: theme.accent }]}>
          <Text style={[styles.tierBadgeText, { color: theme.accent }]}>
            {activeTheme?.tier_level || 'BASIC'} ACCOUNT ROUTING
          </Text>
        </View>

        {/* Part 2 injects structural card nodes and summary arrays here */}
        {/* Itemized Category Buckets */}
        <Text style={[styles.sectionHeading, { color: theme.textMain }]}>Fulfillment Splits</Text>
        
        {cartItems.length === 0 ? (
          <View style={[styles.emptyContainer, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            <Text style={[styles.emptyText, { color: theme.textMuted }]}>No items staged for clearing.</Text>
          </View>
        ) : (
          cartItems.map((item, index) => (
            <View 
              key={item.id || index} 
              style={[styles.itemCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}
            >
              <View style={styles.itemRow}>
                <Text style={[styles.itemName, { color: theme.textMain }]}>{item.name}</Text>
                <Text style={[styles.itemPrice, { color: theme.textMain }]}>
                  ${((item.price || 0) * (item.quantity || 1)).toFixed(2)}
                </Text>
              </View>
              <View style={styles.metaRow}>
                <Text style={[styles.itemTypeTag, { color: theme.accent }]}>{item.type || 'Standard'}</Text>
                <Text style={[styles.itemQuantity, { color: theme.textMuted }]}>Qty: {item.quantity || 1}</Text>
              </View>
            </View>
          ))
        )}

        {/* Transactional Fee Matrices */}
        <Text style={[styles.sectionHeading, { color: theme.textMain }]}>Cost Breakdown</Text>
        <View style={[styles.breakdownCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          <View style={styles.breakdownRow}>
            <Text style={[styles.breakdownLabel, { color: theme.textMuted }]}>Subtotal</Text>
            <Text style={[styles.breakdownValue, { color: theme.textMain }]}>${computation.subTotal}</Text>
          </View>

          <View style={styles.breakdownRow}>
            <Text style={[styles.breakdownLabel, { color: theme.textMuted }]}>Local Service Surcharge</Text>
            <Text style={[styles.breakdownValue, { color: theme.textMain }]}>${computation.serviceSurcharge}</Text>
          </View>

          <View style={styles.breakdownRow}>
            <Text style={[styles.breakdownLabel, { color: theme.textMuted }]}>Delivery Boundary Fee</Text>
            <Text style={[styles.breakdownValue, { color: theme.textMain }]}>${computation.deliveryBoundaryFee}</Text>
          </View>

          {appliedPromo && (
            <View style={styles.breakdownRow}>
              <Text style={[styles.breakdownLabel, { color: theme.accent }]}>Promo Applied ({appliedPromo.code})</Text>
              <Text style={[styles.breakdownValue, { color: theme.accent }]}>-${computation.discount}</Text>
            </View>
          )}

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <View style={styles.breakdownRow}>
            <Text style={[styles.grandTotalLabel, { color: theme.textMain }]}>Grand Total</Text>
            <Text style={[styles.grandTotalValue, { color: theme.accent }]}>${computation.finalGrandTotal}</Text>
          </View>
        </View>

        {/* Promo Code Shortcut Field */}
        <TouchableOpacity
          style={[styles.promoTrigger, { borderColor: theme.border, backgroundColor: theme.cardBg }]}
          onPress={() => navigation.navigate('PromoApply')}
        >
          <Text style={[styles.promoTriggerText, { color: theme.textMain }]}>
            {appliedPromo ? 'Modify Applied Voucher' : 'Apply Promotional Discount Code'}
          </Text>
          <Text style={[styles.promoArrow, { color: theme.accent }]}>→</Text>
        </TouchableOpacity>

        {/* Action Clearance Interface */}
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: theme.accent }]}
          onPress={handleExecutePayment}
          disabled={isSubmitting || cartItems.length === 0}
        >
          {isSubmitting ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Text style={styles.actionButtonText}>Authorize Cloud Transaction</Text>
          )}
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  backButton: {
    width: 60,
  },
  backText: {
    fontSize: 16,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    flex: 1,
  },
  headerSpacer: {
    width: 60,
  },
  scrollContainer: {
    padding: 16,
    paddingBottom: 100,
  },
  tierBadge: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 24,
  },
  tierBadgeText: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },
  sectionHeading: {
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
    marginTop: 8,
  },
  emptyContainer: {
    padding: 24,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 14,
  },
  itemCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 10,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '700',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  itemTypeTag: {
    fontSize: 12,
    fontWeight: '600',
  },
  itemQuantity: {
    fontSize: 12,
  },
  breakdownCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 20,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  breakdownLabel: {
    fontSize: 14,
  },
  breakdownValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    marginVertical: 12,
  },
  grandTotalLabel: {
    fontSize: 16,
    fontWeight: '700',
  },
  grandTotalValue: {
    fontSize: 20,
    fontWeight: '900',
  },
  promoTrigger: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 32,
  },
  promoTriggerText: {
    fontSize: 14,
    fontWeight: '500',
  },
  promoArrow: {
    fontSize: 16,
    fontWeight: '700',
  },
  actionButton: {
    height: 54,
    borderRadius: 27,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
