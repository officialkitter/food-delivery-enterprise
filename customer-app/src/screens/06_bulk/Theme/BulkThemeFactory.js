import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

/**
 * Resolves systematic layout attributes, glass density states,
 * and visual markers based on the customer context profile.
 */
export const getThemeStyles = (tierLevel) => {
  // Defaults mapping directly to BASIC configuration
  let config = {
    background: 'rgba(255, 255, 255, 0.94)',
    surface: '#F8F9FA',
    cardGlow: 'rgba(255, 107, 0, 0.08)',
    accent: '#FF6B00',
    textPrimary: '#111111',
    textSecondary: '#666666',
    border: '#E2E8F0',
  };

  if (tierLevel === 'PREMIUM' || tierLevel === 'ELITE' || tierLevel === 'GOLD') {
    config = {
      background: 'rgba(11, 12, 16, 0.94)',
      surface: '#1F2833',
      cardGlow: 'rgba(229, 9, 20, 0.12)',
      accent: '#E50914',
      textPrimary: '#FFFFFF',
      textSecondary: '#C5C6C7',
      border: '#45A29E',
    };
  } else if (tierLevel === 'DIAMOND_ELITE' || tierLevel === 'PRESIDENTIAL') {
    config = {
      background: 'rgba(0, 0, 0, 0.96)',
      surface: '#0A0A0A',
      cardGlow: 'rgba(212, 175, 55, 0.12)',
      accent: '#D4AF37',
      textPrimary: '#EAEAEA',
      textSecondary: '#A0A0A0',
      border: '#2C2C2C',
    };
  }

  return StyleSheet.create({
    safeViewport: {
      flex: 1,
      backgroundColor: config.background,
    },
    scrollContainer: {
      paddingHorizontal: 24,
      paddingTop: 40,
      paddingBottom: 100,
    },
    primaryTitle: {
      fontSize: 28,
      fontWeight: '900',
      color: config.textPrimary,
      letterSpacing: -0.8,
      marginBottom: 8,
    },
    secondaryHeading: {
      fontSize: 14,
      fontWeight: '700',
      color: config.accent,
      textTransform: 'uppercase',
      letterSpacing: 1.5,
      marginBottom: 24,
    },
    informationalCard: {
      backgroundColor: config.surface,
      borderRadius: 16,
      padding: 24,
      marginBottom: 20,
      borderWidth: 1,
      borderColor: config.border,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.05,
      shadowRadius: 12,
      elevation: 2,
    },
    glowHighlightCard: {
      backgroundColor: config.cardGlow,
      borderRadius: 16,
      padding: 24,
      marginBottom: 24,
      borderWidth: 1,
      borderColor: config.accent,
    },
    cardHeader: {
      fontSize: 18,
      fontWeight: '800',
      color: config.textPrimary,
      marginBottom: 10,
    },
    cardParagraph: {
      fontSize: 14,
      color: config.textSecondary,
      lineHeight: 22,
    },
    metaLabel: {
      fontSize: 12,
      fontWeight: '700',
      color: config.accent,
      marginTop: 8,
    },
    formFieldLabel: {
      fontSize: 13,
      fontWeight: '700',
      color: config.textPrimary,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
      marginBottom: 8,
    },
    textInputElement: {
      backgroundColor: config.surface,
      borderRadius: 12,
      height: 56,
      paddingHorizontal: 16,
      color: config.textPrimary,
      fontSize: 15,
      borderWidth: 1,
      borderColor: config.border,
      marginBottom: 24,
    },
    actionButtonContainer: {
      backgroundColor: config.accent,
      borderRadius: 14,
      height: 56,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 12,
      shadowColor: config.accent,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.2,
      shadowRadius: 16,
      elevation: 4,
    },
    actionButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '800',
      letterSpacing: 0.3,
    },
    sliderTrackElement: {
      width: '100%',
      height: 40,
      marginTop: 16,
    },
    menuItemCardWrapper: {
      backgroundColor: config.surface,
      borderRadius: 14,
      padding: 20,
      borderLeftWidth: 4,
      borderLeftColor: config.accent,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: config.border,
    },
  });
};
