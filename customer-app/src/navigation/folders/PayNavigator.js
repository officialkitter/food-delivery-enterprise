import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import PaymentSheet from '../../mvp/pay/PaymentSheet';
import MpesaGateway from '../../mvp/pay/MpesaGateway';
import AirtelGateway from '../../screens/08_pay/AirtelGateway';
import TigoGateway from '../../screens/08_pay/TigoGateway';
import CardTokenize from '../../mvp/pay/CardTokenize';
import VaultManager from '../../screens/08_pay/VaultManager';
import SurchargeView from '../../screens/08_pay/SurchargeView';

const Stack = createNativeStackNavigator();

export default function PayNavigator() {
  return (
    <Stack.Navigator initialRouteName="PaymentSheet" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PaymentSheet" component={PaymentSheet} />
      <Stack.Screen name="MpesaGateway" component={MpesaGateway} />
      <Stack.Screen name="AirtelGateway" component={AirtelGateway} />
      <Stack.Screen name="TigoGateway" component={TigoGateway} />
      <Stack.Screen name="CardTokenize" component={CardTokenize} />
      <Stack.Screen name="VaultManager" component={VaultManager} />
      <Stack.Screen name="SurchargeView" component={SurchargeView} />
    </Stack.Navigator>
  );
}
