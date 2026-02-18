export interface ColorPalette {
  primary: string;
  primaryLight: string;
  primaryDark: string;
  secondary: string;
  secondaryLight: string;
  secondaryDark: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  textMuted: string;
  border: string;
  success: string;
  warning: string;
  error: string;
  info: string;
}

export interface TypographySystem {
  headingFont: string;
  bodyFont: string;
  monoFont: string;
  baseSize: number;
  scaleRatio: number;
  headingWeight: number;
  bodyWeight: number;
  lineHeight: number;
}

export type SpacingDensity = 'tight' | 'default' | 'relaxed';

export interface SpacingSystem {
  density: SpacingDensity;
  unit: number;
  scale: number[];
}

export type BorderRadiusPreset = 'sharp' | 'slightly-rounded' | 'rounded' | 'pill';

export interface BorderSystem {
  radiusPreset: BorderRadiusPreset;
  radiusValues: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
    full: number;
  };
  widthDefault: number;
}

export type ShadowIntensity = 'none' | 'subtle' | 'medium' | 'dramatic';

export interface ShadowSystem {
  intensity: ShadowIntensity;
  values: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
}

export interface ToneVoice {
  personality: string;
  formality: 'casual' | 'neutral' | 'formal';
  enthusiasm: 'understated' | 'balanced' | 'energetic';
  examples: {
    buttonText: string;
    emptyState: string;
    errorMessage: string;
    successMessage: string;
  };
}

export interface DesignSystem {
  name: string;
  description: string;
  vibeId: string;
  themeId: string | null;
  colors: ColorPalette;
  typography: TypographySystem;
  spacing: SpacingSystem;
  borders: BorderSystem;
  shadows: ShadowSystem;
  toneVoice: ToneVoice;
}

export interface Vibe {
  id: string;
  name: string;
  description: string;
  emoji: string;
  recommended?: boolean;
  tokens: DesignSystem;
}

export interface ThemeOverlay {
  id: string;
  name: string;
  description: string;
  emoji: string;
  overrides: DeepPartial<DesignSystem>;
}

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};
