import { BUZA_THEMES } from '../../constants/Themes';

const buildTheme = (baseTheme) => ({
  ...baseTheme,
  background: baseTheme.background,
  cardBackground: baseTheme.surface,
  border: baseTheme.border,
  glow: baseTheme.activeCapsuleBg,
  accent: baseTheme.primary,
  text: baseTheme.text,
  subText: baseTheme.muted,
  barStyle: baseTheme.statusBar || 'dark-content',
});

const mapTier = (tierKey, baseTheme) => ({
  [tierKey]: buildTheme(baseTheme),
  [`${tierKey} (Light)`]: buildTheme(baseTheme),
  [`${tierKey} (Dark)`]: buildTheme(baseTheme),
});

export const THEMES = {
  ...mapTier('BASIC', BUZA_THEMES.BASIC.light),
  ...mapTier('PREMIUM', BUZA_THEMES.PREMIUM.light),
  ...mapTier('ELITE', BUZA_THEMES.ELITE.light),
  ...mapTier('GOLD', BUZA_THEMES.GOLD.light),
  ...mapTier('PRESIDENTIAL', BUZA_THEMES.PRESIDENTIAL.light),
  BASIC: buildTheme(BUZA_THEMES.BASIC.light),
  PREMIUM: buildTheme(BUZA_THEMES.PREMIUM.light),
  ELITE: buildTheme(BUZA_THEMES.ELITE.light),
  GOLD: buildTheme(BUZA_THEMES.GOLD.light),
  PRESIDENTIAL: buildTheme(BUZA_THEMES.PRESIDENTIAL.light),
};
