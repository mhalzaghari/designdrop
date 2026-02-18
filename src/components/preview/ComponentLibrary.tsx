import { useEffect, useRef } from 'react';
import { useDesignStore } from '../../store/design-store';
import { applyDesignTokens } from '../../lib/css-var-bridge';
import { loadFonts } from '../../lib/font-loader';
import { PreviewColors } from './PreviewColors';
import { PreviewTypography } from './PreviewTypography';
import { PreviewButtons } from './PreviewButtons';
import { PreviewCards } from './PreviewCards';
import { PreviewTabs } from './PreviewTabs';
import { PreviewAvatars } from './PreviewAvatars';
import { PreviewProgress } from './PreviewProgress';
import { PreviewDialog } from './PreviewDialog';
import { PreviewList } from './PreviewList';
import { PreviewTable } from './PreviewTable';
import { PreviewForms } from './PreviewForms';
import '../../styles/preview.css';

export function ComponentLibrary() {
  const system = useDesignStore((s) => s.system);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      applyDesignTokens(containerRef.current, system);
    }
  }, [system]);

  useEffect(() => {
    loadFonts([
      system.typography.headingFont,
      system.typography.bodyFont,
      system.typography.monoFont,
    ]);
  }, [system.typography.headingFont, system.typography.bodyFont, system.typography.monoFont]);

  return (
    <div ref={containerRef} className="preview-container">
      <PreviewColors />
      <hr className="preview-divider" />
      <PreviewTypography />
      <hr className="preview-divider" />
      <PreviewButtons />
      <PreviewTabs />
      <PreviewAvatars />
      <PreviewProgress />
      <hr className="preview-divider" />
      <PreviewCards />
      <PreviewTable />
      <PreviewList />
      <hr className="preview-divider" />
      <PreviewDialog />
      <PreviewForms />
    </div>
  );
}

