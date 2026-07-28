import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import BulkWelcome from '../../screens/06_bulk/BulkWelcome';
import CateringMenu from '../../screens/06_bulk/CateringMenu';
import EventLogistics from '../../screens/06_bulk/EventLogistics';
import GuestRestrict from '../../screens/06_bulk/GuestRestrict';
import TierSlider from '../../screens/06_bulk/TierSlider';

const Stack = createNativeStackNavigator();

export default function BulkNavigator() {
  return (
    <Stack.Navigator initialRouteName="BulkWelcome" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="BulkWelcome" component={BulkWelcome} />
      <Stack.Screen name="CateringMenu" component={CateringMenu} />
      <Stack.Screen name="EventLogistics" component={EventLogistics} />
      <Stack.Screen name="GuestRestrict" component={GuestRestrict} />
      <Stack.Screen name="TierSlider" component={TierSlider} />
    </Stack.Navigator>
  );
}
