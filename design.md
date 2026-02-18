# DesignDrop Development Guidelines

## Project Overview

DesignDrop is a design system generator with an onboarding wizard. Users select a template (color palette + style) and font pairing, then see a live preview of their design system.

**Core UX Principle:** Preview-first, selection-secondary. The live preview is the hero; selection controls are compact and supportive.

---

## Layout Architecture

### Onboarding Flow (Split Layout)

```
┌─────────────────────────────────────────────────────────────┐
│ LEFT PANEL (360px fixed)  │  RIGHT PANEL (fluid)           │
│                           │                                 │
│ - Logo + Step indicator   │  LIVE PREVIEW                  │
│ - Title + Subtitle        │                                 │
│ - Selection options       │  Shows real-time updates       │
│ - Continue button         │  as user makes selections      │
│                           │                                 │
└─────────────────────────────────────────────────────────────┘
```

- Left panel: `w-[360px] h-screen` fixed, white background, right border
- Right panel: fluid width, gray-50 background, contains preview frame
- NO page scrolling - panels scroll internally if needed

---

## Spacing System

Use Tailwind's default scale consistently:

| Token | Value | Use for |
|-------|-------|---------|
| `gap-1.5` | 6px | Icon + text pairs, tight groupings |
| `gap-2` | 8px | Swatches, badges, small elements |
| `gap-3` | 12px | Cards in grid, list items |
| `gap-4` | 16px | Sections within a component |
| `gap-6` | 24px | Major sections, panel padding |
| `gap-8` | 32px | Large section breaks |

### Panel Padding
- Left panel: `p-6` (24px all sides)
- Preview container: `p-6` or `p-8`
- Cards: `p-4` (16px internal padding)

### Vertical Rhythm
- Title to subtitle: `mb-1`
- Subtitle to content: `mb-6`
- Between card sections: `mb-3`
- Footer separator: `pt-6 border-t`

---

## Component Specifications

### Template Cards (Compact)

