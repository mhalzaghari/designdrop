import type { BorderSystem, ShadowSystem, SpacingSystem } from '../store/types';

export const spacingPresets: Record<string, SpacingSystem> = {
  tight: {
    density: 'tight',
    unit: 4,
    scale: [1, 2, 3, 4, 6, 8, 10, 12],
  },
  default: {
    density: 'default',
    unit: 4,
    scale: [1, 2, 3, 4, 6, 8, 12, 16],
  },
  relaxed: {
    density: 'relaxed',
    unit: 4,
    scale: [2, 3, 4, 6, 8, 12, 16, 24],
  },
};

export const borderPresets: Record<string, BorderSystem> = {
  sharp: {
    radiusPreset: 'sharp',
    radiusValues: { sm: 0, md: 0, lg: 0, xl: 0, full: 9999 },
    widthDefault: 1,
  },
  'slightly-rounded': {
    radiusPreset: 'slightly-rounded',
    radiusValues: { sm: 2, md: 4, lg: 6, xl: 8, full: 9999 },
    widthDefault: 1,
  },
  rounded: {
    radiusPreset: 'rounded',
    radiusValues: { sm: 4, md: 8, lg: 12, xl: 16, full: 9999 },
    widthDefault: 1,
  },
  pill: {
    radiusPreset: 'pill',
    radiusValues: { sm: 8, md: 16, lg: 24, xl: 32, full: 9999 },
    widthDefault: 1,
  },
};

export const shadowPresets: Record<string, ShadowSystem> = {
  none: {
    intensity: 'none',
    values: { sm: 'none', md: 'none', lg: 'none', xl: 'none' },
  },
  subtle: {
    intensity: 'subtle',
    values: {
      sm: '0 1px 2px 0 rgba(0,0,0,0.05)',
      md: '0 1px 3px 0 rgba(0,0,0,0.1), 0 1px 2px -1px rgba(0,0,0,0.1)',
      lg: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)',
      xl: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)',
    },
  },
  medium: {
    intensity: 'medium',
    values: {
      sm: '0 1px 3px 0 rgba(0,0,0,0.12), 0 1px 2px -1px rgba(0,0,0,0.12)',
      md: '0 4px 6px -1px rgba(0,0,0,0.15), 0 2px 4px -2px rgba(0,0,0,0.15)',
      lg: '0 10px 15px -3px rgba(0,0,0,0.15), 0 4px 6px -4px rgba(0,0,0,0.15)',
      xl: '0 20px 25px -5px rgba(0,0,0,0.15), 0 8px 10px -6px rgba(0,0,0,0.15)',
    },
  },
  dramatic: {
    intensity: 'dramatic',
    values: {
      sm: '0 2px 4px 0 rgba(0,0,0,0.2)',
      md: '0 6px 12px -2px rgba(0,0,0,0.25), 0 3px 7px -3px rgba(0,0,0,0.2)',
      lg: '0 15px 25px -5px rgba(0,0,0,0.25), 0 8px 10px -6px rgba(0,0,0,0.2)',
      xl: '0 25px 50px -12px rgba(0,0,0,0.35)',
    },
  },
};

export const typeScaleRatios = [
  { label: 'Minor Second (1.067)', value: 1.067 },
  { label: 'Major Second (1.125)', value: 1.125 },
  { label: 'Minor Third (1.2)', value: 1.2 },
  { label: 'Major Third (1.25)', value: 1.25 },
  { label: 'Perfect Fourth (1.333)', value: 1.333 },
  { label: 'Augmented Fourth (1.414)', value: 1.414 },
  { label: 'Perfect Fifth (1.5)', value: 1.5 },
];
