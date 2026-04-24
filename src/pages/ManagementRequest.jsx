import { useState } from 'react';
import {
  Search,
  Play,
  Pause,
  Trash2,
  Copy,
  Download,
  MoreVertical,
  CheckCircle,
  XCircle,
  Clock,
  Edit,
  ChevronRight,
} from 'lucide-react';

const mockRequests = [
  {
    id: 'REQ-001',
    name: 'Login Flow Test',
    device: 'iPhone 15 Pro',
    testType: 'Functional',
    priority: 'high',
    status: 'completed',
    lastRun: '2026-04-24 08:30',
    duration: '2m 15s',
    passRate: 98,
  },
  {
    id: 'REQ-002',
    name: 'Checkout Process',
    device: 'Samsung S24',
    testType: 'Functional',
    priority: 'high',
    status: 'failed',
    lastRun: '2026-04-24 09:15',
    duration: '5m 42s',
    passRate: 72,
  },
  {
    id: 'REQ-003',
    name: 'Search Functionality',
    device: 'Google Pixel 8',
    testType: 'UI',
    priority: 'medium',
    status: 'completed',
    lastRun: '2026-04-24 10:00',
    duration: '1m 30s',
    passRate: 100,
  },
  {
    id: 'REQ-004',
    name: 'Profile Update Flow',
    device: 'iPhone 14',
    testType: 'Functional',
    priority: 'low',
    status: 'pending',
    lastRun: '2026-04-23 14:20',
    duration: '-',
    passRate: '-',
  },
  {
    id: 'REQ-005',
    name: 'Performance Benchmark',
    device: 'Samsung S24',
    testType: 'Performance',
    priority: 'medium',
    status: 'running',
    lastRun: '2026-04-24 10:45',
    duration: '3m 20s',
    passRate: '-',
  },
  {
    id: 'REQ-006',
    name: 'Security Scan',
    device: 'iPhone 15 Pro',
    testType: 'Security',
    priority: 'high',
    status: 'completed',
    lastRun: '2026-04-24 07:00',
    duration: '12m 05s',
    passRate: 95,
  },
];

