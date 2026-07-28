import React, { useState, useRef, useMemo } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, PanResponder, Animated, Dimensions, } from 'react-native';
import { useThemeStore } from '../../context/ThemeStore';
import propTypes from 'prop-types';
import { SafeAreaView } from 'react-native-safe-area-context';

FlavorSlider.propTypes = {
  navigation: propTypes.object.isRequired,
  route: propTypes.object
};



const { width } = Dimensions.get('window');
const TRACK_PADDING = 16;
const SLIDER_TRACK_WIDTH = width - (TRACK_PADDING * 2) - 100; // Account for label and value space

const FLAVORS = [
  { key: 'sweet', label: 'Sweet', color: '#FFB300' },
  { key: 'savory', label: 'Savory', color: '#8D6E63' },
  { key: 'spicy', label: 'Spicy', color: '#E53935' },
  { key: 'sour', label: 'Sour', color: '#7CB342' },
  { key: 'bitter', label: 'Bitter', color: '#5E35B1' }
];

function SliderRow({ flavorKey, label, color, flavorMatrix, setFlavorMatrix, themeStyles, styles }) {
  const currentValue = flavorMatrix[flavorKey];
  const animatedX = useRef(new Animated.Value(((currentValue - 1) / 4) * SLIDER_TRACK_WIDTH)).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (evt, gestureState) => {
        let newX = gestureState.moveX - TRACK_PADDING - 80;
        if (newX < 0) newX = 0;
        if (newX > SLIDER_TRACK_WIDTH) newX = SLIDER_TRACK_WIDTH;

        animatedX.setValue(newX);

        const percentage = newX / SLIDER_TRACK_WIDTH;
        const rawValue = Math.round(percentage * 4) + 1;

        setFlavorMatrix((prev) => ({
          ...prev,
          [flavorKey]: Math.min(5, Math.max(1, rawValue)),
        }));
      },
      onPanResponderRelease: () => {
        const finalValue = flavorMatrix[flavorKey];
        const snapX = ((finalValue - 1) / 4) * SLIDER_TRACK_WIDTH;

        Animated.spring(animatedX, {
          toValue: snapX,
          useNativeDriver: false,
          friction: 7,
        }).start();
      },
    })
  ).current;

  return (
    <View style={[styles.sliderRow, { borderColor: themeStyles.borderColor }]}>
      <Text style={[styles.label, { color: themeStyles.textColor }]}>{label}</Text>

      <View style={styles.trackContainer} {...panResponder.panHandlers}>
        <View style={[styles.track, { backgroundColor: themeStyles.borderColor }]}>
          <Animated.View
            style={[
              styles.progress,
              {
                width: animatedX,
                backgroundColor: color,
              },
            ]}
          />
        </View>
        <Animated.View
          style={[
            styles.thumb,
            {
              transform: [{ translateX: animatedX }],
              backgroundColor: color,
              shadowColor: color,
            },
          ]}
        />
      </View>

      <View style={[styles.valueContainer, { backgroundColor: themeStyles.accentGlow }]}>
        <Text style={[styles.valueText, { color: color }]}>{currentValue}</Text>
      </View>
    </View>
  );
}

SliderRow.propTypes = {
  flavorKey: propTypes.string.isRequired,
  label: propTypes.string.isRequired,
  color: propTypes.string.isRequired,
  flavorMatrix: propTypes.object.isRequired,
  setFlavorMatrix: propTypes.func.isRequired,
  themeStyles: propTypes.object.isRequired,
  styles: propTypes.object.isRequired,
};

export default function FlavorSlider({ navigation, route }) {
  const activeTier = useThemeStore((state) => state.activeTier);
  const theme = { tier_level: activeTier || 'BASIC' };

  // Theme configuration matching master specifications
  const themeStyles = useMemo(() => {
    switch (theme.tier_level) {
      case 'PRESIDENTIAL':
      case 'DIAMOND_ELITE':
        return {
          backgroundColor: '#000000',
          cardBackground: 'rgba(24, 24, 27, 0.96)',
          textColor: '#FFFFFF',
          subTextColor: '#A1A1AA',
          accentGlow: 'rgba(212, 175, 55, 0.12)',
          accentColor: '#D4AF37',
          borderColor: 'rgba(212, 175, 55, 0.2)'
        };
      case 'PREMIUM':
      case 'ELITE':
      case 'GOLD':
        return {
          backgroundColor: '#0B0C10',
          cardBackground: 'rgba(31, 40, 51, 0.94)',
          textColor: '#C5C6C7',
          subTextColor: '#66FCF1',
          accentGlow: 'rgba(229, 9, 20, 0.12)',
          accentColor: '#E50914',
          borderColor: '#45A29E'
        };
      case 'BASIC':
      default:
        return {
          backgroundColor: '#FFFFFF',
          cardBackground: 'rgba(255, 255, 255, 0.94)',
          textColor: '#1E1E1E',
          subTextColor: '#757575',
          accentGlow: 'rgba(255, 107, 0, 0.08)',
          accentColor: '#FF6B00',
          borderColor: '#E0E0E0'
        };
    }
  }, [theme.tier_level]);

  // Handle incoming values if editing, or default to midpoint (3)
  const initialValues = route?.params?.initialValues || {
    sweet: 3,
    savory: 3,
    spicy: 3,
    sour: 3,
    bitter: 3
  };

  const [flavorMatrix, setFlavorMatrix] = useState(initialValues);


  const handleSave = () => {
    if (route?.params?.onSave) {
      route.params.onSave(flavorMatrix);
    }
    navigation.goBack();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeStyles.backgroundColor }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: themeStyles.textColor }]}>Flavor Matrix</Text>
        <Text style={[styles.headerSubtitle, { color: themeStyles.subTextColor }]}>
          Map out architectural characteristics of the dish
        </Text>
      </View>

      <View style={[styles.matrixCard, { backgroundColor: themeStyles.cardBackground }]}>
        {FLAVORS.map(item => (
          <SliderRow
            key={item.key}
            flavorKey={item.key}
            label={item.label}
            color={item.color}
            flavorMatrix={flavorMatrix}
            setFlavorMatrix={setFlavorMatrix}
            themeStyles={themeStyles}
            styles={styles}
          />
        ))}
      </View>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.saveButton, { backgroundColor: themeStyles.accentColor }]}
          onPress={handleSave}
        >
          <Text style={styles.saveButtonText}>Confirm Matrix Profiles</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },
  matrixCard: {
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 14,
    paddingBottom: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  label: {
    width: 70,
    fontSize: 14,
    fontWeight: '600',
  },
  trackContainer: {
    flex: 1,
    height: 30,
    justifyContent: 'center',
    position: 'relative',
    marginHorizontal: 10,
  },
  track: {
    height: 4,
    borderRadius: 2,
    width: SLIDER_TRACK_WIDTH,
    position: 'relative',
    overflow: 'hidden',
  },
  progress: {
    height: '100%',
    position: 'absolute',
    left: 0,
    top: 0,
  },
  thumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    position: 'absolute',
    left: 0,
    top: 5,
    elevation: 4,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  valueContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  valueText: {
    fontSize: 15,
    fontWeight: '700',
  },
  footer: {
    padding: 20,
    marginTop: 'auto',
  },
  saveButton: {
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});