```jsx
<button className={`
  w-full p-4 rounded-xl border-2 transition-all duration-150 text-left
  ${selected
    ? 'border-blue-600 bg-blue-50 shadow-sm'
    : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'}
`}>
  {/* Content */}
</button>
```

**Dimensions:**
- Grid: `grid-cols-2 gap-3`
- Card padding: `p-4` (16px)
- Border radius: `rounded-xl` (12px)
- Border: `border-2` (visible selection state)

**Color Swatches:**
- Size: `w-8 h-8` (32px × 32px)
- Gap: `gap-2` (8px)
- Border radius: `rounded-lg` (8px)
- Border: `border border-black/10` (subtle definition)

**Empty/Scratch Swatches:**
- Same size as colored swatches
- Style: `border-2 border-dashed border-gray-300 bg-gray-50`

### Font Options (Compact List)

```jsx
<button className={`
  w-full px-4 py-3 rounded-xl border-2 transition-all duration-150
  flex items-center justify-between
  ${selected
    ? 'border-blue-600 bg-blue-50'
    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'}
`}>
  <span className="text-sm text-gray-600">{fontName}</span>
  <span className="text-xl font-bold" style={{fontFamily}}>Aa</span>
</button>
```

**Dimensions:**
- Full width, single column list
- Padding: `px-4 py-3`
- Gap between items: `gap-2` or `space-y-2`

### Onboarding Step Header

Every step screen uses the same header structure inside the left panel:

```jsx
<div className="px-6 pt-6 pb-4">
  <h2 className="text-base font-semibold text-gray-900">
    Step title here
  </h2>
  <p className="text-[13px] text-gray-400 mt-1">
    Short subtitle — one line max
  </p>
</div>
```

- Title: `text-base font-semibold text-gray-900`
- Subtitle: `text-[13px] text-gray-400 mt-1`
- Padding: `px-6 pt-6 pb-4` (consistent across all steps)

### Onboarding Step Footer (Back + Continue)

The footer sits at the bottom of the left panel with a top border. Back and Continue are **side by side**, not stacked.

```jsx
<div className="px-6 py-6 border-t border-gray-200">
  <div className="flex items-center gap-3">
    {/* Back button — only shown on steps 2-5 */}
    <button
      onClick={onBack}
      className="px-5 py-3.5 rounded-xl text-[15px] font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all duration-150"
    >
      Back
    </button>
    {/* Continue button — takes remaining space */}
    <button
      onClick={onContinue}
      className="flex-1 py-3.5 rounded-xl text-[15px] font-semibold bg-gray-900 text-white hover:bg-gray-800 active:scale-[0.98] shadow-sm transition-all duration-150"
    >
      Continue
    </button>
  </div>
</div>
```

- Footer padding: `px-6 py-6`
- Border: `border-t border-gray-200`
- Button height: `py-3.5` (comfortable, prominent tap target)
- Button font: `text-[15px]` (slightly larger than body text)
- Button radius: `rounded-xl`
- Continue: `flex-1 font-semibold bg-gray-900 text-white shadow-sm`
- Back: `px-5 font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-100` (ghost style, not a tiny link)
- Step 1 (Vibe): No back button, continue is full width
- Step 5 (Shadows): Continue label changes to "Finish & Open Editor"

### Step Indicator (Top Bar)

Simple text label, not dots. Positioned in the top bar next to the logo. Slightly larger and more visible than before.

```jsx
<div className="flex items-center gap-2">
  <span className="text-sm text-gray-500 font-medium">Step {step}</span>
  <span className="text-sm text-gray-300">/ {totalSteps}</span>
</div>
```

- Top bar padding: `px-6 py-3.5`
- Step number: `text-sm text-gray-500 font-medium`
- Total: `text-sm text-gray-300`

- Style: `text-xs text-gray-400`
- No dots, no progress bars — just clean text
- Positioned on the right side of the top bar

---

## Color Tokens

### UI Colors
- Primary: `blue-600` (buttons, selected states, active indicators)
- Primary hover: `blue-700`
- Primary light: `blue-50` (selected card backgrounds)
- Border default: `gray-200`
- Border hover: `gray-300`
- Text primary: `gray-900`
- Text secondary: `gray-600`
- Text muted: `gray-500`
- Background subtle: `gray-50`

### Selection States
- Default: `border-gray-200 bg-white`
- Hover: `border-gray-300 bg-gray-50`
- Selected: `border-blue-600 bg-blue-50 shadow-sm`

---

## Typography

### Headings in UI
- Page title: `text-lg font-semibold text-gray-900`
- Section label: `text-xs font-medium text-gray-400 uppercase tracking-wide`
- Card title: `text-sm font-semibold text-gray-900`

### Body Text
- Primary: `text-sm text-gray-600`
- Muted: `text-sm text-gray-500`
- Small/Labels: `text-xs text-gray-500`

### Badges
- Recommended: `text-[10px] font-medium text-blue-600 uppercase tracking-wide`

---

## Transitions

All interactive elements should have smooth transitions:

```
transition-all duration-150
```

For press/active states on buttons:
```
active:scale-[0.98]
```


---

## File Structure

```
src/
├── components/
│   ├── onboarding/
│   │   ├── OnboardingLayout.tsx    # Split layout wrapper
│   │   ├── CompactTemplateCard.tsx # Template selection card
│   │   └── CompactFontOption.tsx   # Font selection list item
│   ├── template-selection/
│   │   └── TemplateSelectionScreen.tsx
│   ├── font-selection/
│   │   └── FontSelectionScreen.tsx
│   └── preview/
│       ├── PreviewFrame.tsx
│       ├── PreviewTypography.tsx
│       ├── PreviewButtons.tsx
│       ├── PreviewCards.tsx
│       └── PreviewForms.tsx
├── styles/
│   └── preview.css                 # Preview component styles
└── store/
    └── design-store.ts             # Zustand store for selections
```

---

## Common Mistakes to Avoid

1. **Cramped cards** - Always use `p-4` minimum for clickable cards
2. **Tiny swatches** - Color swatches should be `w-8 h-8` minimum for visibility
3. **No hover states** - Every clickable element needs hover feedback
4. **Missing transitions** - Use `transition-all duration-150` on interactive elements
5. **Panel without padding** - Left panel needs `p-6` padding, don't let content touch edges
6. **Long subtitles** - Keep instructional text short, one line max
7. **Invisible selection** - Selected state must have clear visual difference (border + bg change)
8. **Inconsistent border-radius** - Use `rounded-xl` (12px) for cards, `rounded-lg` (8px) for swatches

---

## Preview Section Guidelines

The preview should:
- Be visible without scrolling on 900px viewport height
- Update instantly when selections change
- Feel like viewing a real UI, not a preview widget
- Have subtle container styling (shadow, border) to frame it

Preview container:
```jsx
<div className="bg-gray-50 h-full p-6 overflow-y-auto">
  <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-3">
    Live Preview
  </p>
  <div className="bg-white rounded-2xl shadow-lg ring-1 ring-black/5 overflow-hidden">
    <PreviewFrame />
  </div>
</div>
```

---

## Responsive Behavior

**Desktop (≥1024px):** Side-by-side split layout (default)

**Tablet (768-1023px):**
- Narrower left panel (300px)
- Or stack vertically with collapsible selection

**Mobile (<768px):**
- Full-screen steps (wizard pattern)
- Preview accessible via tab/toggle
- Future enhancement

---

## Quick Reference: Copy-Paste Snippets

### Onboarding continue button (full-width, step 1)
```jsx
<button className="w-full py-3.5 rounded-xl text-[15px] font-semibold bg-gray-900 text-white hover:bg-gray-800 active:scale-[0.98] shadow-sm transition-all duration-150">
  Continue
</button>
```

### Onboarding back button (ghost)
```jsx
<button className="px-5 py-3.5 rounded-xl text-[15px] font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all duration-150">
  Back
</button>
```

### Selection card (template style)
```jsx
<button className={`w-full p-4 rounded-xl border-2 transition-all duration-150 text-left ${selected ? 'border-blue-600 bg-blue-50 shadow-sm' : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'}`}>
```

### Color swatch
```jsx
<div className="w-8 h-8 rounded-lg border border-black/10" style={{ backgroundColor: color }} />
```

### Section label
```jsx
<p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-3">Section Name</p>
```