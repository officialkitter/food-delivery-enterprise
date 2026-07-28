// App.js
import React from 'react';
import { AppProvider } from './src/context/AppContext';
import ShellLayout from './src/navigation/shell/ShellLayout';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Import the required global navigation state provider container directly
import { NavigationContainer } from '@react-navigation/native';

// FIXED: Import our central navigation state listener module reference
import { navigationRef } from './src/navigation/navigationRef.js';

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        {/* FIXED: Bind the navigation reference link object directly here */}
        <NavigationContainer ref={navigationRef}>
          <ShellLayout />
        </NavigationContainer>
      </AppProvider>
    </SafeAreaProvider>
  );
}
