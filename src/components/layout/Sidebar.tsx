import { useState } from 'react';
import { useDesignStore } from '../../store/design-store';
import { ColorControls } from '../controls/ColorControls';
import { TypographyControls } from '../controls/TypographyControls';
import { SpacingControls } from '../controls/SpacingControls';
import { BorderControls } from '../controls/BorderControls';
import { ShadowControls } from '../controls/ShadowControls';
import { ExportButton } from '../export/ExportButton';
import { Input } from '@/components/ui/input';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible';
import { Separator } from '@/components/ui/separator';
import { ChevronDown } from 'lucide-react';

interface SectionProps {
  title: string;
  subtitle?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

function Section({ title, subtitle, defaultOpen = false, children }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="bg-white rounded-xl shadow-sm ring-1 ring-border/60">
      <CollapsibleTrigger className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-accent transition-colors duration-150 group cursor-pointer">
        <div>
          <span className="text-sm font-semibold text-foreground">{title}</span>
          {subtitle && <span className="text-xs text-muted-foreground ml-2">{subtitle}</span>}
        </div>
        <ChevronDown className={`w-4 h-4 text-muted-foreground group-hover:text-foreground transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="px-4 pb-4 pt-0">{children}</div>
      </CollapsibleContent>
    </Collapsible>
  );
}

export function Sidebar() {
  const name = useDesignStore((s) => s.system.name);
  const description = useDesignStore((s) => s.system.description);
  const updateName = useDesignStore((s) => s.updateName);
  const updateDescription = useDesignStore((s) => s.updateDescription);

  return (
    <div className="w-[380px] flex-shrink-0 border-r border-border bg-background overflow-y-auto h-full">
      {/* Header */}
      <div className="px-5 py-5">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center shadow-sm">
            <span className="text-white text-base font-bold">D</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground tracking-tight leading-tight">DesignDrop</h1>
            <p className="text-xs text-muted-foreground leading-tight">Build your design system, export a design.md</p>
          </div>
        </div>

        <div className="space-y-2">
          <Input
            type="text"
            value={name}
            onChange={(e) => updateName(e.target.value)}
            placeholder="Name your design system"
            className="h-9 text-base font-semibold"
          />
          <Input
            type="text"
            value={description}
            onChange={(e) => updateDescription(e.target.value)}
            placeholder="Brief description (optional)"
            className="h-8 text-sm text-muted-foreground"
          />
        </div>
      </div>
      <Separator />

      {/* Controls */}
      <div className="px-5 py-5 space-y-3">
        <Section title="Fonts & Typography" defaultOpen={true}>
          <TypographyControls />
        </Section>

        <Section title="Colors" defaultOpen={false}>
          <ColorControls />
        </Section>

        <Section title="Spacing" defaultOpen={false}>
          <SpacingControls />
        </Section>

        <Section title="Corners" defaultOpen={false}>
          <BorderControls />
        </Section>

        <Section title="Shadows" defaultOpen={false}>
          <ShadowControls />
        </Section>

        {/* Export */}
        <div className="bg-background rounded-xl shadow-sm ring-1 ring-border/60 p-4">
          <ExportButton />
        </div>
      </div>
    </div>
  );
}
