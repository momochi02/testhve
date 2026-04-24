import {
  CheckCircle,
  XCircle,
  Smartphone,
  Package,
  Upload,
  CheckSquare,
  AlertCircle,
  FileText,
} from 'lucide-react';

const updateScenarios = [
  { id: 'app-update', label: 'App Update' },
  { id: 'flash-csc', label: 'Flash CSC' },
  { id: 'software-update', label: 'Software Update' },
];

const testScopes = [
  { id: 'regression', label: 'Regression' },
  { id: 'smoke', label: 'Smoke' },
];

const regressionSuites = [
  { id: 'suite-1', label: 'FOTA Full Suite' },
  { id: 'suite-2', label: 'FOTA Critical Path' },
  { id: 'suite-3', label: 'FOTA Network Tests' },
];

const advancedOptions = [
  { id: 'capture-logs', label: 'Capture Device Logs' },
  { id: 'screenshot-on-fail', label: 'Screenshot on Failure' },
  { id: 'retry-failed', label: 'Auto Retry Failed Steps' },
  { id: 'cleanup-cache', label: 'Clean Cache Before Test' },
];

export default function ExecutionSummary({
  selectedModule,
  config,
  selectedDevice,
  onBack,
  onCreate,
  isCreating,
}) {
  const scenario = updateScenarios.find((s) => s.id === config.scenario);
  const scope = testScopes.find((s) => s.id === config.testScope);
  const suite = regressionSuites.find((s) => s.id === config.regressionSuite);

  const isValid = selectedModule && config.scenario && config.testScope && config.regressionSuite && selectedDevice;

  const summaryItems = [
    { icon: Package, label: 'Module', value: selectedModule?.name || '-' },
    { icon: Upload, label: 'Scenario', value: scenario?.label || '-' },
    { icon: CheckSquare, label: 'Test Scope', value: scope?.label || '-' },
    { icon: FileText, label: 'Regression Suite', value: suite?.label || '-' },
  ];

  const selectedOptions = config.options.map(
    (id) => advancedOptions.find((o) => o.id === id)?.label || id
  );

  return (
    <div className="h-full flex flex-col">
      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto space-y-4">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-5 text-white">
          <h3 className="font-semibold text-lg mb-1">Review Your Request</h3>
          <p className="text-blue-100 text-sm">Confirm the configuration before creating</p>
        </div>

        {/* Configuration */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
            Configuration
          </h4>
          <div className="space-y-3">
            {summaryItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center">
                    <Icon className="w-4 h-4 text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">{item.label}</p>
                    <p className="text-sm font-medium text-gray-900">{item.value}</p>
                  </div>
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Options */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
            Advanced Options
          </h4>
          {selectedOptions.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {selectedOptions.map((option) => (
                <span
                  key={option}
                  className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-medium"
                >
                  {option}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">No options selected</p>
          )}
        </div>

        {/* Device Status */}
        <div
          className={`
            rounded-xl border p-5 transition-colors
            ${selectedDevice
              ? 'bg-emerald-50 border-emerald-100'
              : 'bg-red-50 border-red-100'
            }
          `}
        >
          <div className="flex items-center gap-3">
            {selectedDevice ? (
              <>
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-emerald-900">{selectedDevice.name}</p>
                  <p className="text-sm text-emerald-700">{selectedDevice.platform}</p>
                </div>
                <CheckCircle className="w-5 h-5 text-emerald-500" />
              </>
            ) : (
              <>
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <XCircle className="w-5 h-5 text-red-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-red-900">No Device Selected</p>
                  <p className="text-sm text-red-700">Select a device from the panel</p>
                </div>
                <AlertCircle className="w-5 h-5 text-red-500" />
              </>
            )}
          </div>
        </div>
      </div>

      {/* Footer buttons */}
      <div className="pt-4 mt-4 border-t border-gray-100 flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-2.5 px-4 border border-gray-200 rounded-lg font-medium text-sm text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Back
        </button>
        <button
          onClick={onCreate}
          disabled={!isValid || isCreating}
          className={`
            flex-1 py-2.5 px-4 rounded-lg font-medium text-sm transition-all flex items-center justify-center gap-2
            ${isValid && !isCreating
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }
          `}
        >
          {isCreating ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Creating...
            </>
          ) : (
            'Create Request'
          )}
        </button>
      </div>
    </div>
  );
}
