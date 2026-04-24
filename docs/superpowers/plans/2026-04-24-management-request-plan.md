# Management Request Page - Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign Management Request page to be professional, spacious, and clean - full width, with breadcrumb header, filter dropdowns, polished table with sticky header.

**Architecture:** Single-page React component with inline sub-components. Uses existing designSystem.js for consistent styling. Mock data remains the same.

**Tech Stack:** React 19, Tailwind CSS v4, Lucide React icons, Zustand (store not used yet, future-proof)

---

## File Structure

- **Modify:** `src/pages/ManagementRequest.jsx` - Complete rewrite with new design

---

## Tasks

### Task 1: Header Section with Breadcrumb

**Files:**
- Modify: `src/pages/ManagementRequest.jsx:1-30`

- [ ] **Step 1: Add import for ChevronRight icon**

```jsx
import { ChevronRight } from 'lucide-react';
```

- [ ] **Step 2: Create header section with breadcrumb and title**

```jsx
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
      <p className="text-sm text-gray-500 mt-0.5">Manage and monitor all automated test executions</p>
    </div>
    <button className="px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-150">
      + New Request
    </button>
  </div>
</div>
```

- [ ] **Step 3: Test that page renders without error**

Run: Refresh browser at http://localhost:5173 (dev server should be running)
Expected: Page loads with breadcrumb visible at top

- [ ] **Step 4: Commit**

```bash
git add src/pages/ManagementRequest.jsx
git commit -m "feat: add breadcrumb header and title to ManagementRequest"
```

---

### Task 2: Filter Bar with Dropdown Selects

**Files:**
- Modify: `src/pages/ManagementRequest.jsx:30-70`

- [ ] **Step 1: Add state for filters**

```jsx
const [filters, setFilters] = useState({
  search: '',
  status: 'all',
  priority: 'all',
  device: 'all'
});
```

- [ ] **Step 2: Create filter bar component**

```jsx
<div className="px-6 mb-5">
  <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
    {/* Search Input */}
    <div className="relative flex-1 max-w-md">
      <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
      <input
        type="text"
        placeholder="Search requests..."
        value={filters.search}
        onChange={(e) => setFilters(f => ({ ...f, search: e.target.value }))}
        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors duration-150"
      />
    </div>

    {/* Filter Selects */}
    <select
      value={filters.status}
      onChange={(e) => setFilters(f => ({ ...f, status: e.target.value }))}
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
      onChange={(e) => setFilters(f => ({ ...f, priority: e.target.value }))}
      className="px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer transition-colors duration-150"
    >
      <option value="all">All Priority</option>
      <option value="high">High</option>
      <option value="medium">Medium</option>
      <option value="low">Low</option>
    </select>

    <select
      value={filters.device}
      onChange={(e) => setFilters(f => ({ ...f, device: e.target.value }))}
      className="px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer transition-colors duration-150"
    >
      <option value="all">All Devices</option>
      <option value="iPhone 15 Pro">iPhone 15 Pro</option>
      <option value="Samsung S24">Samsung S24</option>
      <option value="Google Pixel 8">Google Pixel 8</option>
      <option value="iPhone 14">iPhone 14</option>
    </select>

    {/* Clear Filters */}
    {(filters.status !== 'all' || filters.priority !== 'all' || filters.device !== 'all' || filters.search) && (
      <button
        onClick={() => setFilters({ search: '', status: 'all', priority: 'all', device: 'all' })}
        className="text-sm text-blue-600 hover:text-blue-700 font-medium"
      >
        Clear filters
      </button>
    )}
  </div>
</div>
```

- [ ] **Step 3: Test filter interaction**

Run: Refresh and type in search, select dropdowns
Expected: Filters work independently, clear button appears when filters active

- [ ] **Step 4: Commit**

```bash
git add src/pages/ManagementRequest.jsx
git commit -m "feat: add filter bar with dropdown selects"
```

---

### Task 3: Main Table with Sticky Header

**Files:**
- Modify: `src/pages/ManagementRequest.jsx:70-150`

- [ ] **Step 1: Update filteredRequests logic**

```jsx
const filteredRequests = mockRequests.filter((request) => {
  const matchesSearch =
    request.name.toLowerCase().includes(filters.search.toLowerCase()) ||
    request.id.toLowerCase().includes(filters.search.toLowerCase());
  const matchesStatus = filters.status === 'all' || request.status === filters.status;
  const matchesPriority = filters.priority === 'all' || request.priority === filters.priority;
  const matchesDevice = filters.device === 'all' || request.device === filters.device;
  return matchesSearch && matchesStatus && matchesPriority && matchesDevice;
});
```

- [ ] **Step 2: Create table structure**

