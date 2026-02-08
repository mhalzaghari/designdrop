import { useEffect, useRef } from 'react';
import { useDesignStore } from '../../store/design-store';
import { applyDesignTokens } from '../../lib/css-var-bridge';
import { loadFonts } from '../../lib/font-loader';
import { PreviewTypography } from './PreviewTypography';
import { PreviewButtons } from './PreviewButtons';
import { PreviewCards } from './PreviewCards';
import { PreviewForms } from './PreviewForms';
import '../../styles/preview.css';

export function PreviewFrame() {
  const system = useDesignStore((s) => s.system);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      applyDesignTokens(containerRef.current, system);
    }
  }, [system]);

  // Load fonts whenever they change
  useEffect(() => {
    loadFonts([
      system.typography.headingFont,
      system.typography.bodyFont,
      system.typography.monoFont,
    ]);
  }, [system.typography.headingFont, system.typography.bodyFont, system.typography.monoFont]);

  return (
    <div ref={containerRef} className="preview-container">
      <PreviewTypography />
      <PreviewButtons />
      <PreviewCards />
      <PreviewForms />
    </div>
  );
}
