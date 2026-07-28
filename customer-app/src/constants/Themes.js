// src/constants/Themes.js

export const BUZA_THEMES = {
  BASIC: {
    light: {
      tier_level: 'BASIC (Light)',
      background: '#FFFFFF',       // Crisp pure white
      surface: '#F8F9FA',          // Soft ash gray cards
      primary: '#FF6B00',          // Iconic Buza Orange
      text: '#111210',             // Deep charcoal text
      muted: '#888888',            // Neutral slate gray
      border: '#E2E2E2',           // Soft divider lines
      statusBar: 'dark-content',
      glassBackground: 'rgba(255, 255, 255, 0.92)',
      activeCapsuleBg: 'rgba(255, 107, 0, 0.08)',
    },
    dark: {
      tier_level: 'BASIC (Dark)',
      background: '#0B0C10',       // Dark obsidian
      surface: '#1F2833',          // Deep carbon card
      primary: '#FF6B00',          // Iconic Buza Orange
      text: '#FFFFFF',             // Clear white text
      muted: '#8A8A8A',            // Muted gray
      border: '#2C2E35',           // Dark edge stroke
      statusBar: 'light-content',
      glassBackground: 'rgba(11, 12, 16, 0.94)',
      activeCapsuleBg: 'rgba(255, 107, 0, 0.12)',
    }
  },
  PREMIUM: {
    light: {
      tier_level: 'PREMIUM (Light)',
      background: '#F5F7FA',
      surface: '#FFFFFF',
      primary: '#0052CC',          // Corporate Tech Blue
      text: '#091E42',
      muted: '#6B778C',
      border: '#DFE1E6',
      statusBar: 'dark-content',
      glassBackground: 'rgba(245, 247, 250, 0.92)',
      activeCapsuleBg: 'rgba(0, 82, 204, 0.06)',
    },
    dark: {
      tier_level: 'PREMIUM (Dark)',
      background: '#0F172A',       // Deep Midnight Blue
      surface: '#1E293B',          // Slate Card
      primary: '#38BDF8',          // Electric Cyan Blue
      text: '#F8FAFC',
      muted: '#64748B',
      border: '#334155',
      statusBar: 'light-content',
      glassBackground: 'rgba(15, 23, 42, 0.94)',
      activeCapsuleBg: 'rgba(56, 189, 248, 0.12)',
    }
  },
  ELITE: {
    light: {
      tier_level: 'ELITE (Light)',
      background: '#FAF6F0',       // Champagne Cream
      surface: '#FFFFFF',
      primary: '#854D0E',          // Elite Bronze Accent
      text: '#451A03',
      muted: '#78350F',
      border: '#E6DFD5',
      statusBar: 'dark-content',
      glassBackground: 'rgba(250, 246, 240, 0.92)',
      activeCapsuleBg: 'rgba(133, 77, 14, 0.08)',
    },
    dark: {
      tier_level: 'ELITE (Dark)',
      background: '#141414',       // 90% Dark Gray Studio
      surface: '#242424',          // Elevated gray matrix
      primary: '#EAB308',          // Vibrant Bronze-Gold
      text: '#FAFAFA',
      muted: '#A1A1AA',
      border: '#2E2E2E',
      statusBar: 'light-content',
      glassBackground: 'rgba(20, 20, 20, 0.95)',
      activeCapsuleBg: 'rgba(234, 179, 8, 0.12)',
    }
  },
  GOLD: {
    light: {
      tier_level: 'GOLD (Light)',
      background: '#FFFDF5',       // Soft gold tint background
      surface: '#FFFFFF',
      primary: '#B45309',          // Deep Rich Amber
      text: '#78350F',
      muted: '#9A3412',
      border: '#FDE68A',
      statusBar: 'dark-content',
      glassBackground: 'rgba(255, 253, 245, 0.94)',
      activeCapsuleBg: 'rgba(180, 83, 9, 0.08)',
    },
    dark: {
      tier_level: 'GOLD (Dark)',
      background: '#110F0A',       // Imperial Dark Gold Hue
      surface: '#1C1912',          // Subtle gold surface tint
      primary: '#F59E0B',          // Liquid Gold Accent
      text: '#FBBF24',
      muted: '#D97706',
      border: '#342E1F',
      statusBar: 'light-content',
      glassBackground: 'rgba(17, 15, 10, 0.96)',
      activeCapsuleBg: 'rgba(245, 158, 11, 0.14)',
    }
  },
  PRESIDENTIAL: {
    light: {
      tier_level: 'PRESIDENTIAL (Light)',
      background: '#FAFAFA',       // Platinum Ice
      surface: '#FFFFFF',
      primary: '#111111',          // Sharp Onyx Black
      text: '#000000',
      muted: '#666666',
      border: '#E5E5E5',
      statusBar: 'dark-content',
      glassBackground: 'rgba(250, 250, 250, 0.95)',
      activeCapsuleBg: 'rgba(17, 17, 17, 0.08)',
    },
    dark: {
      tier_level: 'PRESIDENTIAL (Dark)',
      background: '#000000',       // Absolute Pure Black
      surface: '#121212',          // Stealth Luxury Dark Gray
      primary: '#D4AF37',          // Mirror Polished Gold
      text: '#F5F5F7',             // Platinum Silk Text
      muted: '#777777',
      border: '#222222',
      statusBar: 'light-content',
      glassBackground: 'rgba(0, 0, 0, 0.97)',
      activeCapsuleBg: 'rgba(212, 175, 55, 0.15)',
    }
  }
};
