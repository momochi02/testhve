// Design System Constants
// Based on 8px grid system for consistent spacing

export const colors = {
  // Primary
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
  },
  // Gray scale
  gray: {
    25: '#fcfcfd',
    50: '#f8f9fa',
    75: '#f1f3f5',
    100: '#e9ecef',
    200: '#dee2e6',
    300: '#ced4da',
    400: '#adb5bd',
    500: '#868e96',
    600: '#495057',
    700: '#343a40',
    800: '#212529',
    900: '#0d1117',
  },
  // Semantic
  success: {
    50: '#ecfdf5',
    100: '#d1fae5',
    500: '#10b981',
    600: '#059669',
  },
  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    500: '#f59e0b',
    600: '#d97706',
  },
  danger: {
    50: '#fef2f2',
    100: '#fee2e2',
    500: '#ef4444',
    600: '#dc2626',
  },
  // Background
  bg: {
    primary: '#ffffff',
    secondary: '#f8f9fa',
    tertiary: '#f1f3f5',
  },
};

export const spacing = {
  0: '0',
  0.5: '2px',
  1: '4px',
  1.5: '6px',
  2: '8px',
  2.5: '10px',
  3: '12px',
  3.5: '14px',
  4: '16px',
  5: '20px',
  6: '24px',
  7: '28px',
  8: '32px',
  10: '40px',
  12: '48px',
  16: '64px',
};

export const typography = {
  sizes: {
    xs: '11px',
    sm: '12px',
    base: '14px',
    md: '15px',
    lg: '16px',
    xl: '18px',
    '2xl': '20px',
    '3xl': '24px',
    '4xl': '30px',
  },
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeights: {
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
  },
};

export const radii = {
  none: '0',
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  '2xl': '20px',
  full: '9999px',
};

export const shadows = {
  none: 'none',
  xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  sm: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
};

export const transitions = {
  fast: '100ms ease',
  normal: '150ms ease',
  slow: '200ms ease',
  slower: '300ms ease',
};

// Common component styles
export const components = {
  // Card
  card: {
    base: `bg-white rounded-xl`,
    shadow: `shadow-sm`,
    border: `border border-gray-100`,
  },
  // Button
  button: {
    primary: `
      bg-blue-600 text-white font-medium
      hover:bg-blue-700 active:bg-blue-800
      disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed
      transition-colors duration-150
    `,
    secondary: `
      bg-white text-gray-700 font-medium border border-gray-200
      hover:bg-gray-50 hover:border-gray-300
      disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed
      transition-colors duration-150
    `,
    ghost: `
      text-gray-600 font-medium
      hover:bg-gray-100 hover:text-gray-900
      disabled:text-gray-300 disabled:cursor-not-allowed
      transition-colors duration-150
    `,
  },
  // Input
  input: `
    w-full px-3 py-2.5
    bg-white text-gray-900 text-sm
    border border-gray-200 rounded-lg
    placeholder:text-gray-400
    focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500
    transition-colors duration-150
  `,
  // Select
  select: `
    w-full px-3 py-2.5 pr-10
    bg-white text-gray-900 text-sm
    border border-gray-200 rounded-lg
    focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500
    transition-colors duration-150
    appearance-none cursor-pointer
  `,
  // Label
  label: `
    block text-sm font-medium text-gray-700 mb-1.5
  `,
  // Section title
  sectionTitle: `
    text-base font-semibold text-gray-900
  `,
  // Description
  description: `
    text-sm text-gray-500
  `,
};

export default {
  colors,
  spacing,
  typography,
  radii,
  shadows,
  transitions,
  components,
};
