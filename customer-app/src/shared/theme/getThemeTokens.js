import { BUZA_THEMES } from '../../constants/Themes';

export function getThemeTokens(tierLevel = 'BASIC') {
  const input = `${tierLevel ?? 'BASIC'}`.toUpperCase().trim();

  let tier = 'BASIC';
  let mode = 'light';

  if (input.includes('PREMIUM')) {
    tier = 'PREMIUM';
  } else if (input.includes('ELITE')) {
    tier = 'ELITE';
  } else if (input.includes('GOLD')) {
    tier = 'GOLD';
  } else if (input.includes('PRESIDENTIAL')) {
    tier = 'PRESIDENTIAL';
  }

  if (input.includes('DARK')) {
    mode = 'dark';
  }

  const palette = BUZA_THEMES[tier]?.[mode] || BUZA_THEMES.BASIC.light;

  return {
    background: palette.background,
    surface: palette.surface,
    primary: palette.primary,
    textPrimary: palette.text,
    textSecondary: palette.muted,
    indicatorCapsule: palette.primary,
    accentGlow: palette.activeCapsuleBg,
    borderColor: palette.border,
    statusBarToken: palette.statusBar,
    tier: palette.tier_level,
  };
}

export default getThemeTokens;
