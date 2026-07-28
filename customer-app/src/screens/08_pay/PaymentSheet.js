// src/screens/08_pay/PaymentSheet.js
import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeStore } from '../../context/ThemeStore';
import { useApp } from '../../context/AppContext';
import { CustomIcon } from '../../components/CustomIcon';

export default function PaymentSheet({ navigation }) {
  const insets = useSafeAreaInsets();
  const { currentTheme } = useThemeStore();
  const { language, formatPrice, cart } = useApp();
  const [selectedMethod, setSelectedMethod] = useState('card_saved');

  const lang = language === 'sw' ? 'sw' : 'en';

  // Calculate cart balances to update total indicators
  const baseOrderSum = cart.reduce((acc, curr) => acc + (curr.configuredPrice || curr.price || 12000), 0);
  const localServiceSurcharge = baseOrderSum > 0 ? 2500 : 0;
  const transactionTotalAmount = baseOrderSum + localServiceSurcharge;

  const handleTransactionExecution = () => {
    if (selectedMethod.startsWith('mobile_')) {
      // Route dynamically into specialized network handlers based on choice
      const routeMap = {
        mobile_mpesa: 'MpesaGateway',
        mobile_airtel: 'AirtelGateway',
        mobile_tigo: 'TigoGateway',
      };
      navigation.navigate(routeMap[selectedMethod]);
    } else {
      Alert.alert(
        lang === 'en' ? 'Processing Payment' : 'Kuchakata Malipo',
        lang === 'en' ? 'Contacting secure banking node via token authorization vectors...' : 'Kuwasiliana na nodi ya benki...'
      );
    }
  };

  return (
    <View style={[styles.canvas, { backgroundColor: currentTheme.background, paddingTop: insets.top }]}>
      {/* Navigation Header bar */}
      <View style={[styles.headerBar, { borderBottomColor: currentTheme.border }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <CustomIcon name="close" size={20} color={currentTheme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: currentTheme.text }]}>
          {lang === 'en' ? 'SECURE TRANSACTION VAULT' : 'LANGO SALAMA LA MALIPO'}
        </Text>
        <View style={styles.backButton} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollPadding}>
        {/* Ledger Breakdown Block */}
        <View style={[styles.ledgerSummary, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}>
          <Text style={[styles.summaryTitle, { color: currentTheme.muted }]}>{lang === 'en' ? 'TRANSACTION TOTAL' : 'JUMLA YA MALIPO'}</Text>
          <Text style={[styles.summaryPrice, { color: currentTheme.text }]}>{formatPrice(transactionTotalAmount)}</Text>
          <Text style={[styles.summaryMeta, { color: currentTheme.muted }]}>
            {lang === 'en' ? `Includes ${formatPrice(localServiceSurcharge)} logistics surcharge corridor fee.` : `Inajumuisha ${formatPrice(localServiceSurcharge)} gharama za usafirishaji.`}
          </Text>
        </View>

        <Text style={[styles.sectionTitle, { color: currentTheme.text }]}>
          {lang === 'en' ? 'CREDIT / DEBIT CARDS' : 'KADI YA BENKI'}
        </Text>

        {/* Tokenized Card Selector Node */}
        <TouchableOpacity 
          style={[styles.paymentMethodCard, { backgroundColor: currentTheme.surface, borderColor: selectedMethod === 'card_saved' ? currentTheme.primary : currentTheme.border }]}
          onPress={() => setSelectedMethod('card_saved')}
        >
          <View style={styles.leftMethodBlock}>
            <View style={[styles.checkboxCircle, { borderColor: selectedMethod === 'card_saved' ? currentTheme.primary : currentTheme.border, backgroundColor: selectedMethod === 'card_saved' ? currentTheme.primary : 'transparent' }]} />
            <Text style={[styles.methodLabel, { color: currentTheme.text }]}>Buza Vault Tokenized Visa (•••• 4921)</Text>
          </View>
        </TouchableOpacity>

        <Text style={[styles.sectionTitle, { color: currentTheme.text }]}>
          {lang === 'en' ? 'LOCAL MOBILE MONEY NETWORKS' : 'MTANDAO WA PESA YA SIMU'}
        </Text>

        {/* Mobile Money Selectors */}
        {[
          { id: 'mobile_mpesa', label: 'Vodacom M-Pesa STK Push Direct' },
          { id: 'mobile_airtel', label: 'Airtel Money Instant API Gateway' },
          { id: 'mobile_tigo', label: 'Tigo Pesa Secure Express Node' }
        ].map((network) => {
          const isNetworkSelected = selectedMethod === network.id;
          return (
            <TouchableOpacity 
              key={network.id}
              style={[styles.paymentMethodCard, { backgroundColor: currentTheme.surface, borderColor: isNetworkSelected ? currentTheme.primary : currentTheme.border }]}
              onPress={() => setSelectedMethod(network.id)}
            >
              <View style={styles.leftMethodBlock}>
                <View style={[styles.checkboxCircle, { borderColor: isNetworkSelected ? currentTheme.primary : currentTheme.border, backgroundColor: isNetworkSelected ? currentTheme.primary : 'transparent' }]} />
                <Text style={[styles.methodLabel, { color: currentTheme.text }]}>{network.label}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Persistent Execution Footer Container Bar */}
      <View style={[styles.footerContainer, { backgroundColor: currentTheme.glassBackground, borderTopColor: currentTheme.border, paddingBottom: Math.max(insets.bottom, 16) }]}>
        <TouchableOpacity 
          style={[styles.checkoutExecutionButton, { backgroundColor: currentTheme.primary }]}
          onPress={handleTransactionExecution}
        >
          <Text style={[styles.checkoutText, { color: currentTheme.background }]}>
            {lang === 'en' ? 'AUTHORIZE SECURE DISPATCH' : 'THIBITISHA NA LIPA SASA'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: { flex: 1 },
  headerBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: 56, paddingHorizontal: 16, borderBottomWidth: 1 },
  backButton: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 13, fontWeight: '800', letterSpacing: 0.5 },
  scrollPadding: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 120 },
  ledgerSummary: { padding: 20, borderRadius: 16, borderWidth: 1, alignItems: 'center', marginBottom: 24 },
  summaryTitle: { fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  summaryPrice: { fontSize: 28, fontWeight: 'bold', marginVertical: 4 },
  summaryMeta: { fontSize: 11, textAlign: 'center' },
  sectionTitle: { fontSize: 11, fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12, paddingHorizontal: 4 },
  paymentMethodCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 16, borderWidth: 1, marginBottom: 12 },
  leftMethodBlock: { flexDirection: 'row', alignItems: 'center' },
  checkboxCircle: { width: 16, height: 16, borderRadius: 8, borderWidth: 2, marginRight: 12 },
  methodLabel: { fontSize: 14, fontWeight: '600' },
  footerContainer: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 84, borderTopWidth: 1, paddingHorizontal: 24, justifyContent: 'center' },
  checkoutExecutionButton: { width: '100%', height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  checkoutText: { fontSize: 12, fontWeight: '700', letterSpacing: 0.8 }
});
