import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AccountMain from '../../mvp/management/AccountMain';
import ProfileEdit from '../../screens/11_profile/ProfileEdit';
import SavedAddress from '../../mvp/profile/SavedAddress';
import NotifySetup from '../../screens/11_profile/NotifySetup';
import LoyaltyTier from '../../screens/11_profile/LoyaltyTier';
import LangSelect from '../../screens/11_profile/LangSelect';
import LangConfig from '../../screens/11_profile/LangConfig';
import CurrencyPick from '../../screens/11_profile/CurrencyPick';
import CurrencyCalc from '../../screens/11_profile/CurrencyCalc';
import ReferralShare from '../../screens/11_profile/ReferralShare';
import OrderLedger from '../../mvp/profile/OrderLedger';
import HubMatrix from '../../screens/11_profile/HubMatrix';

const Stack = createNativeStackNavigator();

export default function ProfileNavigator() {
  return (
    <Stack.Navigator initialRouteName="AccountMain" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AccountMain" component={AccountMain} />
      <Stack.Screen name="ProfileEdit" component={ProfileEdit} />
      <Stack.Screen name="SavedAddress" component={SavedAddress} />
      <Stack.Screen name="NotifySetup" component={NotifySetup} />
      <Stack.Screen name="LoyaltyTier" component={LoyaltyTier} />
      <Stack.Screen name="LangSelect" component={LangSelect} />
      <Stack.Screen name="LangConfig" component={LangConfig} />
      <Stack.Screen name="CurrencyPick" component={CurrencyPick} />
      <Stack.Screen name="CurrencyCalc" component={CurrencyCalc} />
      <Stack.Screen name="ReferralShare" component={ReferralShare} />
      <Stack.Screen name="OrderLedger" component={OrderLedger} />
      <Stack.Screen name="HubMatrix" component={HubMatrix} />
    </Stack.Navigator>
  );
}
