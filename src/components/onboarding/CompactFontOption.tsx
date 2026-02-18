import type { FontPairing } from '../../data/font-pairings';
import { Check } from 'lucide-react';

interface CompactFontOptionProps {
  pairing: FontPairing;
  isSelected: boolean;
  onSelect: (pairingId: string) => void;
}

export function CompactFontOption({ pairing, isSelected, onSelect }: CompactFontOptionProps) {
  return (
    <button
      onClick={() => onSelect(pairing.id)}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-left ${
        isSelected ? 'bg-blue-50/60 ring-1 ring-blue-200' : 'hover:bg-accent'
      }`}
    >
      {/* Font preview letter */}
      <span
        className={`text-lg leading-none flex-shrink-0 w-8 text-center ${isSelected ? 'text-foreground' : 'text-muted-foreground/50'}`}
        style={{ fontFamily: `'${pairing.heading}', sans-serif`, fontWeight: 600 }}
      >
        Aa
      </span>

      {/* Label + meta */}
      <div className="flex-1 min-w-0">
        <span className={`text-sm leading-tight ${isSelected ? 'text-foreground font-medium' : 'text-foreground/80'}`}>
          {pairing.label}
        </span>
        <p className="text-xs text-muted-foreground mt-0.5">
          {pairing.heading} + {pairing.body}
        </p>
      </div>

      {/* Checkmark */}
      {isSelected && <Check className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />}
    </button>
  );
}

