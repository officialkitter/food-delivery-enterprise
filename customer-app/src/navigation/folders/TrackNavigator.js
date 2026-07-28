import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DispatchGate from '../../screens/09_track/DispatchGate';
import MapTracker from '../../mvp/track/MapTracker';
import LiveTimeline from '../../mvp/track/LiveTimeline';
import HandshakePIN from '../../screens/09_track/HandshakePIN';
import CourierTip from '../../screens/09_track/CourierTip';
import SuccessMeal from '../../mvp/track/SuccessMeal';

const Stack = createNativeStackNavigator();

export default function TrackNavigator() {
  return (
    <Stack.Navigator initialRouteName="DispatchGate" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DispatchGate" component={DispatchGate} />
      <Stack.Screen name="MapTracker" component={MapTracker} />
      <Stack.Screen name="LiveTimeline" component={LiveTimeline} />
      <Stack.Screen name="HandshakePIN" component={HandshakePIN} />
      <Stack.Screen name="CourierTip" component={CourierTip} />
      <Stack.Screen name="SuccessMeal" component={SuccessMeal} />
    </Stack.Navigator>
  );
}
