import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { AppProvider } from './src/context/AppContext';

// Import your navigation container here once ready
// import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <View style={styles.container}>
          {/* Status bar matches your primary background styling */}
          <StatusBar style="dark" backgroundColor="#FFFFFF" translucent={false} />
          
          {/* 
            Application Entry Point 
            Replace this centered loader container with <RootNavigator /> 
            as soon as your navigation stacks are generated.
          */}
          <View style={styles.centeredContent}>
            <ActivityIndicator size="large" color="#FF6B00" />
          </View>
          
        </View>
      </AppProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  centeredContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
});

/**
 * Global Color Guide for WorldSurprise UI Modules:
 * - Primary Brand Orange: #FF6B00
 * - Secondary Brand Orange Accent: #FF8533
 * - Primary Success / Light Green: #2EC4B6 (or #4CAF50 depending on contrast needs)
 * - Light Background Tint Green: #E8F5E9
 * - Neutral Dark Text: #1C1C1E
 * - Neutral Light Border: #E5E5EA
 */
