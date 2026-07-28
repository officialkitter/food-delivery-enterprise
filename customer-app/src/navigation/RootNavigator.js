// src/navigation/RootNavigator.js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Direct Integration Mappings for Your System Navigators
import AuthNavigator from './folders/AuthNavigator';
import FudCampNavigator from './folders/FudCampNavigator';
import DmNavigator from './folders/DmNavigator';
import MarketNavigator from './folders/MarketNavigator';
import CustomNavigator from './folders/CustomNavigator';
import BulkNavigator from './folders/BulkNavigator';
import SubHubNavigator from './folders/SubHubNavigator';
import PayNavigator from './folders/PayNavigator';
import TrackNavigator from './folders/TrackNavigator';
import AiNavigator from './folders/AiNavigator';
import ProfileNavigator from './folders/ProfileNavigator';
import SupportNavigator from './folders/SupportNavigator';
import BottomTabAppNavigator from './shell/BottomTabs';
import ComingSoonScreen from '../screens/common/ComingSoonScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="AuthStack"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="AuthStack" component={AuthNavigator} />
      <Stack.Screen name="MarketStack" component={MarketNavigator} />
      <Stack.Screen name="FudCampStack" component={FudCampNavigator} />
      <Stack.Screen name="DmStack" component={DmNavigator} />
      <Stack.Screen name="CustomStack" component={CustomNavigator} options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
      <Stack.Screen name="BulkStack" component={BulkNavigator} options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
      <Stack.Screen name="SubHubStack" component={SubHubNavigator} />
      <Stack.Screen name="PayStack" component={PayNavigator} options={{ presentation: 'containedModal', animation: 'slide_from_bottom' }} />
      <Stack.Screen name="TrackStack" component={TrackNavigator} />
      <Stack.Screen name="AiStack" component={AiNavigator} options={{ presentation: 'transparentModal' }} />
      <Stack.Screen name="ProfileStack" component={ProfileNavigator} />
      <Stack.Screen name="SupportStack" component={SupportNavigator} />
      <Stack.Screen name="mainShellApp" component={BottomTabAppNavigator} />
      <Stack.Screen name="ComingSoon" component={ComingSoonScreen} options={{ presentation: 'modal', animation: 'fade' }} />
    </Stack.Navigator>
  );
}

RootNavigator.propTypes = {};
