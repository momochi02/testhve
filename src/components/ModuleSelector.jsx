import { ChevronRight, Monitor, Globe, RefreshCw, Package, Upload } from 'lucide-react';

const modules = [
  {
    id: 'check-gui',
    name: 'Check GUI',
    description: 'Verify graphical user interface elements and layouts',
    icon: Monitor,
  },
  {
    id: 'interruption',
    name: 'Interruption Test',
    description: 'Test app behavior during system interruptions',
    icon: Globe,
  },
  {
    id: 'change-language',
    name: 'Change Language',
    description: 'Verify app functionality across different languages',
    icon: RefreshCw,
  },
  {
    id: 'app-update',
    name: 'App Update',
    description: 'Test in-app update functionality',
    icon: Package,
  },
  {
    id: 'fotal-update',
    name: 'Fotal Update',
    description: 'Test firmware over-the-air update process',
    icon: Upload,
  },
];

export default function ModuleSelector({ selectedModule, onSelect, onNext }) {
  return (
    <div className="h-full flex flex-col">
      {/* Module List */}
      <div className="flex-1 overflow-y-auto space-y-2">
        {modules.map((module) => {
          const isSelected = selectedModule?.id === module.id;
          const Icon = module.icon;

          return (
            <button
              key={module.id}
              onClick={() => onSelect(module)}
              className={`
                w-full text-left p-4 rounded-xl transition-all
                ${isSelected
                  ? 'bg-blue-50 border-2 border-blue-500 ring-2 ring-blue-100'
                  : 'bg-white border border-gray-100 hover:border-gray-200 hover:shadow-sm'
                }
              `}
            >
              <div className="flex items-start gap-3">
                {/* Radio indicator */}
                <div
                  className={`
                    w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5
                    ${isSelected ? 'border-blue-600 bg-blue-600' : 'border-gray-300 bg-white'}
                  `}
                >
                  {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>

                {/* Module info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-4 h-4 text-gray-400" />
                    <h4 className="font-medium text-gray-900">{module.name}</h4>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">{module.description}</p>
                </div>

                <ChevronRight className={`w-5 h-5 flex-shrink-0 transition-transform ${isSelected ? 'text-blue-500' : 'text-gray-300'}`} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div className="pt-4 mt-4 border-t border-gray-100">
        <button
          onClick={onNext}
          disabled={!selectedModule}
          className={`
            w-full py-2.5 px-4 rounded-lg font-medium text-sm transition-all
            ${selectedModule
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }
          `}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