```jsx
<div className="px-6 pb-6">
  <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50/50 border-b border-gray-200 sticky top-0">
          <tr>
            <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Request</th>
            <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Device</th>
            <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Type</th>
            <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Priority</th>
            <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
            <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Last Run</th>
            <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Pass Rate</th>
            <th className="text-right px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {filteredRequests.map((request) => (
            <tr key={request.id} className="hover:bg-gray-50 transition-colors duration-150">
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
                <span className={`px-2.5 py-1 rounded text-xs font-medium ${
                  request.priority === 'high' ? 'bg-red-50 text-red-600' :
                  request.priority === 'medium' ? 'bg-amber-50 text-amber-600' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {request.priority}
                </span>
              </td>
              <td className="px-5 py-4">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                  request.status === 'completed' ? 'bg-emerald-50 text-emerald-600' :
                  request.status === 'failed' ? 'bg-red-50 text-red-600' :
                  request.status === 'pending' ? 'bg-amber-50 text-amber-600' :
                  'bg-blue-50 text-blue-600'
                }`}>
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
                          request.passRate >= 90 ? 'bg-emerald-500' :
                          request.passRate >= 70 ? 'bg-amber-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${request.passRate}%` }}
                      />
                    </div>
                    <span className={`text-xs font-medium ${
                      request.passRate >= 90 ? 'text-emerald-600' :
                      request.passRate >= 70 ? 'text-amber-600' : 'text-red-600'
                    }`}>
                      {request.passRate}%
                    </span>
                  </div>
                ) : (
                  <span className="text-gray-400">-</span>
                )}
              </td>
              <td className="px-5 py-4">
                <div className="flex items-center justify-end gap-1">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-150" title="Run">
                    <Play className="w-4 h-4 text-gray-500" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-150" title="Edit">
                    <Edit className="w-4 h-4 text-gray-500" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-150" title="More">
                    <MoreVertical className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
```

- [ ] **Step 3: Test table renders correctly**

Run: Refresh browser
Expected: Table with sticky header, hover effects, pass rate bars visible

- [ ] **Step 4: Commit**

```bash
git add src/pages/ManagementRequest.jsx
git commit -m "feat: add main table with sticky header and pass rate bars"
```

---

### Task 4: Empty State

**Files:**
- Modify: `src/pages/ManagementRequest.jsx:150-170`

- [ ] **Step 1: Add empty state after table body**

```jsx
{filteredRequests.length === 0 && (
  <div className="py-16 text-center">
    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
      <Search className="w-8 h-8 text-gray-400" />
    </div>
    <h3 className="text-base font-medium text-gray-900 mb-1">No requests found</h3>
    <p className="text-sm text-gray-500 mb-3">Try adjusting your search or filter criteria</p>
    <button
      onClick={() => setFilters({ search: '', status: 'all', priority: 'all', device: 'all' })}
      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
    >
      Clear all filters
    </button>
  </div>
)}
```

- [ ] **Step 2: Test empty state**

Run: Search for something that doesn't exist (e.g., "xyz123")
Expected: Empty state appears with clear filters button

- [ ] **Step 3: Commit**

```bash
git add src/pages/ManagementRequest.jsx
git commit -m "feat: add empty state with clear filters action"
```

---

### Task 5: Pagination

**Files:**
- Modify: `src/pages/ManagementRequest.jsx:170-190`

- [ ] **Step 1: Add pagination bar**

```jsx
<div className="px-5 py-4 border-t border-gray-200 bg-gray-50/50 flex items-center justify-between">
  <p className="text-sm text-gray-500">
    Showing <span className="font-medium text-gray-700">{filteredRequests.length}</span> of <span className="font-medium text-gray-700">{mockRequests.length}</span> results
  </p>
  <div className="flex items-center gap-1.5">
    <button className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150" disabled>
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
```

- [ ] **Step 2: Close the wrapping divs**

```jsx
    </div>
  </div>
</div>
```

- [ ] **Step 3: Test pagination**

Run: Refresh browser
Expected: Pagination bar at bottom showing correct counts

- [ ] **Step 4: Commit**

```bash
git add src/pages/ManagementRequest.jsx
git commit -m "feat: add pagination controls"
```

---

## Spec Coverage Check

- [x] Full Width layout - DONE (no max-width, px-6 containers)
- [x] Breadcrumb header - DONE (Task 1)
- [x] Filter bar with dropdowns - DONE (Task 2)
- [x] Sticky header table - DONE (Task 3)
- [x] Pass rate progress bar - DONE (Task 3)
- [x] Action buttons - DONE (Task 3)
- [x] Empty state - DONE (Task 4)
- [x] Pagination - DONE (Task 5)
- [x] Professional polish (shadows, radius, transitions) - DONE throughout

## Deferred Items (Not in This Plan)
- View toggle (Grid/List)
- Sortable columns
- Bulk selection
- More dropdown menu

---

## Execution Options

**Plan complete and saved to `docs/superpowers/plans/2026-04-24-management-request-plan.md`. Two execution options:**

**1. Subagent-Driven (recommended)** - I dispatch a fresh subagent per task, review between tasks, fast iteration

**2. Inline Execution** - Execute tasks in this session using executing-plans, batch execution with checkpoints

**Which approach?**
