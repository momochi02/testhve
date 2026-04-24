import { useState } from 'react';
import {
  Smartphone,
  Plus,
  Search,
  Wifi,
  WifiOff,
  Clock,
  Battery,
  Monitor,
  Settings,
  Trash2,
  RefreshCw,
  CheckCircle,
  ChevronRight,
  ArrowLeft,
} from 'lucide-react';

// PC data
const computers = [
  {
    id: 'PC-001',
    name: 'MacBook Pro 14"',
    platform: 'macOS',
    version: 'Sonoma 14.4',
    status: 'online',
    udid: 'C02FG123HKP7',
    lastSync: '2026-04-24 10:00',
    totalTests: 45,
  },
  {
    id: 'PC-002',
    name: 'Windows Workstation',
    platform: 'Windows',
    version: '11 Pro',
    status: 'online',
    udid: 'WINDOWS-001',
    lastSync: '2026-04-24 09:45',
    totalTests: 123,
  },
  {
    id: 'PC-003',
    name: 'Linux Server',
    platform: 'Linux',
    version: 'Ubuntu 22.04',
    status: 'busy',
    udid: 'LINUX-001',
    lastSync: '2026-04-24 08:30',
    totalTests: 89,
  },
];

// Device data - each device belongs to a pcId
const devices = [
  {
    id: 'DEV-001',
    name: 'iPhone 15 Pro',
    platform: 'iOS',
    version: '17.4',
    status: 'online',
    battery: 85,
    udid: '00001234-56789ABCDEF',
    lastSync: '2026-04-24 10:30',
    totalTests: 234,
    pcId: 'PC-001',
  },
  {
    id: 'DEV-002',
    name: 'Samsung Galaxy S24',
    platform: 'Android',
    version: '14',
    status: 'online',
    battery: 62,
    udid: 'RFCR123456ABC',
    lastSync: '2026-04-24 10:28',
    totalTests: 189,
    pcId: 'PC-001',
  },
  {
    id: 'DEV-003',
    name: 'Google Pixel 8 Pro',
    platform: 'Android',
    version: '14',
    status: 'busy',
    battery: 100,
    udid: '1A2B3C4D5E6F',
    lastSync: '2026-04-24 10:25',
    totalTests: 156,
    pcId: 'PC-002',
  },
  {
    id: 'DEV-004',
    name: 'iPhone 14',
    platform: 'iOS',
    version: '17.3',
    status: 'offline',
    battery: 45,
    udid: '99998888-7777666655',
    lastSync: '2026-04-23 16:45',
    totalTests: 98,
    pcId: 'PC-002',
  },
  {
    id: 'DEV-005',
    name: 'iPad Pro 12.9"',
    platform: 'iOS',
    version: '17.4',
    status: 'online',
    battery: 92,
    udid: 'IPAD-001',
    lastSync: '2026-04-24 10:15',
    totalTests: 67,
    pcId: 'PC-003',
  },
  {
    id: 'DEV-006',
    name: 'Samsung Tab S9',
    platform: 'Android',
    version: '14',
    status: 'online',
    battery: 78,
    udid: 'TAB-S9-001',
    lastSync: '2026-04-24 10:20',
    totalTests: 112,
    pcId: 'PC-003',
  },
];

const platformIcons = {
  iOS: Smartphone,
  Android: Smartphone,
  macOS: Monitor,
  Windows: Monitor,
  Linux: Monitor,
};

const statusConfig = {
  online: { bg: 'bg-emerald-50', text: 'text-emerald-600', icon: Wifi },
  busy: { bg: 'bg-amber-50', text: 'text-amber-600', icon: Clock },
  offline: { bg: 'bg-gray-100', text: 'text-gray-500', icon: WifiOff },
};

