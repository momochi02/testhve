import { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Upload,
  FileText,
  CheckSquare,
  Square,
  FolderOpen,
  X,
  Check,
  Play,
  Settings,
} from 'lucide-react';

const updateScenarios = [
  {
    id: 'app-update',
    label: 'App Update',
    description: 'Update application via Google Play or App Store',
  },
  {
    id: 'flash-csc',
    label: 'Flash CSC',
    description: 'Flash Consumer Software Customization file',
  },
  {
    id: 'software-update',
    label: 'Software Update',
    description: 'Full firmware/software update process',
  },
];

const testScopes = [
  {
    id: 'smoke',
    label: 'Smoke Test',
    description: 'Quick validation of critical functions',
  },
  {
    id: 'regression',
    label: 'Regression Test',
    description: 'Full test suite with uploaded or selected script',
  },
];

const existingScripts = [
  { id: 'script-1', name: 'FOTA_Full_Suite_v2.1.zip', size: '12.4 MB', date: '2026-04-20' },
  { id: 'script-2', name: 'FOTA_Critical_Path.zip', size: '8.2 MB', date: '2026-04-18' },
  { id: 'script-3', name: 'FOTA_Network_Tests.zip', size: '5.6 MB', date: '2026-04-15' },
];

const advancedOptions = [
  { id: 'capture-logs', label: 'Capture Device Logs' },
  { id: 'screenshot-on-fail', label: 'Screenshot on Failure' },
  { id: 'retry-failed', label: 'Auto Retry Failed Steps' },
  { id: 'cleanup-cache', label: 'Clean Cache Before Test' },
];

