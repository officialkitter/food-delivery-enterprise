import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SubHub from '../../screens/07_sub/SubHub';
import ScheduleWheel from '../../screens/07_sub/ScheduleWheel';
import CheckoutPanel from '../../mvp/sub/CheckoutPanel';
import PromoApply from '../../screens/07_sub/PromoApply';
import LogisticsWave from '../../screens/07_sub/LogisticsWave';

const Stack = createNativeStackNavigator();

export default function SubHubNavigator() {
  return (
    <Stack.Navigator initialRouteName="SubHub" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SubHub" component={SubHub} />
      <Stack.Screen name="ScheduleWheel" component={ScheduleWheel} />
      <Stack.Screen name="CheckoutPanel" component={CheckoutPanel} />
      <Stack.Screen name="PromoApply" component={PromoApply} />
      <Stack.Screen name="LogisticsWave" component={LogisticsWave} />
    </Stack.Navigator>
  );
}
