import type { Vibe } from '../../store/types';
import { Badge } from '@/components/ui/badge';
import { Check, Plus } from 'lucide-react';

interface CompactVibeCardProps {
  vibe: Vibe;
  isSelected: boolean;
  onSelect: (vibeId: string) => void;
}

export function CompactVibeCard({ vibe, isSelected, onSelect }: CompactVibeCardProps) {
  return (
    <button
      onClick={() => onSelect(vibe.id)}
      className={`
        w-full rounded-xl text-left transition-all duration-200 cursor-pointer border p-4
        ${isSelected ? 'bg-blue-50/60 border-blue-200 shadow-sm ring-1 ring-blue-100' : 'bg-background border-border shadow-sm hover:border-muted-foreground/30 hover:shadow-md'}
      `}
    >
      <div className="flex items-center gap-4">
        {/* Color palette thumbnail */}
        {vibe.id !== 'blank-canvas' ? (
          <div className="w-10 h-10 rounded-lg overflow-hidden flex flex-col flex-shrink-0 ring-1 ring-black/[0.06]">
            <div className="flex-1" style={{ background: vibe.tokens.colors.primary }} />
            <div className="flex-1" style={{ background: vibe.tokens.colors.secondary }} />
            <div className="flex-1" style={{ background: vibe.tokens.colors.accent }} />
          </div>
        ) : (
          <div className="w-10 h-10 rounded-lg border-[1.5px] border-dashed border-muted-foreground/30 flex items-center justify-center flex-shrink-0 bg-muted/50">
            <Plus className="w-4 h-4 text-muted-foreground/40" />
          </div>
        )}

        {/* Name + description */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className={`text-sm font-medium ${isSelected ? 'text-foreground' : 'text-foreground/80'}`}>
              {vibe.name}
            </span>
            {vibe.recommended && (
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-5 bg-blue-100/70 text-blue-600 border-0">
                Popular
              </Badge>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed line-clamp-1">
            {vibe.description}
          </p>
        </div>

        {/* Selection indicator — always visible radio circle */}
        <div className={`w-[18px] h-[18px] rounded-full flex-shrink-0 flex items-center justify-center transition-colors duration-200 ${
          isSelected
            ? 'bg-blue-500'
            : 'border-[1.5px] border-muted-foreground/30'
        }`}>
          {isSelected && <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />}
        </div>
      </div>
    </button>
  );
}

