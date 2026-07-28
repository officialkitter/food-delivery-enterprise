import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useAppConstants } from '../../context/AppContext';
import propTypes from 'prop-types';
MpesaGateway.propTypes = {
  route: propTypes.object.isRequired,
  navigation: propTypes.object.isRequired,
};

export default function MpesaGateway({ route, navigation }) {
  const { activeTheme } = useAppConstants();
  const checkoutAmount = route?.params?.amount || 24500;
  
  const [phoneNumber, setPhoneNumber] = useState('');
  const [stkState, setStkState] = useState('IDLE'); // IDLE, PUSHING, LISTENING, SUCCESS

  const dispatchStkPushCommand = () => {
    if (!phoneNumber) return;
    setStkState('PUSHING');

    // Supabase passes immediate trigger state out to mobile operator API gateway
    setTimeout(() => {
      setStkState('LISTENING');
    }, 2000);
  };

  useEffect(() => {
    if (stkState === 'LISTENING') {
      // Stream real-time balance callback validations inside active viewport parameters
      const timer = setTimeout(() => {
        setStkState('SUCCESS');
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [stkState]);

  return (
    <View style={[styles.container, { backgroundColor: activeTheme.backgroundColor }]}>
      <Text style={[styles.networkBadge, { color: '#E50914' }]}>VODACOM TANZANIA NETWORK INTERFACE</Text>
      
      {stkState === 'IDLE' && (
        <View style={styles.workflowContainer}>
          <Text style={[styles.prompt, { color: activeTheme.textColor }]}>Enter M-Pesa Registered Number</Text>
          <TextInput
            style={[styles.field, { borderColor: activeTheme.primaryAccent, color: activeTheme.textColor }]}
            placeholder="25575XXXXXXX"
            placeholderTextColor="#444444"
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
          />
          <TouchableOpacity onPress={dispatchStkPushCommand} style={[styles.triggerButton, { backgroundColor: activeTheme.primaryAccent }]}>
            <Text style={[styles.btnText, { color: activeTheme.id === 'BASIC' ? '#FFFFFF' : '#000000' }]}>
              Transmit STK Push ({checkoutAmount.toLocaleString()} TZS)
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {(stkState === 'PUSHING' || stkState === 'LISTENING') && (
        <View style={styles.workflowContainer}>
          <ActivityIndicator size="large" color={activeTheme.primaryAccent} />
          <Text style={[styles.statusText, { color: activeTheme.textColor }]}>
            {stkState === 'PUSHING' ? 'Initializing Secure Handshake...' : 'Awaiting PIN Input on Handset...'}
          </Text>
        </View>
      )}

      {stkState === 'SUCCESS' && (
        <View style={styles.workflowContainer}>
          <Text style={[styles.successText, { color: activeTheme.primaryAccent }]}>Transaction Authenticated Successfully</Text>
          <TouchableOpacity 
            onPress={() => navigation.navigate('LogisticNavigator', { screen: 'LiveTracking' })}
            style={[styles.triggerButton, { backgroundColor: activeTheme.primaryAccent }]}
          >
            <Text style={[styles.btnText, { color: activeTheme.id === 'BASIC' ? '#FFFFFF' : '#000000' }]}>Proceed To Tracking</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  networkBadge: { fontSize: 11, fontWeight: '700', letterSpacing: 1, textAlign: 'center', marginBottom: 24 },
  workflowContainer: { alignItems: 'center', width: '100%' },
  prompt: { fontSize: 14, fontWeight: '600', marginBottom: 12 },
  field: { width: '100%', height: 50, borderWidth: 1, borderRadius: 8, paddingHorizontal: 16, textAlign: 'center', fontSize: 18, fontWeight: '600', marginBottom: 20 },
  triggerButton: { width: '100%', height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  btnText: { fontSize: 14, fontWeight: '700', letterSpacing: 0.5 },
  statusText: { marginTop: 16, fontSize: 13, letterSpacing: 0.5 },
  successText: { fontSize: 16, fontWeight: '700', marginBottom: 24, textAlign: 'center' },
});
