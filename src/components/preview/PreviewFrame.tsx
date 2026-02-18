import { useEffect, useRef } from 'react';
import { useDesignStore } from '../../store/design-store';
import { applyDesignTokens } from '../../lib/css-var-bridge';
import { loadFonts } from '../../lib/font-loader';
import { PreviewNavigation } from './PreviewNavigation';
import { PreviewTypography } from './PreviewTypography';
import { PreviewButtons } from './PreviewButtons';
import { PreviewCards } from './PreviewCards';
import { PreviewTable } from './PreviewTable';
import { PreviewForms } from './PreviewForms';
import '../../styles/preview.css';

interface PreviewFrameProps {
  step?: number;
  colorFocus?: string;
}

export function PreviewFrame({ step, colorFocus }: PreviewFrameProps) {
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

  // Auto-scroll to the primary section for the active step (or color sub-step)
  // Some steps share a scroll target (e.g. typography → hero, spacing → cards)
  const scrollStepMap: Record<number, number> = { 3: 2, 5: 7 };

  useEffect(() => {
    if (!containerRef.current) return;
    let anchor: Element | null = null;
    if (colorFocus) {
      anchor = containerRef.current.querySelector(`[data-color-anchor="${colorFocus}"]`);
    } else if (step != null) {
      const targetStep = scrollStepMap[step] ?? step;
      anchor = containerRef.current.querySelector(`[data-step-anchor="${targetStep}"]`);
    }
    if (anchor) {
      const timer = setTimeout(() => {
        anchor!.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [step, colorFocus]);

  return (
    <div ref={containerRef} className="preview-container" data-active-step={step} data-color-focus={colorFocus}>
      <div className="preview-highlight-group" data-highlight="vibe,fonts,typography,c-brand,c-neutral,borders,spacing" data-step-anchor="4" data-color-anchor="brand">
        <PreviewNavigation />
      </div>
      <div className="preview-highlight-group" data-highlight="vibe,fonts,typography,c-brand,c-neutral,spacing" data-step-anchor="2" data-color-anchor="neutrals">
        <PreviewTypography />
      </div>
      <hr className="preview-divider" />
      <div className="preview-highlight-group" data-highlight="vibe,c-brand,c-neutral,c-semantic,borders,shadows,spacing" data-step-anchor="7" data-color-anchor="semantic">
        <PreviewCards />
      </div>
      <div className="preview-highlight-group" data-highlight="vibe,c-neutral,c-semantic,borders,spacing" data-step-anchor="6">
        <PreviewTable />
      </div>
      <div className="preview-highlight-group" data-highlight="vibe,c-brand,c-neutral,c-semantic,borders,shadows,spacing">
        <PreviewButtons />
      </div>
      <hr className="preview-divider" />
      <div className="preview-highlight-group" data-highlight="vibe,c-brand,c-neutral,borders,spacing">
        <PreviewForms />
      </div>
    </div>
  );
}
