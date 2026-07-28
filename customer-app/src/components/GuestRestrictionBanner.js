// src/components/GuestRestrictionBanner.js
import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native';
import { useThemeStore } from '../context/ThemeStore';
import { useApp } from '../context/AppContext';
import { CustomIcon } from './CustomIcon';

const { width } = Dimensions.get('window');

export default function GuestRestrictionBanner() {
  const { currentTheme } = useThemeStore();
  const { activeTier, language } = useApp();

  // If the user profile context state is not a temporary basic GUEST, completely suppress view rendering
  if (activeTier !== 'GUEST') return null;

  return (
    <View style={[styles.bannerContainer, { backgroundColor: currentTheme.primary }]}>
      <View style={styles.contentCluster}>
        <CustomIcon name="clock" size={14} color={currentTheme.background} />
        <Text style={[styles.bannerMessage, { color: currentTheme.background }]}>
          {language === 'sw' 
            ? 'Uko kwenye mfumo kama mgeni. Jiandikishe kuhifadhi vikapu na upate ofa.' 
            : 'Anonymous session. Authenticate account credentials to unlock subscription perks.'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bannerContainer: {
    width: width,
    paddingVertical: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  bannerMessage: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
    marginLeft: 8,
    textAlign: 'center',
  }
});
