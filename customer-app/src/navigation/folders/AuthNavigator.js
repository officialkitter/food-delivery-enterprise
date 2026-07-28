import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Splash from '../../mvp/auth/Splash';
import Gate from '../../mvp/auth/Gate';
import AuthHub from '../../screens/01_auth/AuthHub';
import PhoneReg from '../../mvp/auth/PhoneReg';
import OtpVerify from '../../mvp/auth/OtpVerify';
import UserClaim from '../../screens/01_auth/UserClaim';
import PassCreate from '../../screens/01_auth/PassCreate';
import PassForgot from '../../screens/01_auth/PassForgot';
import Biometric from '../../screens/01_auth/Biometric';
import EmailCheck from '../../screens/01_auth/EmailCheck';
import AccRecover from '../../screens/01_auth/AccRecover';
import Onboard from '../../screens/01_auth/Onboard';

const Stack = createNativeStackNavigator();

export default function AuthNavigator() {
  return (
    <Stack.Navigator initialRouteName="Gate" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={Splash} />
      <Stack.Screen name="Gate" component={Gate} />
      <Stack.Screen name="AuthHub" component={AuthHub} />
      <Stack.Screen name="PhoneReg" component={PhoneReg} />
      <Stack.Screen name="OtpVerify" component={OtpVerify} />
      <Stack.Screen name="UserClaim" component={UserClaim} />
      <Stack.Screen name="PassCreate" component={PassCreate} />
      <Stack.Screen name="PassForgot" component={PassForgot} />
      <Stack.Screen name="Biometric" component={Biometric} />
      <Stack.Screen name="EmailCheck" component={EmailCheck} />
      <Stack.Screen name="AccRecover" component={AccRecover} />
      <Stack.Screen name="Onboard" component={Onboard} />
    </Stack.Navigator>
  );
}
