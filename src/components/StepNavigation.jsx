import { Check } from 'lucide-react';

const steps = [
  { id: 1, title: 'Select Module' },
  { id: 2, title: 'Module Configuration' },
  { id: 3, title: 'Review & Submit' },
];

export default function StepNavigation({ currentStep, selectedModule, onStepClick }) {
  return (
    <div className="h-full flex flex-col">
      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-1">
        Steps
      </h3>
      <div className="flex-1">
        {steps.map((step, index) => {
          const isActive = currentStep === step.id;
          const isDone = currentStep > step.id;
          const isUpcoming = currentStep < step.id;

          return (
            <div key={step.id} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div
                  className={`absolute left-4 top-10 w-0.5 h-8 transition-colors ${
                    isDone ? 'bg-blue-500' : 'bg-gray-200'
                  }`}
                />
              )}

              <button
                onClick={() => isDone && onStepClick(step.id)}
                disabled={isUpcoming}
                className={`
                  w-full flex items-start gap-3 p-2 rounded-lg transition-all text-left
                  ${isActive ? 'bg-blue-50' : ''}
                  ${isDone ? 'hover:bg-gray-50 cursor-pointer' : ''}
                  ${isUpcoming ? 'opacity-40 cursor-not-allowed' : ''}
                `}
              >
                {/* Step indicator */}
                <div
                  className={`
                    w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all
                    ${isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : isDone
                      ? 'bg-blue-100 text-blue-600'
                      : 'bg-gray-100 text-gray-400'
                    }
                  `}
                >
                  {isDone ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <span className="text-sm font-semibold">{step.id}</span>
                  )}
                </div>

                {/* Step content */}
                <div className="flex-1 min-w-0 pt-1">
                  <p
                    className={`
                      text-sm font-medium leading-tight
                      ${isActive ? 'text-blue-700' : isDone ? 'text-gray-900' : 'text-gray-400'}
                    `}
                  >
                    {step.title}
                  </p>
                  {isActive && selectedModule && (
                    <p className="text-xs text-gray-500 mt-0.5 leading-tight">
                      {selectedModule.name}
                    </p>
                  )}
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
