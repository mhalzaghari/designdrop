import type { DesignSystem } from '../store/types';

function computeTypeScale(baseSize: number, ratio: number) {
  return {
    h1: Math.round(baseSize * Math.pow(ratio, 4)),
    h2: Math.round(baseSize * Math.pow(ratio, 3)),
    h3: Math.round(baseSize * Math.pow(ratio, 2)),
    h4: Math.round(baseSize * Math.pow(ratio, 1)),
    body: baseSize,
    small: Math.round(baseSize / ratio),
  };
}

function computeSpacingScale(unit: number, scale: number[]) {
  const uses = [
    'Inline padding, small gaps',
    'Icon spacing, tight padding',
    'Input padding, button padding',
    'Card padding, section gaps',
    'Component spacing, group gaps',
    'Section padding, large gaps',
    'Page section spacing',
    'Hero/major section spacing',
  ];
  return scale.map((mult, i) => ({
    name: `space-${i + 1}`,
    value: mult * unit,
    use: uses[i] || 'Custom spacing',
  }));
}

export function generateDesignMarkdown(system: DesignSystem): string {
  const { colors, typography, spacing, borders, shadows, toneVoice } = system;
  const typeScale = computeTypeScale(typography.baseSize, typography.scaleRatio);
  const spacingScale = computeSpacingScale(spacing.unit, spacing.scale);

  return `# ${system.name || 'Design System'}
${system.description ? `\n> ${system.description}\n` : ''}
## How to Use This File

Drop this file into your project root. When working with an AI coding assistant, reference it:

- "Follow the design system in design.md for all UI work"
- Add to your project instructions (CLAUDE.md, .cursorrules, etc.): "Always consult design.md before generating UI code"

All values are implementation-agnostic. Map them to your framework (Tailwind config, CSS variables, styled-components tokens, etc.).

---

## Color Palette

### Brand Colors

| Token | Value | Usage |
|-------|-------|-------|
| Primary | \`${colors.primary}\` | Main brand color, primary buttons, key actions |
| Primary Light | \`${colors.primaryLight}\` | Hover states, highlighted backgrounds |
| Primary Dark | \`${colors.primaryDark}\` | Active states, emphasis |
| Secondary | \`${colors.secondary}\` | Supporting brand color, secondary actions |
| Secondary Light | \`${colors.secondaryLight}\` | Secondary hover states |
| Secondary Dark | \`${colors.secondaryDark}\` | Secondary active states |
| Accent | \`${colors.accent}\` | Eye-catching highlights, badges, notifications |

### Neutral Colors

| Token | Value | Usage |
|-------|-------|-------|
| Background | \`${colors.background}\` | Page background |
| Surface | \`${colors.surface}\` | Cards, modals, elevated surfaces |
| Text | \`${colors.text}\` | Primary body text |
| Text Muted | \`${colors.textMuted}\` | Secondary text, placeholders, captions |
| Border | \`${colors.border}\` | Dividers, input borders, card outlines |

### Semantic Colors

| Token | Value | Usage |
|-------|-------|-------|
| Success | \`${colors.success}\` | Confirmations, positive actions |
| Warning | \`${colors.warning}\` | Cautions, pending states |
| Error | \`${colors.error}\` | Errors, destructive actions |
| Info | \`${colors.info}\` | Informational messages |

---

## Typography

### Font Families

- **Headings:** ${typography.headingFont}
- **Body:** ${typography.bodyFont}
- **Monospace/Code:** ${typography.monoFont}

### Type Scale (Base: ${typography.baseSize}px, Ratio: ${typography.scaleRatio})

| Level | Size | Weight | Usage |
|-------|------|--------|-------|
| H1 | ${typeScale.h1}px | ${typography.headingWeight} | Page titles |
| H2 | ${typeScale.h2}px | ${typography.headingWeight} | Section headings |
| H3 | ${typeScale.h3}px | ${typography.headingWeight} | Subsection headings |
| H4 | ${typeScale.h4}px | ${typography.headingWeight} | Card titles, labels |
| Body | ${typeScale.body}px | ${typography.bodyWeight} | Default paragraph text |
| Small | ${typeScale.small}px | ${typography.bodyWeight} | Captions, helper text |

### Line Height

- Base: ${typography.lineHeight}

---

## Spacing

**Base Unit:** ${spacing.unit}px | **Density:** ${spacing.density}

| Token | Value | Common Use |
|-------|-------|------------|
${spacingScale.map((s) => `| ${s.name} | ${s.value}px | ${s.use} |`).join('\n')}

---

## Borders & Radii

**Preset:** ${borders.radiusPreset}

| Token | Value |
|-------|-------|
| Small | ${borders.radiusValues.sm}px |
| Medium | ${borders.radiusValues.md}px |
| Large | ${borders.radiusValues.lg}px |
| XL | ${borders.radiusValues.xl}px |
| Full / Pill | ${borders.radiusValues.full}px |

**Default Border Width:** ${borders.widthDefault}px

---

## Shadows

**Intensity:** ${shadows.intensity}

| Token | Value |
|-------|-------|
| Small | \`${shadows.values.sm}\` |
| Medium | \`${shadows.values.md}\` |
| Large | \`${shadows.values.lg}\` |
| XL | \`${shadows.values.xl}\` |

---

## Tone & Voice

**Personality:** ${toneVoice.personality}

**Formality:** ${toneVoice.formality} | **Energy:** ${toneVoice.enthusiasm}

### Writing Examples

| Context | Example |
|---------|---------|
| Button text | "${toneVoice.examples.buttonText}" |
| Empty state | "${toneVoice.examples.emptyState}" |
| Error message | "${toneVoice.examples.errorMessage}" |
| Success message | "${toneVoice.examples.successMessage}" |

### Guidelines

- ${toneVoice.formality === 'casual' ? 'Use contractions and conversational language' : toneVoice.formality === 'formal' ? 'Use complete sentences and professional language' : 'Use a balanced mix of approachable and professional language'}
- ${toneVoice.enthusiasm === 'energetic' ? 'Exclamation points are welcome but use sparingly' : toneVoice.enthusiasm === 'understated' ? 'Keep punctuation neutral and measured' : 'Use moderate emphasis where appropriate'}
- Error messages should be ${toneVoice.formality === 'casual' ? 'helpful and empathetic — never blame the user' : toneVoice.formality === 'formal' ? 'clear, actionable, and include specific guidance' : 'clear and helpful with a human touch'}
- Success feedback should be ${toneVoice.enthusiasm === 'energetic' ? 'celebratory and encouraging' : toneVoice.enthusiasm === 'understated' ? 'brief and confirmatory' : 'positive and reassuring'}
`;
}

export function downloadMarkdown(content: string, filename = 'design.md') {
  const blob = new Blob([content], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