export default function FotalConfigForm({ config, onConfigChange, onBack, onNext }) {
  const [showScriptModal, setShowScriptModal] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);

  const toggleOption = (optionId) => {
    const newOptions = config.options.includes(optionId)
      ? config.options.filter((o) => o !== optionId)
      : [...config.options, optionId];
    onConfigChange({ ...config, options: newOptions });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile({
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      });
      onConfigChange({ ...config, uploadedScript: file.name });
    }
  };

  const handleSelectExisting = (script) => {
    onConfigChange({ ...config, selectedScript: script.id, uploadedScript: script.name });
    setShowScriptModal(false);
  };

  const isValid = config.scenario && config.testScope;

  return (
    <div className="h-full flex flex-col">
      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {/* Update Scenario Section */}
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                <Upload className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Update Scenario</h3>
                <p className="text-sm text-gray-500">Select update type</p>
              </div>
            </div>
          </div>
          <div className="p-4 space-y-3">
            {updateScenarios.map((scenario) => {
              const isSelected = config.scenario === scenario.id;
              return (
                <button
                  key={scenario.id}
                  onClick={() => onConfigChange({ ...config, scenario: scenario.id })}
                  className={`
                    w-full flex items-start gap-4 p-4 rounded-xl border-2 transition-all text-left
                    ${isSelected
                      ? 'border-blue-500 bg-blue-50/50'
                      : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                    }
                  `}
                >
                  <div
                    className={`
                      w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5
                      ${isSelected ? 'border-blue-600 bg-blue-600' : 'border-gray-300'}
                    `}
                  >
                    {isSelected && <Check className="w-3 h-3 text-white" />}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{scenario.label}</h4>
                    <p className="text-sm text-gray-500 mt-0.5">{scenario.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Test Scope Section - Merged with Regression */}
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
                <Play className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Test Scope</h3>
                <p className="text-sm text-gray-500">Choose test type and script</p>
              </div>
            </div>
          </div>
          <div className="p-4 space-y-3">
            {/* Test Type Selection */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              {testScopes.map((scope) => {
                const isSelected = config.testScope === scope.id;
                return (
                  <button
                    key={scope.id}
                    onClick={() => onConfigChange({ ...config, testScope: scope.id })}
                    className={`
                      p-4 rounded-xl border-2 text-left transition-all
                      ${isSelected
                        ? 'border-blue-500 bg-blue-50/50'
                        : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                      }
                    `}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div
                        className={`
                          w-4 h-4 rounded-full border-2 flex items-center justify-center
                          ${isSelected ? 'border-blue-600 bg-blue-600' : 'border-gray-300'}
                        `}
                      >
                        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                      <span className="font-medium text-gray-900">{scope.label}</span>
                    </div>
                    <p className="text-xs text-gray-500 ml-6">{scope.description}</p>
                  </button>
                );
              })}
            </div>

            {/* Script Selection - Only show for Regression */}
            {config.testScope === 'regression' && (
              <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <FolderOpen className="w-4 h-4 text-gray-500" />
                    <span className="text-sm font-medium text-gray-700">Test Script</span>
                    <span className="text-xs text-red-500">*Required</span>
                  </div>
                </div>

                {/* Current Selection */}
                {(config.uploadedScript || uploadedFile) && (
                  <div className="mb-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-900">
                          {uploadedFile?.name || config.uploadedScript}
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          setUploadedFile(null);
                          onConfigChange({ ...config, uploadedScript: '', selectedScript: '' });
                        }}
                        className="p-1 hover:bg-blue-100 rounded"
                      >
                        <X className="w-4 h-4 text-blue-600" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Upload or Select */}
                <div className="flex gap-3">
                  <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-blue-400 hover:bg-blue-50/50 transition-colors">
                    <Upload className="w-5 h-5 text-gray-400" />
                    <div className="text-left">
                      <span className="text-sm font-medium text-gray-700">Upload Script</span>
                      <p className="text-xs text-gray-400">.zip, .tar</p>
                    </div>
                    <input
                      type="file"
                      accept=".zip,.tar"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                  <button
                    onClick={() => setShowScriptModal(true)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50/50 transition-colors"
                  >
                    <FolderOpen className="w-5 h-5 text-gray-400" />
                    <div className="text-left">
                      <span className="text-sm font-medium text-gray-700">Select Existing</span>
                      <p className="text-xs text-gray-400">{existingScripts.length} available</p>
                    </div>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Advanced Options Section */}
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <button
            onClick={() => onConfigChange({ ...config, showAdvanced: !config.showAdvanced })}
            className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <Settings className="w-5 h-5 text-gray-600" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900">Advanced Options</h3>
                <p className="text-sm text-gray-500">{config.options.length} enabled</p>
              </div>
            </div>
            <ChevronDown
              className={`w-5 h-5 text-gray-400 transition-transform ${
                config.showAdvanced ? 'rotate-180' : ''
              }`}
            />
          </button>
          {config.showAdvanced && (
            <div className="px-4 pb-4">
              <div className="space-y-1">
                {advancedOptions.map((option) => (
                  <label
                    key={option.id}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer"
                  >
                    <button
                      type="button"
                      onClick={() => toggleOption(option.id)}
                      className="flex-shrink-0"
                    >
                      {config.options.includes(option.id) ? (
                        <CheckSquare className="w-5 h-5 text-blue-600" />
                      ) : (
                        <Square className="w-5 h-5 text-gray-300" />
                      )}
                    </button>
                    <span className="text-sm text-gray-700">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100 p-4">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">Configuration Summary</h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-blue-700">Scenario:</span>
              <span className="font-medium text-blue-900">
                {updateScenarios.find((s) => s.id === config.scenario)?.label || '-'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-700">Test Scope:</span>
              <span className="font-medium text-blue-900">
                {testScopes.find((s) => s.id === config.testScope)?.label || '-'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer buttons */}
      <div className="pt-4 mt-4 border-t border-gray-200 flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-2.5 px-4 border border-gray-200 rounded-lg font-medium text-sm text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!isValid}
          className={`
            flex-1 py-2.5 px-4 rounded-lg font-medium text-sm transition-all
            ${isValid
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }
          `}
        >
          Continue
        </button>
      </div>

      {/* Script Selection Modal */}
      {showScriptModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h3 className="font-semibold text-lg text-gray-900">Select Test Script</h3>
              <button
                onClick={() => setShowScriptModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-4 max-h-80 overflow-y-auto">
              <div className="space-y-2">
                {existingScripts.map((script) => {
                  const isSelected = config.selectedScript === script.id;
                  return (
                    <button
                      key={script.id}
                      onClick={() => handleSelectExisting(script)}
                      className={`
                        w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all
                        ${isSelected
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                        }
                      `}
                    >
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{script.name}</h4>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {script.size} • {script.date}
                        </p>
                      </div>
                      {isSelected && (
                        <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="p-4 border-t border-gray-100">
              <button
                onClick={() => setShowScriptModal(false)}
                className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-sm transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
