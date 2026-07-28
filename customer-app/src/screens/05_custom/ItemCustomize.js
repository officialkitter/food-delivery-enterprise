// src/screens/05_custom/ItemCustomize.js [PART 1 OF 2]
import React, { useState } from 'react';
import propTypes from 'prop-types';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeStore } from '../../context/ThemeStore';
import { useApp } from '../../context/AppContext';
import { CustomIcon } from '../../components/CustomIcon';

const MOCK_MODIFIERS = [
  { id: 'm1', nameEn: 'Extra Nyama Choma Trimmings', nameSw: 'Vipande vya Ziada vya Nyama', price: 4500 },
  { id: 'm2', nameEn: 'Spiced Pilau Rice Secondary Core', nameSw: 'Wali wa Ziada wa Pilau', price: 3000 },
  { id: 'm3', nameEn: 'Artisanal Swahili Chili Infusion', nameSw: 'Mchuzi wa Ziada wa Pilau', price: 1500 },
];

export default function ItemCustomize({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const { currentTheme } = useThemeStore();
  const { language, formatPrice, appendTocartUniversal } = useApp();

  const passedItemData = route?.params?.item || { id: 'default_dish', name: 'Premium Choice Entree', basePrice: 12000 };
  const baseDishPrice = passedItemData.base_price || passedItemData.basePrice || 12000;

  const [selectedModifiers, setSelectedModifiers] = useState([]);
  const [spiceLevel, setSpiceLevel] = useState(1); // Explicit 1-to-5 heat scalar configuration

  const lang = language === 'sw' ? 'sw' : 'en';

  const toggleModifierCheckboxNode = (mod) => {
    setSelectedModifiers((current) =>
      current.some(item => item.id === mod.id)
        ? current.filter(item => item.id !== mod.id)
        : [...current, mod]
    );
  };

  const calculatedAccumulatedTotal = baseDishPrice + selectedModifiers.reduce((acc, curr) => acc + curr.price, 0);

  const executecartFinalizationTransition = () => {
    const customizedPayload = {
      ...passedItemData,
      configuredPrice: calculatedAccumulatedTotal,
      spiceTier: spiceLevel,
      selectedAdditions: selectedModifiers
    };
    appendTocartUniversal(customizedPayload, 'Custom Modified Execution Plan');
    navigation.goBack();
  };
// src/screens/05_custom/ItemCustomize.js [PART 2 OF 2]
  return (
    <View style={[styles.canvas, { backgroundColor: currentTheme.background }]}>
      
      {/* Structural Minimal Action Navbar Header */}
      <View style={[styles.navbarHeader, { paddingTop: Math.max(insets.top, 12), backgroundColor: currentTheme.surface, borderBottomColor: currentTheme.border }]}>
        <TouchableOpacity style={styles.backButtonFrame} onPress={() => navigation.goBack()}>
          <CustomIcon name="close" size={18} color={currentTheme.text} />
        </TouchableOpacity>
        <Text style={[styles.navbarTitle, { color: currentTheme.text }]}>
          {lang === 'en' ? 'Configure Specifications' : 'Rekebisha Jinsi Unavyotaka'}
        </Text>
        <View style={styles.backButtonFrame} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollCanvasPadding}>
        {/* Core Presentation Display Context Card */}
        <View style={styles.itemOverviewBlock}>
          <Text style={[styles.dishMainTitle, { color: currentTheme.text }]}>
            {passedItemData.name || passedItemData.productName}
          </Text>
          <Text style={[styles.dishBasePriceTag, { color: currentTheme.primary }]}>
            {formatPrice(baseDishPrice)}
          </Text>
        </View>

        {/* Spice Level Segment Selector Matrix Layer */}
        <View style={[styles.controlSectionWrapper, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}>
          <Text style={[styles.sectionHeading, { color: currentTheme.text }]}>
            {lang === 'en' ? 'REGULATE SPICE SCALE' : 'KADIRIA KIWANGO CHA PILIPILI'}
          </Text>
          <View style={styles.spiceScaleContainerRow}>
            {[1, 2, 3, 4, 5].map((index) => {
              const isSpiceSelected = spiceLevel === index;
              return (
                <TouchableOpacity
                  key={`spice-level-${index}`}
                  style={[
                    styles.spiceSegmentNode,
                    { 
                      backgroundColor: isSpiceSelected ? currentTheme.primary : currentTheme.background,
                      borderColor: currentTheme.border
                    }
                  ]}
                  onPress={() => setSpiceLevel(index)}
                >
                  <Text style={[styles.spiceNodeText, { color: isSpiceSelected ? currentTheme.background : currentTheme.text }]}>
                    {index}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Premium Modifier Checkbox Selection Block List */}
        <View style={styles.additionsListingFrame}>
          <Text style={[styles.sectionHeading, { color: currentTheme.muted, paddingHorizontal: 4 }]}>
            {lang === 'en' ? 'SELECT PREMIUM ADDITIONS' : 'CHAGUA NYONGEZA YA ZIADA'}
          </Text>
          
          {MOCK_MODIFIERS.map((mod) => {
            const isChecked = selectedModifiers.some(item => item.id === mod.id);
            return (
              <TouchableOpacity
                key={mod.id}
                style={[styles.modifierRowCard, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}
                activeOpacity={0.8}
                onPress={() => toggleModifierCheckboxNode(mod)}
              >
                <View style={styles.leftModifierBlock}>
                  <View style={[styles.checkboxOutlineSquare, { borderColor: isChecked ? currentTheme.primary : currentTheme.border, backgroundColor: isChecked ? currentTheme.primary : 'transparent' }]}>
                    {isChecked && <CustomIcon name="plus" size={10} color={currentTheme.background} />}
                  </View>
                  <Text style={[styles.modifierLabelText, { color: currentTheme.text }]}>
                    {lang === 'en' ? mod.nameEn : mod.nameSw}
                  </Text>
                </View>
                <Text style={[styles.modifierPriceText, { color: currentTheme.primary }]}>
                  +{formatPrice(mod.price)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Fixed Absolute Floating Computation Handoff Control Panel */}
      <View 
        style={[
          styles.floatingCalculatorAnchorRow, 
          { 
            paddingBottom: Math.max(insets.bottom, 16), 
            backgroundColor: currentTheme.surface, 
            borderTopColor: currentTheme.border 
          }
        ]}
      >
        <View style={styles.calculatorMetricsSide}>
          <Text style={[styles.calcTotalLabel, { color: currentTheme.muted }]}>
            {lang === 'en' ? 'ACCUMULATED TOTAL' : 'JUMLA YA SASA'}
          </Text>
          <Text style={[styles.calcPriceValue, { color: currentTheme.text }]}>
            {formatPrice(calculatedAccumulatedTotal)}
          </Text>
        </View>
        
        <TouchableOpacity 
          style={[styles.finalizeExecutionActionButton, { backgroundColor: currentTheme.primary }]}
          onPress={executecartFinalizationTransition}
        >
          <Text style={[styles.finalizeActionText, { color: currentTheme.background }]}>
            {lang === 'en' ? 'ADD CONFIGURATION' : 'WEKA KWENYE KIKAPU'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

ItemCustomize.propTypes = {
  route: propTypes.shape({
    params: propTypes.shape({
      productId: propTypes.string,
      basePrice: propTypes.number,
      productName: propTypes.string,
      item: propTypes.shape({
        id: propTypes.string,
        name: propTypes.string,
        base_price: propTypes.number,
        basePrice: propTypes.number,
      }),
    }),
  }),
  navigation: propTypes.shape({
    goBack: propTypes.func.isRequired,
  }).isRequired,
};

const styles = StyleSheet.create({
  canvas: { 
    flex: 1 
  },
  navbarHeader: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    height: 64, 
    paddingHorizontal: 16, 
    borderBottomWidth: 1 
  },
  backButtonFrame: { 
    width: 40, 
    height: 40, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  navbarTitle: { 
    fontSize: 14, 
    fontWeight: '700', 
    letterSpacing: -0.2 
  },
  scrollCanvasPadding: { 
    paddingTop: 16,
    paddingBottom: 120 
  },
  itemOverviewBlock: { 
    paddingHorizontal: 20, 
    marginBottom: 20 
  },
  dishMainTitle: { 
    fontSize: 18, 
    fontWeight: '700',
    letterSpacing: -0.4
  },
  dishBasePriceTag: { 
    fontSize: 15, 
    fontWeight: '600', 
    marginTop: 4 
  },
  controlSectionWrapper: { 
    marginHorizontal: 16, 
    padding: 16, 
    borderRadius: 8, 
    borderWidth: 1,
    marginBottom: 24
  },
  sectionHeading: { 
    fontSize: 11, 
    fontWeight: '700', 
    letterSpacing: 0.6, 
    marginBottom: 12 
  },
  spiceScaleContainerRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between' 
  },
  spiceSegmentNode: { 
    flex: 1, 
    height: 40, 
    borderRadius: 6, 
    borderWidth: 1, 
    marginHorizontal: 4, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  spiceNodeText: { 
    fontSize: 14, 
    fontWeight: '700' 
  },
  additionsListingFrame: { 
    paddingHorizontal: 16 
  },
  modifierRowCard: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    padding: 14, 
    borderRadius: 8, 
    borderWidth: 1, 
    marginTop: 8 
  },
  leftModifierBlock: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    flex: 1, 
    paddingRight: 12 
  },
  checkboxOutlineSquare: { 
    width: 18, 
    height: 18, 
    borderRadius: 4, 
    borderWidth: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginRight: 12 
  },
  modifierLabelText: { 
    fontSize: 13, 
    fontWeight: '500',
    flex: 1
  },
  modifierPriceText: { 
    fontSize: 13, 
    fontWeight: '700' 
  },
  floatingCalculatorAnchorRow: { 
    position: 'absolute', 
    bottom: 0, 
    left: 0, 
    right: 0, 
    borderTopWidth: 1, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingHorizontal: 16,
    paddingTop: 12
  },
  calculatorMetricsSide: { 
    flex: 1, 
    paddingRight: 16 
  },
  calcTotalLabel: { 
    fontSize: 9, 
    fontWeight: '700', 
    letterSpacing: 0.5 
  },
  calcPriceValue: { 
    fontSize: 18, 
    fontWeight: '700', 
    marginTop: 2 
  },
  finalizeExecutionActionButton: { 
    height: 44, 
    paddingHorizontal: 24, 
    borderRadius: 8, 
    justifyContent: 'center', 
    alignItems: 'center',
    minWidth: 160
  },
  finalizeActionText: { 
    fontSize: 13, 
    fontWeight: '700' 
  }
});