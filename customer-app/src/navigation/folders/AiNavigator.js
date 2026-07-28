import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SmartAiReview from '../../screens/10_ai/SmartAiReview';
import IntegratedForm from '../../screens/10_ai/IntegratedForm';
import VendorEvaluate from '../../screens/10_ai/VendorEvaluate';
import VendorLeader from '../../screens/10_ai/VendorLeader';
import ReviewHistory from '../../screens/10_ai/ReviewHistory';
import FeedbackLock from '../../screens/10_ai/FeedbackLock';

const Stack = createNativeStackNavigator();

export default function AiNavigator() {
  return (
    <Stack.Navigator initialRouteName="SmartAiReview" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SmartAiReview" component={SmartAiReview} />
      <Stack.Screen name="IntegratedForm" component={IntegratedForm} />
      <Stack.Screen name="VendorEvaluate" component={VendorEvaluate} />
      <Stack.Screen name="VendorLeader" component={VendorLeader} />
      <Stack.Screen name="ReviewHistory" component={ReviewHistory} />
      <Stack.Screen name="FeedbackLock" component={FeedbackLock} />
    </Stack.Navigator>
  );
}
