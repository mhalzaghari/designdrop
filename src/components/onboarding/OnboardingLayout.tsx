import type { ReactNode } from 'react';
import { PreviewFrame } from '../preview/PreviewFrame';
import { Separator } from '@/components/ui/separator';

interface OnboardingLayoutProps {
  children: ReactNode;
  step: number;
  totalSteps: number;
  colorFocus?: string;
}

export function OnboardingLayout({ children, step, totalSteps, colorFocus }: OnboardingLayoutProps) {
  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      {/* Top Bar */}
      <div className="flex items-center px-6 py-3.5">
        {/* Logo */}
        <div className="flex items-center gap-2.5 w-[140px]">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center">
            <span className="text-white text-xs font-bold">D</span>
          </div>
          <span className="text-sm font-semibold text-foreground">DesignDrop</span>
        </div>

        {/* Step Indicator — centered dots */}
        <div className="flex-1 flex justify-center items-center gap-1.5">
          {Array.from({ length: totalSteps }, (_, i) => {
            const stepNum = i + 1;
            const isCompleted = stepNum < step;
            const isActive = stepNum === step;
            return (
              <div
                key={i}
                className={`rounded-full transition-all duration-300 ${
                  isCompleted
                    ? 'w-2 h-2 bg-foreground'
                    : isActive
                      ? 'w-2 h-2 bg-foreground ring-[3px] ring-foreground/15'
                      : 'w-2 h-2 bg-muted-foreground/30'
                }`}
              />
            );
          })}
        </div>

        {/* Spacer to balance the logo width */}
        <div className="w-[140px]" />
      </div>
      <Separator />

      {/* Main Content: Left Panel + Right Preview */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel — Selection UI */}
        <div className="w-[400px] flex-shrink-0 border-r border-border bg-muted/30 flex flex-col overflow-hidden">
          {children}
        </div>

        {/* Right Panel — Live Preview */}
        <div className="flex-1 bg-muted overflow-y-auto p-8">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3">
            Live Preview
          </p>
          <div className="bg-background rounded-2xl shadow-lg ring-1 ring-black/5 overflow-hidden">
            <PreviewFrame step={step} colorFocus={colorFocus} />
          </div>
        </div>
      </div>
    </div>
  );
}

