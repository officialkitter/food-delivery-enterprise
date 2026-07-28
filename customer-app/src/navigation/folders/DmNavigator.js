import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DmHub from '../../screens/03_dm/DmHub';
import DmRoom from '../../screens/03_dm/DmRoom';
import DmMedia from '../../screens/03_dm/DmMedia';
import DmTimer from '../../screens/03_dm/DmTimer';
import MuteUser from '../../screens/03_dm/MuteUser';
import UserBlock from '../../screens/03_dm/UserBlock';

const Stack = createNativeStackNavigator();

export default function DmNavigator() {
  return (
    <Stack.Navigator initialRouteName="DmHub" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DmHub" component={DmHub} />
      <Stack.Screen name="DmRoom" component={DmRoom} />
      <Stack.Screen name="DmMedia" component={DmMedia} />
      <Stack.Screen name="DmTimer" component={DmTimer} />
      <Stack.Screen name="MuteUser" component={MuteUser} />
      <Stack.Screen name="UserBlock" component={UserBlock} />
    </Stack.Navigator>
  );
}
