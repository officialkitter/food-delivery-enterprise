import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HelpCenter from '../../mvp/support/HelpCenter';
import FaqKnowledge from '../../screens/12_support/FaqKnowledge';
import LiveSupport from '../../mvp/support/LiveSupport';
import DisputeTerminal from '../../screens/12_support/DisputeTerminal';
import TicketMonitor from '../../screens/12_support/TicketMonitor';
import VerificationMatrix from '../../screens/12_support/VerificationMatrix';
import VaultReset from '../../screens/12_support/VaultReset';
import SecurityDash from '../../screens/12_support/SecurityDash';
import CacheCleaner from '../../screens/12_support/CacheCleaner';
import TermsOfService from '../../screens/12_support/TermsOfService';
import PrivacyPolicy from '../../screens/12_support/PrivacyPolicy';
import AppExitSplash from '../../screens/12_support/AppExitSplash';
import SystemAudit from '../../screens/12_support/SystemAudit';

const Stack = createNativeStackNavigator();

export default function SupportNavigator() {
  return (
    <Stack.Navigator initialRouteName="HelpCenter" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HelpCenter" component={HelpCenter} />
      <Stack.Screen name="FaqKnowledge" component={FaqKnowledge} />
      <Stack.Screen name="LiveSupport" component={LiveSupport} />
      <Stack.Screen name="DisputeTerminal" component={DisputeTerminal} />
      <Stack.Screen name="TicketMonitor" component={TicketMonitor} />
      <Stack.Screen name="VerificationMatrix" component={VerificationMatrix} />
      <Stack.Screen name="VaultReset" component={VaultReset} />
      <Stack.Screen name="SecurityDash" component={SecurityDash} />
      <Stack.Screen name="CacheCleaner" component={CacheCleaner} />
      <Stack.Screen name="TermsOfService" component={TermsOfService} />
      <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
      <Stack.Screen name="AppExitSplash" component={AppExitSplash} />
      <Stack.Screen name="SystemAudit" component={SystemAudit} />
    </Stack.Navigator>
  );
}
