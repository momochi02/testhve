import { useState } from 'react';
import StepNavigation from '../components/StepNavigation';
import ModuleSelector from '../components/ModuleSelector';
import FotalConfigForm from '../components/FotalConfigForm';
import ExecutionSummary from '../components/ExecutionSummary';
import DevicePanel from '../components/DevicePanel';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const initialConfig = {
  scenario: '',
  testScope: 'smoke',
  uploadedScript: '',
  selectedScript: '',
  showAdvanced: false,
  options: ['capture-logs', 'screenshot-on-fail'],
};

export default function CreateRequest() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedModule, setSelectedModule] = useState(null);
  const [config, setConfig] = useState(initialConfig);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [isCreating, setIsCreating] = useState(false);

  const handleStepClick = (step) => {
    if (step < currentStep) {
      setCurrentStep(step);
    }
  };

  const handleModuleSelect = (module) => {
    setSelectedModule(module);
  };

  const handleModuleNext = () => {
    if (selectedModule) {
      setCurrentStep(2);
    }
  };

  const handleConfigNext = () => {
    if (config.scenario && config.testScope && config.regressionSuite) {
      setCurrentStep(3);
    }
  };

  const handleCreateRequest = () => {
    if (selectedModule && config.scenario && config.testScope && config.regressionSuite && selectedDevice) {
      setIsCreating(true);
      setTimeout(() => {
        setIsCreating(false);
        alert('Request created successfully!');
        navigate('/management-request');
      }, 2000);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <ModuleSelector
            selectedModule={selectedModule}
            onSelect={handleModuleSelect}
            onNext={handleModuleNext}
          />
        );
      case 2:
        return (
          <FotalConfigForm
            config={config}
            onConfigChange={setConfig}
            onBack={() => setCurrentStep(1)}
            onNext={handleConfigNext}
          />
        );
      case 3:
        return (
          <ExecutionSummary
            selectedModule={selectedModule}
            config={config}
            selectedDevice={selectedDevice}
            onBack={() => setCurrentStep(2)}
            onCreate={handleCreateRequest}
            isCreating={isCreating}
          />
        );
      default:
        return null;
    }
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1:
        return 'Select Module';
      case 2:
        return 'Module Configuration';
      case 3:
        return 'Review & Submit';
      default:
        return '';
    }
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-120px)]">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/')}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">Create New Request</h1>
            <p className="text-sm text-gray-500">
              Step {currentStep} of 3 — {getStepTitle()}
            </p>
          </div>
        </div>
      </div>

      {/* 3 Column Layout */}
      <div className="flex-1 p-6">
        <div className="h-full grid grid-cols-12 gap-6">
          {/* LEFT: Step Navigation */}
          <div className="col-span-12 lg:col-span-3">
            <div className="bg-white rounded-xl border border-gray-100 h-full p-4">
              <StepNavigation
                currentStep={currentStep}
                selectedModule={selectedModule}
                onStepClick={handleStepClick}
              />
            </div>
          </div>

          {/* CENTER: Main Content */}
          <div className="col-span-12 lg:col-span-5">
            <div className="bg-white rounded-xl border border-gray-100 h-full flex flex-col">
              {/* Content Header */}
              <div className="p-4 border-b border-gray-100">
                <h2 className="font-semibold text-gray-900">{getStepTitle()}</h2>
              </div>
              {/* Content Body */}
              <div className="flex-1 overflow-hidden p-4">
                {renderStepContent()}
              </div>
            </div>
          </div>

          {/* RIGHT: Device Panel */}
          <div className="col-span-12 lg:col-span-4">
            <DevicePanel
              selectedDevice={selectedDevice}
              onSelectDevice={setSelectedDevice}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