export default function ManagementRequest() {
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    priority: 'all',
    device: 'all',
  });

  const filteredRequests = mockRequests.filter((request) => {
    const matchesSearch =
      request.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      request.id.toLowerCase().includes(filters.search.toLowerCase());
    const matchesStatus = filters.status === 'all' || request.status === filters.status;
    const matchesPriority = filters.priority === 'all' || request.priority === filters.priority;
    const matchesDevice = filters.device === 'all' || request.device === filters.device;
    return matchesSearch && matchesStatus && matchesPriority && matchesDevice;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="px-6 py-5">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-3">
          <span className="hover:text-gray-700 cursor-pointer">Home</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">Requests</span>
        </nav>

        {/* Title Row */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Test Requests</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Manage and monitor all automated test executions
            </p>
          </div>
          <button className="px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-150">
            + New Request
          </button>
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
              placeholder="Search requests..."
              value={filters.search}
              onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors duration-150"
            />
          </div>

          {/* Filter Selects */}
          <select
            value={filters.status}
            onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}
            className="px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer transition-colors duration-150"
          >
            <option value="all">All Status</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
            <option value="pending">Pending</option>
            <option value="running">Running</option>
          </select>

          <select
            value={filters.priority}
            onChange={(e) => setFilters((f) => ({ ...f, priority: e.target.value }))}
            className="px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer transition-colors duration-150"
          >
            <option value="all">All Priority</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          <select
            value={filters.device}
            onChange={(e) => setFilters((f) => ({ ...f, device: e.target.value }))}
            className="px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer transition-colors duration-150"
          >
            <option value="all">All Devices</option>
            <option value="iPhone 15 Pro">iPhone 15 Pro</option>
            <option value="Samsung S24">Samsung S24</option>
            <option value="Google Pixel 8">Google Pixel 8</option>
            <option value="iPhone 14">iPhone 14</option>
          </select>

          {/* Clear Filters */}
          {(filters.status !== 'all' ||
            filters.priority !== 'all' ||
            filters.device !== 'all' ||
            filters.search) && (
            <button
              onClick={() =>
                setFilters({ search: '', status: 'all', priority: 'all', device: 'all' })
              }
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Main Table */}
      <div className="px-6 pb-6">
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50/50 border-b border-gray-200 sticky top-0">
                <tr>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Request
                  </th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Device
                  </th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Type
                  </th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Priority
                  </th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Status
                  </th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Last Run
                  </th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Pass Rate
                  </th>
                  <th className="text-right px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredRequests.map((request) => (
                  <tr
                    key={request.id}
                    className="hover:bg-gray-50 transition-colors duration-150"
                  >
                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-900">{request.name}</p>
                      <p className="text-xs text-gray-500 font-mono mt-0.5">{request.id}</p>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-600">{request.device}</td>
                    <td className="px-5 py-4">
                      <span className="px-2.5 py-1 bg-gray-100 rounded text-xs text-gray-600 font-medium">
                        {request.testType}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`px-2.5 py-1 rounded text-xs font-medium ${
                          request.priority === 'high'
                            ? 'bg-red-50 text-red-600'
                            : request.priority === 'medium'
                              ? 'bg-amber-50 text-amber-600'
                              : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {request.priority}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                          request.status === 'completed'
                            ? 'bg-emerald-50 text-emerald-600'
                            : request.status === 'failed'
                              ? 'bg-red-50 text-red-600'
                              : request.status === 'pending'
                                ? 'bg-amber-50 text-amber-600'
                                : 'bg-blue-50 text-blue-600'
                        }`}
                      >
                        {request.status === 'completed' && <CheckCircle className="w-3 h-3" />}
                        {request.status === 'failed' && <XCircle className="w-3 h-3" />}
                        {request.status === 'pending' && <Clock className="w-3 h-3" />}
                        {request.status === 'running' && <Play className="w-3 h-3" />}
                        {request.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-500">{request.lastRun}</td>
                    <td className="px-5 py-4">
                      {request.passRate !== '-' ? (
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                request.passRate >= 90
                                  ? 'bg-emerald-500'
                                  : request.passRate >= 70
                                    ? 'bg-amber-500'
                                    : 'bg-red-500'
                              }`}
                              style={{ width: `${request.passRate}%` }}
                            />
                          </div>
                          <span
                            className={`text-xs font-medium ${
                              request.passRate >= 90
                                ? 'text-emerald-600'
                                : request.passRate >= 70
                                  ? 'text-amber-600'
                                  : 'text-red-600'
                            }`}
                          >
                            {request.passRate}%
                          </span>
                        </div>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-150"
                          title="Run"
                        >
                          <Play className="w-4 h-4 text-gray-500" />
                        </button>
                        <button
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-150"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4 text-gray-500" />
                        </button>
                        <button
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-150"
                          title="More"
                        >
                          <MoreVertical className="w-4 h-4 text-gray-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {filteredRequests.length === 0 && (
            <div className="py-16 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-base font-medium text-gray-900 mb-1">No requests found</h3>
              <p className="text-sm text-gray-500 mb-3">
                Try adjusting your search or filter criteria
              </p>
              <button
                onClick={() =>
                  setFilters({ search: '', status: 'all', priority: 'all', device: 'all' })
                }
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Clear all filters
              </button>
            </div>
          )}

          {/* Pagination */}
          <div className="px-5 py-4 border-t border-gray-200 bg-gray-50/50 flex items-center justify-between">
            <p className="text-sm text-gray-500">
              Showing <span className="font-medium text-gray-700">{filteredRequests.length}</span>{' '}
              of <span className="font-medium text-gray-700">{mockRequests.length}</span> results
            </p>
            <div className="flex items-center gap-1.5">
              <button
                className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
                disabled
              >
                Previous
              </button>
              <button className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg">1</button>
              <button className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-white transition-colors duration-150">
                2
              </button>
              <button className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-white transition-colors duration-150">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
