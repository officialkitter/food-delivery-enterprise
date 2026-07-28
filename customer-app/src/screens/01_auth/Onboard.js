import React, { useState, useRef } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  TouchableOpacity, 
  Dimensions, 
  Animated 
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeStore } from '../../context/ThemeStore';
import { useApp } from '../../context/AppContext';
import { CustomIcon } from '../../components/CustomIcon';
import propTypes from 'prop-types';

Onboard.propTypes = {
  navigation: propTypes.object.isRequired
};

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: 's1',
    icon: 'home',
    titleEn: 'Multi-Vendor Integration',
    titleSw: 'Muungano wa Wauzaji',
    descEn: 'Combine dishes from multiple establishments into a single transaction ledger.',
    descSw: 'Unganisha vyakula kutoka kwa wauzaji mbalimbali kwenye kikapu kimoja cha malipo.'
  },
  {
    id: 's2',
    icon: 'fudcamp',
    titleEn: 'The FudCamp Social Feed',
    titleSw: 'Mlisho wa FudCamp',
    descEn: 'Share ephemeral culinary telemetry on a strict, self-cleaning 24-hour global loop.',
    descSw: 'Shirikisha uzoefu wa chakula duniani kote kwenye mzunguko wa saa 24 tu.'
  },
  {
    id: 's3',
    icon: 'bot',
    titleEn: 'Smart Logistics Tiers',
    titleSw: 'Uwasilishaji Mahiri',
    descEn: 'Scale your configuration effortlessly across single, family, or social bulk event packages.',
    descSw: 'Badilisha mifumo ya uagizaji kulingana na idadi ya watu, kifamilia au sherehe.'
  }
];

export default function Onboard({ navigation }) {
  const { top, bottom, left, right } = useSafeAreaInsets();
  const { currentTheme } = useThemeStore();
  const { language } = useApp();
  
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef(null);

  const isLastSlide = currentSlideIndex === SLIDES.length - 1;
  const lang = language === 'sw' ? 'sw' : 'en';

  const executeNextSlideOrGateTransition = () => {
    if (isLastSlide) {
      navigation.replace('Gate');
    } else {
      flatListRef.current?.scrollToIndex({
        index: currentSlideIndex + 1,
        animated: true,
      });
    }
  };

  const getActionButtonLabel = () => {
    if (isLastSlide) {
      return lang === 'en' ? 'AUTHENTICATE SYSTEM' : 'INGIA KWENYE MFUMO';
    }
    return lang === 'en' ? 'CONTINUE' : 'ENDELEA';
  };

  const actionButtonLabel = getActionButtonLabel();

  return (
    <View style={[
      styles.canvas, 
      { 
        backgroundColor: currentTheme.background, 
        paddingTop: Math.max(24, top), 
        paddingBottom: Math.max(24, bottom),
        paddingLeft: Math.max(0, left),
        paddingRight: Math.max(0, right)
      }
    ]}>
      
      <View style={styles.topSkipActionRow}>
        {!isLastSlide && (
          <TouchableOpacity onPress={() => navigation.replace('Gate')}>
            <Text style={[styles.skipButtonText, { color: currentTheme.muted }]}>
              {lang === 'en' ? 'SKIP' : 'RUKA'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        ref={flatListRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        keyExtractor={(_, index) => String(index)}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrentSlideIndex(index);
        }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        renderItem={({ item }) => (
          <View style={styles.slideViewportContainer}>
            <View style={[styles.geometricIconShell, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}>
              <CustomIcon name={item.icon} size={44} color={currentTheme.primary} />
            </View>
            <Text style={[styles.slideTitle, { color: currentTheme.text }]}>
              {lang === 'en' ? item.titleEn : item.titleSw}
            </Text>
            <Text style={[styles.slideDescription, { color: currentTheme.muted }]}>
              {lang === 'en' ? item.descEn : item.descSw}
            </Text>
          </View>
        )}
      />

      <View style={styles.footerControlContainer}>
        <View style={styles.indicatorTrackRow}>
          {SLIDES.map((_, index) => {
            const isIndicatorActive = currentSlideIndex === index;
            return (
              <View 
                key={[index]}
                style={[
                  styles.dotIndicatorUnit,
                  { 
                    backgroundColor: isIndicatorActive ? currentTheme.primary : currentTheme.border,
                    width: isIndicatorActive ? 20 : 8
                  }
                ]}
              />
            );
          })}
        </View>

        <TouchableOpacity 
          style={[styles.primaryActionCapsule, { backgroundColor: currentTheme.primary }]}
          activeOpacity={0.85}
          onPress={executeNextSlideOrGateTransition}
        >
          <Text style={[styles.actionCapsuleText, { color: currentTheme.background }]}>
            {actionButtonLabel}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: { flex: 1 },
  topSkipActionRow: { height: 40, paddingHorizontal: 24, alignItems: 'flex-end', justifyContent: 'center' },
  skipButtonText: { fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  slideViewportContainer: { width: width, paddingHorizontal: 32, alignItems: 'center', justifyContent: 'center', flex: 1 },
  geometricIconShell: { width: 96, height: 96, borderRadius: 24, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginBottom: 32 },
  slideTitle: { fontSize: 24, fontWeight: 'bold', letterSpacing: -0.5, marginBottom: 12, textAlign: 'center' },
  slideDescription: { fontSize: 14, textAlign: 'center', lineHeight: 22, paddingHorizontal: 12 },
  footerControlContainer: { paddingHorizontal: 32, alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 16, marginTop: 20 },
  indicatorTrackRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 32 },
  dotIndicatorUnit: { height: 4, borderRadius: 2, marginHorizontal: 3 },
  primaryActionCapsule: { width: '100%', paddingVertical: 14, borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  actionCapsuleText: { fontSize: 12, fontWeight: '700', letterSpacing: 1 }
});