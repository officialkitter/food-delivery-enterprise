import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppConstants } from '../../context/AppContext';
import propTypes from 'prop-types';
SurchargeView.propTypes = {
  route: propTypes.object.isRequired,
  navigation: propTypes.object.isRequired,
};

export default function SurchargeView({ navigation, route }) {
  const { activeTheme } = useAppConstants();
  const baseAmount = route?.params?.amount || 24500;
  
  const surchargeFee = 3500;
  const totalAmount = baseAmount + surchargeFee;

  return (
    <View style={[styles.container, { backgroundColor: activeTheme.backgroundColor }]}>
      <View style={[styles.breakdownBox, { borderColor: 'rgba(255, 255, 255, 0.08)' }]}>
        <Text style={[styles.header, { color: activeTheme.textColor }]}>Cash-On-Delivery Surcharge Audit</Text>
        
        <View style={styles.lineItem}>
          <Text style={styles.textLabel}>Basket Base Total</Text>
          <Text style={[styles.textValue, { color: activeTheme.textColor }]}>{baseAmount.toLocaleString()} TZS</Text>
        </View>

        <View style={styles.lineItem}>
          <Text style={styles.textLabel}>Safety Logistics Verification Fee</Text>
          <Text style={[styles.textValue, { color: activeTheme.primaryAccent }]}>+{surchargeFee.toLocaleString()} TZS</Text>
        </View>

        <View style={[styles.divider, { backgroundColor: 'rgba(255, 255, 255, 0.1)' }]} />

        <View style={styles.lineItem}>
          <Text style={[styles.textLabelBold, { color: activeTheme.textColor }]}>Adjusted Final Payment</Text>
          <Text style={[styles.textValueBold, { color: activeTheme.primaryAccent }]}>{totalAmount.toLocaleString()} TZS</Text>
        </View>
      </View>

      <Text style={styles.disclaimer}>
        The safety verification charge mitigates courier cash float holding risks and guarantees automated insurance dispatch protocols.
      </Text>

      <TouchableOpacity
        onPress={() => navigation.navigate('LogisticNavigator', { screen: 'LiveTracking', params: { totalAmount } })}
        style={[styles.actionButton, { backgroundColor: activeTheme.primaryAccent }]}
      >
        <Text style={[styles.buttonText, { color: activeTheme.id === 'BASIC' ? '#FFFFFF' : '#000000' }]}>
          Confirm & Dispatch Courier
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  breakdownBox: { padding: 20, borderRadius: 16, borderWidth: 1, backgroundColor: 'rgba(255,255,255,0.01)' },
  header: { fontSize: 16, fontWeight: '700', marginBottom: 20, letterSpacing: 0.3 },
  lineItem: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 8 },
  textLabel: { fontSize: 14, color: '#888888' },
  textValue: { fontSize: 14, fontWeight: '500' },
  divider: { height: 1, my: 12, marginVertical: 12 },
  textLabelBold: { fontSize: 15, fontWeight: '700' },
  textValueBold: { fontSize: 18, fontWeight: '700' },
  disclaimer: { fontSize: 12, color: '#666666', textAlign: 'center', marginHorizontal: 12, marginTop: 16, marginBottom: 32, lineHeight: 16 },
  actionButton: { height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontSize: 15, fontWeight: '700', letterSpacing: 0.5 },
});
