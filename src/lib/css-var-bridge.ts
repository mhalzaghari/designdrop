import type { DesignSystem } from '../store/types';

export function applyDesignTokens(element: HTMLElement, system: DesignSystem) {
  const { colors, typography, spacing, borders, shadows } = system;

  const vars: Record<string, string> = {
    // Colors
    '--dd-primary': colors.primary,
    '--dd-primary-light': colors.primaryLight,
    '--dd-primary-dark': colors.primaryDark,
    '--dd-secondary': colors.secondary,
    '--dd-secondary-light': colors.secondaryLight,
    '--dd-secondary-dark': colors.secondaryDark,
    '--dd-accent': colors.accent,
    '--dd-bg': colors.background,
    '--dd-surface': colors.surface,
    '--dd-text': colors.text,
    '--dd-text-muted': colors.textMuted,
    '--dd-border': colors.border,
    '--dd-success': colors.success,
    '--dd-warning': colors.warning,
    '--dd-error': colors.error,
    '--dd-info': colors.info,

    // Typography
    '--dd-font-heading': `"${typography.headingFont}", system-ui, sans-serif`,
    '--dd-font-body': `"${typography.bodyFont}", system-ui, sans-serif`,
    '--dd-font-mono': `"${typography.monoFont}", monospace`,
    '--dd-font-size-base': `${typography.baseSize}px`,
    '--dd-font-weight-heading': `${typography.headingWeight}`,
    '--dd-font-weight-body': `${typography.bodyWeight}`,
    '--dd-line-height': `${typography.lineHeight}`,

    // Type scale
    '--dd-font-size-h1': `${Math.round(typography.baseSize * Math.pow(typography.scaleRatio, 4))}px`,
    '--dd-font-size-h2': `${Math.round(typography.baseSize * Math.pow(typography.scaleRatio, 3))}px`,
    '--dd-font-size-h3': `${Math.round(typography.baseSize * Math.pow(typography.scaleRatio, 2))}px`,
    '--dd-font-size-h4': `${Math.round(typography.baseSize * Math.pow(typography.scaleRatio, 1))}px`,
    '--dd-font-size-body': `${typography.baseSize}px`,
    '--dd-font-size-small': `${Math.round(typography.baseSize / typography.scaleRatio)}px`,

    // Spacing
    ...Object.fromEntries(
      spacing.scale.map((mult, i) => [`--dd-space-${i + 1}`, `${mult * spacing.unit}px`])
    ),

    // Borders
    '--dd-radius-sm': `${borders.radiusValues.sm}px`,
    '--dd-radius-md': `${borders.radiusValues.md}px`,
    '--dd-radius-lg': `${borders.radiusValues.lg}px`,
    '--dd-radius-xl': `${borders.radiusValues.xl}px`,
    '--dd-radius-full': `${borders.radiusValues.full}px`,
    '--dd-border-width': `${borders.widthDefault}px`,

    // Shadows
    '--dd-shadow-sm': shadows.values.sm,
    '--dd-shadow-md': shadows.values.md,
    '--dd-shadow-lg': shadows.values.lg,
    '--dd-shadow-xl': shadows.values.xl,
  };

  for (const [prop, value] of Object.entries(vars)) {
    element.style.setProperty(prop, value);
  }
}
