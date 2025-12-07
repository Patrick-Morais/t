'use client';
 
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export interface Step {
  number: number;
  label: string;
}

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
  steps: Step[];
  title?: string;
}

export default function ProgressIndicator({ 
  currentStep, 
  totalSteps, 
  steps,
  title
}: ProgressIndicatorProps) {
  return (
    <div className="mb-8">
      {title && (
        <h1 className="text-3xl font-semibold text-gray-900 dark:text-gray-50 mb-6">
          {title}
        </h1>
      )}

      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <React.Fragment key={step.number}>
            <div className="flex flex-col items-center gap-2 flex-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all shrink-0 ${
                  step.number < currentStep
                    ? 'bg-green-500 text-white'
                    : step.number === currentStep
                    ? 'bg-violet-600 text-white'
                    : 'bg-white dark:bg-slate-800 text-gray-500 dark:text-gray-400 border-2 border-gray-300 dark:border-slate-600'
                }`}
              >
                {step.number < currentStep ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  step.number
                )}
              </div>
              <div
                className={`text-xs font-medium text-center leading-tight ${
                  step.number < currentStep
                    ? 'text-green-600 dark:text-green-400'
                    : step.number === currentStep
                    ? 'text-violet-600 dark:text-violet-400'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                {step.label}
              </div>
            </div>
            {index < totalSteps - 1 && (
              <div
                className={`flex-1 h-0.5 transition-colors self-start mt-4 ${
                  step.number < currentStep
                    ? 'bg-green-500'
                    : 'bg-gray-300 dark:bg-slate-600'
                }`}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}