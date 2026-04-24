import {
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  Smartphone,
  Activity,
  Play,
  Pause
} from 'lucide-react';

const stats = [
  { label: 'Total Tests', value: '1,234', icon: Activity, trend: '+12%', color: 'blue' },
  { label: 'Passed', value: '1,089', icon: CheckCircle, trend: '+8%', color: 'emerald' },
  { label: 'Failed', value: '145', icon: XCircle, trend: '-3%', color: 'red' },
  { label: 'Pending', value: '89', icon: Clock, trend: '+5%', color: 'amber' },
];

const recentTests = [
  { id: 'TST-001', name: 'Login Flow Test', device: 'iPhone 15 Pro', status: 'passed', duration: '2.3s' },
  { id: 'TST-002', name: 'Checkout Process', device: 'Samsung S24', status: 'failed', duration: '5.1s' },
  { id: 'TST-003', name: 'Search Function', device: 'Google Pixel 8', status: 'passed', duration: '1.8s' },
  { id: 'TST-004', name: 'Profile Update', device: 'iPhone 14', status: 'pending', duration: '-' },
];

const devices = [
  { name: 'iPhone 15 Pro', platform: 'iOS', status: 'online', tests: 234 },
  { name: 'Samsung S24 Ultra', platform: 'Android', status: 'online', tests: 189 },
  { name: 'Google Pixel 8', platform: 'Android', status: 'busy', tests: 156 },
  { name: 'iPhone 14', platform: 'iOS', status: 'offline', tests: 98 },
];

const statusColors = {
  passed: 'bg-emerald-100 text-emerald-700',
  failed: 'bg-red-100 text-red-700',
  pending: 'bg-amber-100 text-amber-700',
  online: 'bg-emerald-500',
  busy: 'bg-amber-500',
  offline: 'bg-slate-400',
};

export default function Dashboard() {
  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 mt-1">Overview of your auto test system</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-${stat.color}-50`}>
                  <Icon className={`w-5 h-5 text-${stat.color}-600`} />
                </div>
                <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
                  <TrendingUp className="w-3 h-3" />
                  {stat.trend}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
              <p className="text-sm text-slate-500">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Tests */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">Recent Test Runs</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">ID</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Test Name</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Device</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentTests.map((test) => (
                  <tr key={test.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-4 text-sm font-mono text-slate-600">{test.id}</td>
                    <td className="px-5 py-4 text-sm font-medium text-slate-900">{test.name}</td>
                    <td className="px-5 py-4 text-sm text-slate-600">{test.device}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[test.status]}`}>
                        {test.status === 'passed' && <CheckCircle className="w-3 h-3" />}
                        {test.status === 'failed' && <XCircle className="w-3 h-3" />}
                        {test.status === 'pending' && <Clock className="w-3 h-3" />}
                        {test.status.charAt(0).toUpperCase() + test.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">{test.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Device Status */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">Device Status</h2>
            <button className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
              <Smartphone className="w-4 h-4 text-slate-500" />
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {devices.map((device) => (
              <div key={device.name} className="px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                      <Smartphone className="w-5 h-5 text-slate-600" />
                    </div>
                    <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${statusColors[device.status]}`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">{device.name}</p>
                    <p className="text-xs text-slate-500">{device.platform} • {device.tests} tests</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  device.status === 'online' ? 'bg-emerald-50 text-emerald-700' :
                  device.status === 'busy' ? 'bg-amber-50 text-amber-700' :
                  'bg-slate-100 text-slate-600'
                }`}>
                  {device.status}
                </span>
              </div>
            ))}
          </div>
          <div className="px-5 py-4 border-t border-slate-200 bg-slate-50">
            <button className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">
              <Play className="w-4 h-4" />
              Run Quick Test
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <button className="flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Play className="w-5 h-5 text-blue-600" />
          </div>
          <span className="text-sm font-medium text-slate-700">Run All Tests</span>
        </button>
        <button className="flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all">
          <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
            <Pause className="w-5 h-5 text-emerald-600" />
          </div>
          <span className="text-sm font-medium text-slate-700">Pause Tests</span>
        </button>
        <button className="flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-200 hover:border-amber-300 hover:shadow-md transition-all">
          <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
            <Activity className="w-5 h-5 text-amber-600" />
          </div>
          <span className="text-sm font-medium text-slate-700">View Reports</span>
        </button>
        <button className="flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all">
          <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
            <Smartphone className="w-5 h-5 text-slate-600" />
          </div>
          <span className="text-sm font-medium text-slate-700">Add Device</span>
        </button>
      </div>
    </div>
  );
}