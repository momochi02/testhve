import { Smartphone, Wifi, WifiOff, Clock, Check, Battery } from 'lucide-react';

const devices = [
  {
    id: 'DEV-001',
    name: 'iPhone 15 Pro',
    platform: 'iOS 17.4',
    status: 'online',
    battery: 85,
  },
  {
    id: 'DEV-002',
    name: 'Samsung S24 Ultra',
    platform: 'Android 14',
    status: 'online',
    battery: 62,
  },
  {
    id: 'DEV-003',
    name: 'Google Pixel 8 Pro',
    platform: 'Android 14',
    status: 'busy',
    battery: 100,
  },
  {
    id: 'DEV-004',
    name: 'iPhone 14',
    platform: 'iOS 17.3',
    status: 'offline',
    battery: 45,
  },
];

const statusConfig = {
  online: { bg: 'bg-emerald-500', text: 'text-emerald-600', icon: Wifi, label: 'Online' },
  busy: { bg: 'bg-amber-500', text: 'text-amber-600', icon: Clock, label: 'In Use' },
  offline: { bg: 'bg-gray-400', text: 'text-gray-400', icon: WifiOff, label: 'Offline' },
};

export default function DevicePanel({ selectedDevice, onSelectDevice }) {
  const availableDevices = devices.filter((d) => d.status !== 'offline');

  return (
    <div className="h-full flex flex-col bg-white rounded-xl border border-gray-100">
      {/* Header */}
      <div className="p-4 border-b border-gray-100">
        <h3 className="text-sm font-semibold text-gray-900">Select Device</h3>
        <p className="text-xs text-gray-500 mt-0.5">
          {availableDevices.length} of {devices.length} available
        </p>
      </div>

      {/* Device List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {devices.map((device) => {
          const isSelected = selectedDevice?.id === device.id;
          const isAvailable = device.status !== 'offline';
          const StatusIcon = statusConfig[device.status].icon;

          return (
            <button
              key={device.id}
              onClick={() => isAvailable && onSelectDevice(device)}
              disabled={!isAvailable}
              className={`
                w-full text-left p-3 rounded-xl transition-all
                ${isSelected
                  ? 'bg-blue-50 border-2 border-blue-500 ring-2 ring-blue-100'
                  : isAvailable
                    ? 'bg-white border border-gray-100 hover:border-gray-200 hover:shadow-sm'
                    : 'bg-gray-50 border border-gray-100 opacity-50 cursor-not-allowed'
                }
              `}
            >
              <div className="flex items-start gap-3">
                {/* Device icon */}
                <div className="relative">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Smartphone className="w-5 h-5 text-gray-500" />
                  </div>
                  <span
                    className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${statusConfig[device.status].bg}`}
                  />
                </div>

                {/* Device info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-gray-900 text-sm truncate">
                      {device.name}
                    </h4>
                    {isSelected && <Check className="w-4 h-4 text-blue-600 flex-shrink-0" />}
                  </div>
                  <p className="text-xs text-gray-500">{device.platform}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className={`inline-flex items-center gap-1 text-xs ${statusConfig[device.status].text}`}>
                      <StatusIcon className="w-3 h-3" />
                      {statusConfig[device.status].label}
                    </span>
                    {device.battery && (
                      <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                        <Battery className="w-3 h-3" />
                        {device.battery}%
                      </span>
                    )}
                  </div>
                </div>

                {/* Selection indicator */}
                <div
                  className={`
                    w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0
                    ${isSelected
                      ? 'border-blue-600 bg-blue-600'
                      : 'border-gray-300 bg-white'
                    }
                  `}
                >
                  {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Device Footer */}
      {selectedDevice && (
        <div className="p-3 border-t border-gray-100 bg-blue-50">
          <div className="flex items-center gap-2 text-sm">
            <Check className="w-4 h-4 text-blue-600" />
            <span className="text-blue-700 font-medium">{selectedDevice.name}</span>
            <span className="text-blue-500">selected</span>
          </div>
        </div>
      )}
    </div>
  );
}
