import { HexColorPicker, HexColorInput } from 'react-colorful';
import { useState, useRef, useEffect } from 'react';
import { useDesignStore } from '../../store/design-store';
import type { ColorPalette } from '../../store/types';
import { getTextColorForBg } from '../../lib/color-utils';

interface ColorSwatchProps {
  label: string;
  colorKey: keyof ColorPalette;
  value: string;
  onChange: (key: keyof ColorPalette, value: string) => void;
}

function ColorSwatch({ label, colorKey, value, onChange }: ColorSwatchProps) {
  const [open, setOpen] = useState(false);
  const textColor = getTextColorForBg(value);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open]);

  return (
    <div className="relative" ref={popoverRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2.5 w-full rounded-lg p-2 hover:bg-gray-50 transition-colors group"
      >
        <div
          className="w-8 h-8 rounded-md flex-shrink-0 shadow-sm ring-1 ring-black/10"
          style={{ backgroundColor: value }}
        />
        <div className="text-left min-w-0 flex-1">
          <div className="text-[12px] font-medium text-gray-600 group-hover:text-gray-900 truncate">{label}</div>
          <div className="text-[10px] text-gray-400 font-mono uppercase">{value}</div>
        </div>
      </button>

      {open && (
        <div className="absolute z-50 mt-1 p-3 bg-white rounded-xl shadow-2xl border border-gray-200/80 left-0 w-[220px]">
          <HexColorPicker color={value} onChange={(c) => onChange(colorKey, c)} style={{ width: '100%' }} />
          <div className="mt-3 flex items-center gap-2 bg-gray-50 rounded-lg px-2 py-1.5">
            <span className="text-[11px] text-gray-400 font-mono">#</span>
            <HexColorInput
              color={value}
              onChange={(c) => onChange(colorKey, c)}
              className="w-full text-xs font-mono bg-transparent border-0 focus:outline-none uppercase text-gray-700"
            />
          </div>
          <div
            className="mt-2 px-3 py-1.5 rounded-lg text-xs text-center font-medium"
            style={{ backgroundColor: value, color: textColor }}
          >
            Aa Preview
          </div>
        </div>
      )}
    </div>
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
    <div className="space-y-5">
      {groups.map((group) => (
        <div key={group.title}>
          <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5 px-2">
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
