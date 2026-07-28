import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ItemCustomize from '../../screens/05_custom/ItemCustomize';
import IngredientSwap from '../../screens/05_custom/IngredientSwap';
import SpiceScale from '../../screens/05_custom/SpiceScale';
import LiveCalculator from '../../screens/05_custom/LiveCalculator';

const Stack = createNativeStackNavigator();

export default function CustomNavigator() {
  return (
    <Stack.Navigator initialRouteName="ItemCustomize" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ItemCustomize" component={ItemCustomize} />
      <Stack.Screen name="IngredientSwap" component={IngredientSwap} />
      <Stack.Screen name="SpiceScale" component={SpiceScale} />
      <Stack.Screen name="LiveCalculator" component={LiveCalculator} />
    </Stack.Navigator>
  );
}
