// theme/colors.js
// Central color tokens. Two complete palettes (dark + light) so the whole app
// can re-theme from a single switch in Settings. The dark palette is the
// "default" mood for a binaural / sleep app: deep night-sky blues with a
// soft violet + aqua accent pair.

export const darkColors = {
  mode: 'dark',
  background: '#0B1026',   // deep night
  backgroundAlt: '#0E1430',
  card: '#161B3A',
  cardAlt: '#1D2350',
  border: '#262C55',
  text: '#F2F3FB',
  textMuted: '#9AA0C0',
  textFaint: '#6B7196',
  accent: '#7C6FF0',       // violet
  accentSoft: '#9A8FF6',
  aqua: '#4ECDC4',         // teal accent
  danger: '#FF6B81',
  overlay: 'rgba(7, 10, 26, 0.6)',
  // Gradient stop pairs used for the breathing orb / hero elements
  orbGradient: ['#7C6FF0', '#4ECDC4'],
  heroGradient: ['#2A2F66', '#161B3A'],
};

export const lightColors = {
  mode: 'light',
  background: '#F4F5FB',
  backgroundAlt: '#FFFFFF',
  card: '#FFFFFF',
  cardAlt: '#F0F1F9',
  border: '#E4E6F2',
  text: '#161B3A',
  textMuted: '#5A608A',
  textFaint: '#8A90B5',
  accent: '#6C5CE7',
  accentSoft: '#8A7CF0',
  aqua: '#1FA89F',
  danger: '#E84A63',
  overlay: 'rgba(20, 24, 56, 0.35)',
  orbGradient: ['#6C5CE7', '#1FA89F'],
  heroGradient: ['#E7E9F8', '#FFFFFF'],
};

// Per-category accent gradients. Used on cards so each category reads
// differently at a glance. These are independent of light/dark mode.
export const categoryGradients = {
  Sleep: ['#5B6CF0', '#2B2F77'],
  Focus: ['#FF8C66', '#C7456B'],
  Meditation: ['#4ECDC4', '#3A8DDE'],
  Relax: ['#A78BFA', '#6D5BD0'],
  Study: ['#36D1A6', '#2A8C6E'],
};

// Shared spacing / radius scale so layout stays consistent across screens.
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radius = {
  sm: 10,
  md: 16,
  lg: 22,
  pill: 999,
};
