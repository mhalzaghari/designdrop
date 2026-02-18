import { HexColorPicker, HexColorInput } from 'react-colorful';
import { useDesignStore } from '../../store/design-store';
import type { ColorPalette } from '../../store/types';
import { getTextColorForBg } from '../../lib/color-utils';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';

interface ColorSwatchProps {
  label: string;
  colorKey: keyof ColorPalette;
  value: string;
  onChange: (key: keyof ColorPalette, value: string) => void;
}

function ColorSwatch({ label, colorKey, value, onChange }: ColorSwatchProps) {
  const textColor = getTextColorForBg(value);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className="flex items-center gap-2 w-full rounded-lg p-1.5 hover:bg-accent transition-colors duration-150 group cursor-pointer"
        >
          <div
            className="w-7 h-7 rounded-lg flex-shrink-0 shadow-sm ring-1 ring-black/10"
            style={{ backgroundColor: value }}
          />
          <div className="text-left min-w-0 flex-1">
            <div className="text-xs font-medium text-muted-foreground group-hover:text-foreground truncate">{label}</div>
            <div className="text-[10px] text-muted-foreground font-mono uppercase">{value}</div>
          </div>
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[200px] p-2.5">
        <HexColorPicker color={value} onChange={(c) => onChange(colorKey, c)} style={{ width: '100%' }} />
        <div className="mt-2 flex items-center gap-1.5 bg-accent rounded-lg px-2 py-1">
          <span className="text-[10px] text-muted-foreground font-mono">#</span>
          <HexColorInput
            color={value}
            onChange={(c) => onChange(colorKey, c)}
            className="w-full text-xs font-mono bg-transparent border-0 focus:outline-none uppercase text-foreground"
          />
        </div>
        <div
          className="mt-1.5 px-2.5 py-1 rounded-lg text-xs text-center font-medium"
          style={{ backgroundColor: value, color: textColor }}
        >
          Aa Preview
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function ColorControls() {
  const colors = useDesignStore((s) => s.system.colors);
  const updateColors = useDesignStore((s) => s.updateColors);

  const handleChange = (key: keyof ColorPalette, value: string) => {
    updateColors({ [key]: value });
  };

  const groups: { title: string; items: { label: string; key: keyof ColorPalette }[] }[] = [
    {
      title: 'Brand',
      items: [
        { label: 'Primary', key: 'primary' },
        { label: 'Primary Light', key: 'primaryLight' },
        { label: 'Primary Dark', key: 'primaryDark' },
        { label: 'Secondary', key: 'secondary' },
        { label: 'Accent', key: 'accent' },
      ],
    },
    {
      title: 'Neutral',
      items: [
        { label: 'Background', key: 'background' },
        { label: 'Surface', key: 'surface' },
        { label: 'Text', key: 'text' },
        { label: 'Text Muted', key: 'textMuted' },
        { label: 'Border', key: 'border' },
      ],
    },
    {
      title: 'Semantic',
      items: [
        { label: 'Success', key: 'success' },
        { label: 'Warning', key: 'warning' },
        { label: 'Error', key: 'error' },
        { label: 'Info', key: 'info' },
      ],
    },
  ];

  return (
    <div className="space-y-3">
      {groups.map((group) => (
        <div key={group.title}>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1 px-1.5">
            {group.title}
          </div>
          <div className="space-y-0.5">
            {group.items.map((item) => (
              <ColorSwatch
                key={item.key}
                label={item.label}
                colorKey={item.key}
                value={colors[item.key]}
                onChange={handleChange}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
