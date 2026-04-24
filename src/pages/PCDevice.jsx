import { useState } from 'react';
import {
  Smartphone,
  Plus,
  Search,
  Wifi,
  WifiOff,
  Clock,
  Battery,
  Cpu,
  Monitor,
  Settings,
  Trash2,
  RefreshCw,
  CheckCircle,
  ChevronRight,
  MoreVertical,
} from 'lucide-react';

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
  },
  {
    id: 'DEV-002',
    name: 'Samsung Galaxy S24 Ultra',
    platform: 'Android',
    version: '14',
    status: 'online',
    battery: 62,
    udid: 'RFCR123456ABC',
    lastSync: '2026-04-24 10:28',
    totalTests: 189,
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
  },
  {
    id: 'DEV-005',
    name: 'MacBook Pro 14"',
    platform: 'macOS',
    version: 'Sonoma 14.4',
    status: 'online',
    battery: null,
    udid: 'C02FG123HKP7',
    lastSync: '2026-04-24 10:00',
    totalTests: 45,
  },
];

const platformIcons = {
  iOS: Smartphone,
  Android: Smartphone,
  macOS: Monitor,
};

const statusConfig = {
  online: { bg: 'bg-emerald-50', text: 'text-emerald-600', icon: Wifi },
  busy: { bg: 'bg-amber-50', text: 'text-amber-600', icon: Clock },
  offline: { bg: 'bg-gray-100', text: 'text-gray-500', icon: WifiOff },
};

export default function PCDevice() {
  const [filters, setFilters] = useState({
    search: '',
    platform: 'all',
  });

  const filteredDevices = devices.filter((device) => {
    const matchesSearch =
      device.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      device.udid.toLowerCase().includes(filters.search.toLowerCase());
    const matchesPlatform = filters.platform === 'all' || device.platform === filters.platform;
    return matchesSearch && matchesPlatform;
  });

  const stats = {
    total: devices.length,
    online: devices.filter((d) => d.status === 'online').length,
    busy: devices.filter((d) => d.status === 'busy').length,
    totalTests: devices.reduce((acc, d) => acc + d.totalTests, 0),
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="px-6 py-5">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-3">
          <span className="hover:text-gray-700 cursor-pointer">Home</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">Devices</span>
        </nav>

        {/* Title Row */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">PC & Devices</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Manage connected devices and computers
            </p>
          </div>
          <button className="px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-150 flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Device
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="px-6 mb-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <Smartphone className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                <p className="text-xs text-gray-500">Total Devices</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.online}</p>
                <p className="text-xs text-gray-500">Online</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.busy}</p>
                <p className="text-xs text-gray-500">In Use</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Cpu className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.totalTests}</p>
                <p className="text-xs text-gray-500">Total Tests</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="px-6 mb-5">
        <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
          {/* Search Input */}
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

          {/* Platform Filter */}
          <select
            value={filters.platform}
            onChange={(e) => setFilters((f) => ({ ...f, platform: e.target.value }))}
            className="px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer transition-colors duration-150"
          >
            <option value="all">All Platforms</option>
            <option value="iOS">iOS</option>
            <option value="Android">Android</option>
            <option value="macOS">macOS</option>
          </select>

          {/* Clear Filters */}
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

      {/* Devices Grid */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredDevices.map((device) => {
            const PlatformIcon = platformIcons[device.platform];
            const StatusConfig = statusConfig[device.status];
            const StatusIcon = StatusConfig.icon;

            return (
              <div
                key={device.id}
                className="bg-white rounded-lg border border-gray-200 shadow-sm p-5 hover:shadow-md transition-shadow duration-150"
              >
                {/* Card Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                      <PlatformIcon className="w-6 h-6 text-gray-600" />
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
          })}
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
    </div>
  );
}
