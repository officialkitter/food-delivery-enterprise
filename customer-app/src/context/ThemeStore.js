// src/context/ThemeStore.js (Appended Strategy Layout Configuration)
import { create } from 'zustand';
import { BUZA_THEMES } from '../constants/Themes';

export const useThemeStore = create((set, get) => ({
  activeTier: 'BASIC',
  isDarkMode: false,
  currentTheme: BUZA_THEMES.BASIC.light,

  // 1. ADD THIS STRATEGY POOL: Track which home screen variant is rendering
  // Options: 'STANDARD', 'MINIMALIST', 'LUXURY'
  activeHomeVariant: 'STANDARD', 

  // 2. Add an easy selector switch to toggle home page types instantly
  setHomeVariant: (variantName) => set({ activeHomeVariant: variantName }),

  setMembershipTier: (newTier) => {
    if (BUZA_THEMES[newTier]) {
      const mode = get().isDarkMode ? 'dark' : 'light';
      set({ activeTier: newTier, currentTheme: BUZA_THEMES[newTier][mode] });
    }
  },
  toggleColorMode: () => {
    const nextModeState = !get().isDarkMode;
    const currentTier = get().activeTier;
    const stringMode = nextModeState ? 'dark' : 'light';
    set({ isDarkMode: nextModeState, currentTheme: BUZA_THEMES[currentTier][stringMode] });
  }
}));
