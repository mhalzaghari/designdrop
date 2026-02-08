import { useState } from 'react';
import { useDesignStore } from '../../store/design-store';
import { TemplateSelector } from '../controls/TemplateSelector';
import { ThemeSelector } from '../controls/ThemeSelector';
import { ColorControls } from '../controls/ColorControls';
import { TypographyControls } from '../controls/TypographyControls';
import { SpacingControls } from '../controls/SpacingControls';
import { BorderControls } from '../controls/BorderControls';
import { ShadowControls } from '../controls/ShadowControls';
import { ToneVoiceControls } from '../controls/ToneVoiceControls';
import { ExportButton } from '../export/ExportButton';

interface SectionProps {
  title: string;
  subtitle?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

function Section({ title, subtitle, defaultOpen = false, children }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-200/60">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 group"
      >
        <div>
          <span className="text-[15px] font-semibold text-gray-900">{title}</span>
          {subtitle && <span className="text-[13px] text-gray-400 ml-2">{subtitle}</span>}
        </div>
        <svg
          className={`w-4 h-4 text-gray-300 group-hover:text-gray-500 transition-all duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-200 ${
          open ? 'max-h-[3000px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 pb-6 pt-0">{children}</div>
      </div>
    </div>
  );
}

export function Sidebar() {
  const name = useDesignStore((s) => s.system.name);
  const description = useDesignStore((s) => s.system.description);
  const updateName = useDesignStore((s) => s.updateName);
  const updateDescription = useDesignStore((s) => s.updateDescription);

  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-6 py-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center shadow-sm">
              <span className="text-white text-lg font-bold">D</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">DesignDrop</h1>
              <p className="text-sm text-gray-400">Build your design system, export a design.md</p>
            </div>
          </div>

          <div className="space-y-3">
            <input
              type="text"
              value={name}
              onChange={(e) => updateName(e.target.value)}
              placeholder="Name your design system"
              className="w-full text-lg font-semibold bg-transparent border-0 px-0 py-1 focus:outline-none placeholder:text-gray-300 text-gray-900"
            />
            <input
              type="text"
              value={description}
              onChange={(e) => updateDescription(e.target.value)}
              placeholder="Brief description (optional)"
              className="w-full text-sm bg-transparent border-0 px-0 py-0 focus:outline-none placeholder:text-gray-300 text-gray-500"
            />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="max-w-3xl mx-auto px-6 py-8 space-y-4">
        {/* Step 1: Pick a starting point — always visible */}
        <Section title="1. Pick a template" defaultOpen={true}>
          <TemplateSelector />
        </Section>

        <Section title="2. Choose a mood" subtitle="optional" defaultOpen={true}>
          <ThemeSelector />
        </Section>

        {/* Step 2: Fine-tune */}
        <Section title="3. Fine-tune colors" defaultOpen={false}>
          <ColorControls />
        </Section>

        <Section title="4. Typography" defaultOpen={false}>
          <TypographyControls />
        </Section>

        {/* Layout feel */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Section title="Spacing" defaultOpen={true}>
            <SpacingControls />
          </Section>
          <Section title="Corners" defaultOpen={true}>
            <BorderControls />
          </Section>
          <Section title="Shadows" defaultOpen={true}>
            <ShadowControls />
          </Section>
        </div>

        <Section title="5. Tone & voice" subtitle="optional" defaultOpen={false}>
          <ToneVoiceControls />
        </Section>

        {/* Export */}
        <div className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-200/60 p-6">
          <ExportButton />
        </div>
      </div>
    </div>
  );
}
