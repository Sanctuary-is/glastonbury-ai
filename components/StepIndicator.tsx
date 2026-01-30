'use client';

import { twelveFoldFramework, getStepByNumber, conversationPhases } from '@/lib/twelve-fold';

interface StepIndicatorProps {
  currentStep: number;
}

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  const step = getStepByNumber(currentStep);
  const phase = step?.conversationPhase || 'discovery';
  const phaseInfo = conversationPhases[phase];

  return (
    <div className="text-right">
      {/* Phase name */}
      <div className="text-xs text-rose-gold font-medium mb-1">
        {phaseInfo.name}
      </div>

      {/* Step dots */}
      <div className="flex gap-1 justify-end">
        {twelveFoldFramework.map((s) => (
          <div
            key={s.number}
            className={`step-dot ${
              s.number < currentStep
                ? 'completed'
                : s.number === currentStep
                ? 'active'
                : 'pending'
            }`}
            title={`Step ${s.number}: ${s.principle}`}
          />
        ))}
      </div>

      {/* Current step label */}
      {step && (
        <div className="text-[10px] text-burgundy-dark/60 mt-1">
          Step {currentStep}: {step.businessApplication}
        </div>
      )}
    </div>
  );
}
