import { useEffect } from 'react';
import { VibeSelectionScreen } from '../components/template-selection/TemplateSelectionScreen';
import { FontSelectionScreen } from '../components/font-selection/FontSelectionScreen';
import { TypographyStepScreen } from '../components/onboarding/TypographyStepScreen';
import { ColorStepScreen } from '../components/onboarding/ColorStepScreen';
import { SpacingStepScreen } from '../components/onboarding/SpacingStepScreen';
import { BorderStepScreen } from '../components/onboarding/BorderStepScreen';
import { ShadowStepScreen } from '../components/onboarding/ShadowStepScreen';
import { WizardShell } from '../components/layout/WizardShell';
import { AppShell } from '../components/layout/AppShell';
import { useDesignStore } from '../store/design-store';

export function CreatePage() {
  const { currentStep, setStep } = useDesignStore();

  // Reset wizard to first step whenever user navigates to /create
  useEffect(() => {
    setStep('vibe');
  }, [setStep]);

  if (currentStep === 'vibe') {
    return <VibeSelectionScreen onContinue={() => setStep('fonts')} />;
  }

  if (currentStep === 'fonts') {
    return (
      <FontSelectionScreen
        onContinue={() => setStep('typography')}
        onBack={() => setStep('vibe')}
      />
    );
  }

  if (currentStep === 'typography') {
    return (
      <TypographyStepScreen
        onContinue={() => setStep('colors')}
        onBack={() => setStep('fonts')}
      />
    );
  }

  if (currentStep === 'colors') {
    return (
      <ColorStepScreen
        onContinue={() => setStep('spacing')}
        onBack={() => setStep('typography')}
      />
    );
  }

  if (currentStep === 'spacing') {
    return (
      <SpacingStepScreen
        onContinue={() => setStep('borders')}
        onBack={() => setStep('colors')}
      />
    );
  }

  if (currentStep === 'borders') {
    return (
      <BorderStepScreen
        onContinue={() => setStep('shadows')}
        onBack={() => setStep('spacing')}
      />
    );
  }

  if (currentStep === 'shadows') {
    return (
      <ShadowStepScreen
        onContinue={() => setStep('editor')}
        onBack={() => setStep('borders')}
      />
    );
  }

  if (currentStep === 'editor') {
    return <AppShell />;
  }

  return <WizardShell />;
}

