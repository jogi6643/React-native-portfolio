import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// Colors exactly like your design
export const COLORS = {
  primary: '#4F46E5',      // Blue primary
  secondary: '#7C3AED',    // Purple secondary
  
  // Card colors matching your design
  brown: '#8B5A3C',        // Cyber Security card
  pink: '#EC4899',         // AWS card  
  green: '#059669',        // Microsoft Azure card
  purple: '#7C3AED',       // Kubernetes card
  blue: '#2563EB',
  orange: '#EA580C',
  
  // Neutral colors
  white: '#FFFFFF',
  black: '#000000',
  dark: '#1F2937',
  
  // Gray scale
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },
  
  // Background gradient colors
  background: {
    primary: '#F8F4FF',     // Light purple background
    secondary: '#E0F2FE',   // Light blue background
  }
};

export const SIZES = {
  // Global sizes
  base: 8,
  font: 14,
  radius: 12,
  padding: 16,
  margin: 16,

  // Font sizes
  h1: 32,
  h2: 24,
  h3: 20,
  h4: 18,
  body: 16,
  caption: 14,
  small: 12,

  // Screen dimensions
  width,
  height,
};

export const FONTS = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
  light: 'System',
};

// Card shadows exactly like your design
export const SHADOWS = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  profile: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  }
};