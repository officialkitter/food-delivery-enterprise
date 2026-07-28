import React, { useEffect, useRef } from 'react';
import propTypes from 'prop-types';
import { StyleSheet, Text, View, Animated, Dimensions } from 'react-native';
import { useAppContext } from '../context/AppContext';

const { width } = Dimensions.get('window');

export default function LiveCalculator({ basePrice, modifications }) {
  const { activeTheme } = useAppContext();
  const animatedPrice = useRef(new Animated.Value(basePrice)).current;

  const totalPrice = basePrice + modifications.reduce((sum, item) => sum + item.price, 0);

  useEffect(() => {
    Animated.timing(animatedPrice, {
      toValue: totalPrice,
      duration: 250,
      useNativeDriver: false,
    }).start();
  }, [totalPrice]);

  const getThemeStyles = () => {
    switch (activeTheme?.tier_level) {
      case 'PREMIUM':
      case 'ELITE':
      case 'GOLD':
        return {
          container: styles.containerPremium,
          text: styles.textPremium,
          glow: styles.glowPremium,
        };
      case 'DIAMOND_ELITE':
      case 'PRESIDENTIAL':
        return {
          container: styles.containerPresidential,
          text: styles.textPresidential,
          glow: styles.glowPresidential,
        };
      case 'BASIC':
      default:
        return {
          container: styles.containerBasic,
          text: styles.textBasic,
          glow: styles.glowBasic,
        };
    }
  };

  const currentStyle = getThemeStyles();

  return (
    <View style={[styles.wrapper, currentStyle.container, currentStyle.glow]}>
      <View style={styles.row}>
        <Text style={[styles.label, currentStyle.text]}>Total Configuration Price</Text>
        <Animated.Text style={[styles.priceText, currentStyle.text]}>
          KSh {totalPrice.toFixed(2)}
        </Animated.Text>
      </View>
    </View>
  );
}

LiveCalculator.propTypes = {
  basePrice: propTypes.number,
  modifications: propTypes.arrayOf(
    propTypes.shape({
      price: propTypes.number,
    })
  ),
};

LiveCalculator.defaultProps = {
  basePrice: 0,
  modifications: [],
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 24,
    left: 12,
    right: 12,
    height: 64,
    borderRadius: 16,
    paddingHorizontal: 20,
    justifyContent: 'center',
    borderWidth: 1,
    zIndex: 999,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  priceText: {
    fontSize: 18,
    fontWeight: '700',
  },
  containerBasic: {
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    borderColor: 'rgba(0, 0, 0, 0.05)',
  },
  glowBasic: {
    shadowColor: 'rgba(255, 107, 0, 0.08)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
  },
  textBasic: {
    color: '#000000',
  },
  containerPremium: {
    backgroundColor: 'rgba(11, 12, 16, 0.94)',
    borderColor: 'rgba(229, 9, 20, 0.2)',
  },
  glowPremium: {
    shadowColor: 'rgba(229, 9, 20, 0.12)',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 6,
  },
  textPremium: {
    color: '#ffffff',
  },
  containerPresidential: {
    backgroundColor: 'rgba(0, 0, 0, 0.96)',
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  glowPresidential: {
    shadowColor: 'rgba(212, 175, 55, 0.12)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 24,
    elevation: 8,
  },
  textPresidential: {
    color: '#d4af37',
  },
});