function DeviceCard({ device }) {
  const StatusConfig = statusConfig[device.status];
  const StatusIcon = StatusConfig.icon;

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5 hover:shadow-md transition-shadow duration-150">
      {/* Card Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
            <Smartphone className="w-6 h-6 text-gray-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{device.name}</h3>
            <p className="text-sm text-gray-500">{device.platform} {device.version}</p>
          </div>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${StatusConfig.bg} ${StatusConfig.text}`}
        >
          <StatusIcon className="w-3 h-3" />
          {device.status}
        </span>
      </div>

      {/* Card Body */}
      <div className="space-y-2.5 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">UDID</span>
          <span className="font-mono text-gray-700 text-xs">
            {device.udid.slice(0, 18)}...
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Last Sync</span>
          <span className="text-gray-700">{device.lastSync}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Total Tests</span>
          <span className="text-gray-700 font-medium">{device.totalTests}</span>
        </div>
        {device.battery !== null && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Battery</span>
            <div className="flex items-center gap-2">
              <Battery
                className={`w-4 h-4 ${device.battery < 20 ? 'text-red-500' : 'text-gray-400'}`}
              />
              <span
                className={`font-medium ${device.battery < 20 ? 'text-red-600' : 'text-gray-700'}`}
              >
                {device.battery}%
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Card Footer */}
      <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
        <button className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors duration-150">
          <Settings className="w-4 h-4" />
          Configure
        </button>
        <button className="p-2 hover:bg-gray-100 text-gray-500 rounded-lg transition-colors duration-150">
          <RefreshCw className="w-4 h-4" />
        </button>
        <button className="p-2 hover:bg-red-50 text-red-500 rounded-lg transition-colors duration-150">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default function PCDevice() {
  const [selectedPC, setSelectedPC] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    platform: 'all',
  });

  const filteredComputers = computers.filter((pc) => {
    const matchesSearch =
      pc.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      pc.udid.toLowerCase().includes(filters.search.toLowerCase());
    return matchesSearch;
  });

  const filteredDevices = devices.filter((device) => {
    const matchesSearch =
      device.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      device.udid.toLowerCase().includes(filters.search.toLowerCase());
    const matchesPlatform = filters.platform === 'all' || device.platform === filters.platform;
    return matchesSearch && matchesPlatform && device.pcId === selectedPC?.id;
  });

  const stats = {
    totalComputers: computers.length,
    onlineComputers: computers.filter((c) => c.status === 'online').length,
    totalDevices: devices.length,
    onlineDevices: devices.filter((d) => d.status === 'online').length,
  };

  const selectedPCDevices = devices.filter((d) => d.pcId === selectedPC?.id);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="px-6 py-5">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-3">
          <span
            className="hover:text-gray-700 cursor-pointer"
            onClick={() => setSelectedPC(null)}
          >
            Home
          </span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">
            {selectedPC ? selectedPC.name : 'Devices'}
          </span>
        </nav>

        {/* Title Row */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">
              {selectedPC ? 'Devices' : 'PC & Devices'}
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">
              {selectedPC
                ? `Devices connected to ${selectedPC.name}`
                : 'Manage connected devices and computers'}
            </p>
          </div>
          <button className="px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-150 flex items-center gap-2">
            <Plus className="w-4 h-4" />
            {selectedPC ? 'Add Device' : 'Add PC'}
          </button>
        </div>
      </div>

      {!selectedPC ? (
        <>
          {/* PC List View */}
          {/* Stats Cards */}
          <div className="px-6 mb-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                    <Monitor className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalComputers}</p>
                    <p className="text-xs text-gray-500">Total PCs</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{stats.onlineComputers}</p>
                    <p className="text-xs text-gray-500">PCs Online</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                    <Smartphone className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalDevices}</p>
                    <p className="text-xs text-gray-500">Total Devices</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center">
                    <Wifi className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{stats.onlineDevices}</p>
                    <p className="text-xs text-gray-500">Devices Online</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="px-6 mb-5">
            <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search PCs..."
                  value={filters.search}
                  onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors duration-150"
                />
              </div>
            </div>
          </div>

          {/* PC Grid */}
          <div className="px-6 pb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredComputers.map((pc) => {
                const PlatformIcon = platformIcons[pc.platform] || Monitor;
                const StatusConfig = statusConfig[pc.status];
                const StatusIcon = StatusConfig.icon;
                const pcDevices = devices.filter((d) => d.pcId === pc.id);

                return (
                  <div
                    key={pc.id}
                    onClick={() => setSelectedPC(pc)}
                    className="bg-white rounded-lg border border-gray-200 shadow-sm p-5 hover:shadow-md hover:border-blue-300 cursor-pointer transition-all duration-150"
                  >
                    {/* Card Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                          <PlatformIcon className="w-6 h-6 text-gray-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{pc.name}</h3>
                          <p className="text-sm text-gray-500">{pc.platform} {pc.version}</p>
                        </div>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${StatusConfig.bg} ${StatusConfig.text}`}
                      >
                        <StatusIcon className="w-3 h-3" />
                        {pc.status}
                      </span>
                    </div>

                    {/* Card Body */}
                    <div className="space-y-2.5 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">UDID</span>
                        <span className="font-mono text-gray-700 text-xs">
                          {pc.udid.slice(0, 18)}...
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Last Sync</span>
                        <span className="text-gray-700">{pc.lastSync}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Total Tests</span>
                        <span className="text-gray-700 font-medium">{pc.totalTests}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Devices</span>
                        <span className="text-gray-700 font-medium">{pcDevices.length} connected</span>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                      <button className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors duration-150">
                        <Settings className="w-4 h-4" />
                        Configure
                      </button>
                      <button className="p-2 hover:bg-gray-100 text-gray-500 rounded-lg transition-colors duration-150">
                        <RefreshCw className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-red-50 text-red-500 rounded-lg transition-colors duration-150">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Device List View for Selected PC */}
          {/* Back Button */}
          <div className="px-6 mb-5">
            <button
              onClick={() => {
                setSelectedPC(null);
                setFilters({ search: '', platform: 'all' });
              }}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors duration-150"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to PCs
            </button>
          </div>

          {/* Filter Bar */}
          <div className="px-6 mb-5">
            <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search devices..."
                  value={filters.search}
                  onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors duration-150"
                />
              </div>

              <select
                value={filters.platform}
                onChange={(e) => setFilters((f) => ({ ...f, platform: e.target.value }))}
                className="px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer transition-colors duration-150"
              >
                <option value="all">All Platforms</option>
                <option value="iOS">iOS</option>
                <option value="Android">Android</option>
              </select>

              {(filters.platform !== 'all' || filters.search) && (
                <button
                  onClick={() => setFilters({ search: '', platform: 'all' })}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {/* Device Grid */}
          <div className="px-6 pb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredDevices.map((device) => (
                <DeviceCard key={device.id} device={device} />
              ))}
            </div>

            {/* Empty State */}
            {filteredDevices.length === 0 && (
              <div className="py-16 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-base font-medium text-gray-900 mb-1">No devices found</h3>
                <p className="text-sm text-gray-500 mb-3">
                  Try adjusting your search or filter criteria
                </p>
                <button
                  onClick={() => setFilters({ search: '', platform: 'all' })}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
