import { useDesignStore } from '../../store/design-store';

export function PreviewColors() {
  const colors = useDesignStore((s) => s.system.colors);

  const swatches = [
    { label: 'Primary', value: colors.primary },
    { label: 'Primary Lt', value: colors.primaryLight },
    { label: 'Primary Dk', value: colors.primaryDark },
    { label: 'Secondary', value: colors.secondary },
    { label: 'Accent', value: colors.accent },
    { label: 'Background', value: colors.background },
    { label: 'Surface', value: colors.surface },
    { label: 'Border', value: colors.border },
    { label: 'Text', value: colors.text },
    { label: 'Muted', value: colors.textMuted },
    { label: 'Success', value: colors.success },
    { label: 'Warning', value: colors.warning },
    { label: 'Error', value: colors.error },
    { label: 'Info', value: colors.info },
  ];

  return (
    <div className="preview-section">
      <div className="preview-section-title">Color Palette</div>
      <div className="preview-swatch-grid">
        {swatches.map((swatch, i) => (
          <div key={i} className="preview-swatch">
            <div className="preview-swatch-color" style={{ background: swatch.value }} />
            <div className="preview-swatch-label">{swatch.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

