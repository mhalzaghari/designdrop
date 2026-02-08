import { create } from 'zustand';
import type {
  DesignSystem,
  ColorPalette,
  TypographySystem,
  SpacingDensity,
  BorderRadiusPreset,
  ShadowIntensity,
  ToneVoice,
} from './types';
import { templates } from '../data/templates';
import { themes } from '../data/themes';
import { spacingPresets, borderPresets, shadowPresets } from '../data/defaults';
import { deepMerge } from '../lib/deep-merge';

const defaultTemplate = templates[0];

interface DesignStore {
  system: DesignSystem;

  // Template & theme
  selectTemplate: (templateId: string) => void;
  applyTheme: (themeId: string | null) => void;

  // Granular updates
  updateColors: (colors: Partial<ColorPalette>) => void;
  updateTypography: (typo: Partial<TypographySystem>) => void;
  updateSpacing: (density: SpacingDensity) => void;
  updateBorders: (preset: BorderRadiusPreset) => void;
  updateShadows: (intensity: ShadowIntensity) => void;
  updateToneVoice: (tone: Partial<ToneVoice>) => void;
  updateName: (name: string) => void;
  updateDescription: (description: string) => void;

  // Reset
  reset: () => void;
}

export const useDesignStore = create<DesignStore>((set, get) => ({
  system: { ...defaultTemplate.tokens },

  selectTemplate: (templateId) => {
    const template = templates.find((t) => t.id === templateId);
    if (!template) return;

    const currentThemeId = get().system.themeId;
    let newSystem = { ...template.tokens, name: get().system.name, description: get().system.description };

    // Re-apply current theme if one is selected
    if (currentThemeId) {
      const theme = themes.find((t) => t.id === currentThemeId);
      if (theme) {
        newSystem = deepMerge(newSystem, theme.overrides as Partial<DesignSystem>) as DesignSystem;
        newSystem.themeId = currentThemeId;
      }
    }

    set({ system: newSystem });
  },

  applyTheme: (themeId) => {
    const currentSystem = get().system;
    const template = templates.find((t) => t.id === currentSystem.templateId);
    if (!template) return;

    // Start from the template base
    let newSystem = { ...template.tokens, name: currentSystem.name, description: currentSystem.description };

    if (themeId) {
      const theme = themes.find((t) => t.id === themeId);
      if (theme) {
        newSystem = deepMerge(newSystem, theme.overrides as Partial<DesignSystem>) as DesignSystem;
      }
    }

    newSystem.themeId = themeId;
    set({ system: newSystem });
  },

  updateColors: (colors) =>
    set((state) => ({
      system: {
        ...state.system,
        colors: { ...state.system.colors, ...colors },
      },
    })),

  updateTypography: (typo) =>
    set((state) => ({
      system: {
        ...state.system,
        typography: { ...state.system.typography, ...typo },
      },
    })),

  updateSpacing: (density) =>
    set((state) => ({
      system: {
        ...state.system,
        spacing: spacingPresets[density] || state.system.spacing,
      },
    })),

  updateBorders: (preset) =>
    set((state) => ({
      system: {
        ...state.system,
        borders: borderPresets[preset] || state.system.borders,
      },
    })),

  updateShadows: (intensity) =>
    set((state) => ({
      system: {
        ...state.system,
        shadows: shadowPresets[intensity] || state.system.shadows,
      },
    })),

  updateToneVoice: (tone) =>
    set((state) => ({
      system: {
        ...state.system,
        toneVoice: {
          ...state.system.toneVoice,
          ...tone,
          examples: {
            ...state.system.toneVoice.examples,
            ...(tone.examples || {}),
          },
        },
      },
    })),

  updateName: (name) =>
    set((state) => ({
      system: { ...state.system, name },
    })),

  updateDescription: (description) =>
    set((state) => ({
      system: { ...state.system, description },
    })),

  reset: () => set({ system: { ...defaultTemplate.tokens } }),
}));
