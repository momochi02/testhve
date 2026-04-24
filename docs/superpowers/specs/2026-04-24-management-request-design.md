# Management Request Page - Redesign Spec

## Overview
Redesign the Management Request page to be professional, spacious, and clean. Use full screen width, with better visual hierarchy and polish.

## Design Direction: "Spacious & Clean"

### Layout Structure
- **Full Width**: Remove max-width constraint, page uses 100% viewport width
- **Page Padding**: px-6 py-5 (24px/20px)
- **Section Spacing**: gap-6 between major sections

### Header Section
- **Breadcrumb**: Home / Requests (small text, muted color)
- **Title Area**:
  - Main title: "Test Requests" (text-xl, semibold)
  - Subtitle: "Manage and monitor all automated test executions" (text-sm, muted)
- **Action Bar**: "New Request" button (primary style), aligned right

### Filter Section
- **Layout**: Horizontal bar below header, flex items center gap-4
- **Search**: Left side, expandable input with search icon
- **Filter Dropdown**:
  - Status filter as styled select dropdown
  - Priority filter as styled select dropdown
  - Device filter as styled select dropdown
  - "Clear filters" link text button when any filter active
- **View Toggle**: Grid/List view icons (optional, can defer)

### Table Section
- **Style**: Clean white background, subtle border, rounded-lg
- **Header**:
  - Sticky on scroll
  - bg-gray-50/50, text-xs uppercase, tracking-wide
  - Sortable columns with chevron icons
- **Rows**:
  - hover:bg-gray-50 with subtle transition
  - Border-bottom for separation (not full grid lines)
  - Alternating row background (optional) - deferred
- **Cells**:
  - Request Name: bold, ID in monospace below (muted)
  - Status: pill badge with icon + text
  - Priority: colored badge
  - Pass Rate: percentage with small progress indicator bar
  - Last Run: relative time ("2 hours ago") or datetime
- **Actions Column**:
  - Right-aligned
  - 3 primary actions visible: Run, Edit, More (...)
  - More (...) opens dropdown: Duplicate, Export, Delete

### Empty State
- Centered illustration/icon
- "No requests found" heading
- Helpful message + "Clear filters" action

### Pagination
- Bottom of table, right-aligned
- Simple Previous/Next with page numbers
- "Showing X-Y of Z results" text

## Visual Polish Details
- Subtle shadows: shadow-sm on cards
- Border color: gray-100/200 (not slate)
- Border radius: rounded-lg (12px)
- Hover transitions: 150ms ease
- Focus states: ring-2 ring-blue-500/20
- Typography: Use design system font sizes

## Component Mapping
| Component | File | Notes |
|-----------|------|-------|
| StatusBadge | Inline | Reusable pill component |
| PriorityBadge | Inline | Colored badge |
| PassRateCell | Inline | Bar + percentage |
| ActionMenu | Inline | Dropdown on "..." |
| FilterBar | Inline | Search + dropdowns |
| EmptyState | Inline | Centered content |

## Implementation Priority
1. Header with breadcrumb + action button
2. Filter bar with dropdown selects
3. Table with sticky header
4. Polish: shadows, spacing, hover states
5. Empty state
6. Pagination (if time)

## Deferred
- View toggle (Grid/List)
- Alternating row colors
- Sortable columns
- Bulk selection
