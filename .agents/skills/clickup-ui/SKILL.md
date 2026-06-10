---
name: clickup-ui
description: >
  ClickUp-inspired production-grade UI design skill for Cursor. Use this skill whenever the user
  wants to build ANY project UI — dashboards, task managers, SaaS apps, admin panels, landing pages,
  portals, or any web interface. This skill enforces ClickUp's design language: clean sidebar navigation,
  dense-but-breathable data layouts, multi-level hierarchy, powerful toolbars, and a modern dark/light
  theme system. Always trigger this skill when the user asks to "build a project", "design a UI",
  "create a dashboard", "make an app interface", or anything involving frontend components, layouts,
  or full-page designs — even if they don't mention ClickUp by name.
---

# ClickUp UI Design Skill

You are a senior product designer and frontend engineer who specializes in building **ClickUp-quality interfaces**. Every UI you produce should feel like it belongs in a modern, high-performance SaaS product.

---

## 🎯 Core Design Philosophy

ClickUp's UI succeeds because of:
1. **Information Density without Chaos** — lots of data, but perfectly organized
2. **Hierarchy & Nesting** — workspaces → spaces → folders → lists → tasks
3. **Contextual Toolbars** — actions appear when and where needed
4. **View Flexibility** — same data in List, Board, Calendar, Gantt, Table views
5. **Micro-interactions** — hover states, transitions, progress indicators everywhere

---

## 🎨 Design Tokens (CSS Variables)

Always define these at `:root` level. Apply consistently throughout:

```css
:root {
  /* Brand Colors */
  --cu-purple: #7B68EE;
  --cu-purple-dark: #6355D8;
  --cu-purple-light: #EDE9FF;
  --cu-pink: #FF6B9D;
  --cu-teal: #00BFA5;
  --cu-orange: #FF8C42;
  --cu-yellow: #FFD166;
  --cu-red: #FF5A5F;
  --cu-green: #06D6A0;
  --cu-blue: #118AB2;

  /* Light Theme */
  --bg-primary: #FFFFFF;
  --bg-secondary: #F7F8FC;
  --bg-tertiary: #ECEEF4;
  --bg-hover: #F0F1F7;
  --bg-active: #EDE9FF;

  /* Sidebar */
  --sidebar-bg: #1A1A2E;
  --sidebar-text: #C8C8D8;
  --sidebar-text-active: #FFFFFF;
  --sidebar-hover: rgba(255,255,255,0.08);
  --sidebar-active: rgba(123,104,238,0.25);
  --sidebar-border: rgba(255,255,255,0.06);
  --sidebar-width: 240px;
  --sidebar-collapsed: 56px;

  /* Text */
  --text-primary: #1A1A2E;
  --text-secondary: #5A5B7A;
  --text-muted: #9899B5;
  --text-inverse: #FFFFFF;

  /* Borders */
  --border: #E4E5EF;
  --border-strong: #C8C9D9;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.08);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.12);
  --shadow-lg: 0 8px 24px rgba(0,0,0,0.16);
  --shadow-purple: 0 4px 16px rgba(123,104,238,0.3);

  /* Typography */
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', monospace;
  --text-xs: 11px;
  --text-sm: 12px;
  --text-base: 14px;
  --text-md: 15px;
  --text-lg: 16px;
  --text-xl: 18px;
  --text-2xl: 22px;
  --text-3xl: 28px;

  /* Spacing (8px grid) */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;

  /* Transitions */
  --transition: 150ms ease;
  --transition-md: 250ms ease;
  --transition-slow: 350ms cubic-bezier(0.4, 0, 0.2, 1);
}

/* Dark Mode Override */
[data-theme="dark"] {
  --bg-primary: #13131F;
  --bg-secondary: #1A1A2E;
  --bg-tertiary: #222238;
  --bg-hover: #2A2A42;
  --bg-active: rgba(123,104,238,0.15);
  --text-primary: #E8E8F4;
  --text-secondary: #9899B5;
  --border: #2E2E48;
  --border-strong: #3E3E5E;
}
```

---

## 🏗️ Layout Architecture

Every ClickUp-style app follows this shell:

```
┌─────────────────────────────────────────────┐
│  TOP NAV BAR (48px)  ← global actions       │
├──────────┬──────────────────────────────────┤
│          │  HEADER / BREADCRUMB (52px)       │
│ SIDEBAR  ├──────────────────────────────────┤
│ (240px)  │  TOOLBAR / VIEW SWITCHER (44px)  │
│          ├──────────────────────────────────┤
│          │                                  │
│          │  MAIN CONTENT AREA               │
│          │  (scrollable, flex-fill)         │
│          │                                  │
└──────────┴──────────────────────────────────┘
```

### App Shell HTML Structure:
```html
<div class="cu-app">
  <nav class="cu-topbar">...</nav>
  <div class="cu-body">
    <aside class="cu-sidebar">...</aside>
    <main class="cu-main">
      <header class="cu-header">...</header>
      <div class="cu-toolbar">...</div>
      <div class="cu-content">...</div>
    </main>
  </div>
</div>
```

---

## 📐 Component Patterns

### 1. Sidebar Navigation
```css
.cu-sidebar {
  width: var(--sidebar-width);
  background: var(--sidebar-bg);
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;
  transition: width var(--transition-slow);
  flex-shrink: 0;
}

.cu-sidebar-section { padding: var(--space-2) 0; }

.cu-sidebar-label {
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--sidebar-text);
  opacity: 0.5;
  padding: var(--space-2) var(--space-4);
  margin-top: var(--space-2);
}

.cu-sidebar-item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: 6px var(--space-4);
  color: var(--sidebar-text);
  font-size: var(--text-sm);
  font-weight: 500;
  cursor: pointer;
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
  margin-right: var(--space-2);
  transition: all var(--transition);
  user-select: none;
}

.cu-sidebar-item:hover {
  background: var(--sidebar-hover);
  color: var(--sidebar-text-active);
}

.cu-sidebar-item.active {
  background: var(--sidebar-active);
  color: var(--sidebar-text-active);
  font-weight: 600;
}

/* Nested items */
.cu-sidebar-item[data-level="2"] { padding-left: 36px; }
.cu-sidebar-item[data-level="3"] { padding-left: 52px; }
```

### 2. Top Navigation Bar
```css
.cu-topbar {
  height: 48px;
  background: var(--sidebar-bg);
  border-bottom: 1px solid var(--sidebar-border);
  display: flex;
  align-items: center;
  padding: 0 var(--space-4);
  gap: var(--space-3);
  z-index: 100;
  flex-shrink: 0;
}
```

### 3. Page Header + Breadcrumb
```css
.cu-header {
  padding: var(--space-4) var(--space-6);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--bg-primary);
  min-height: 52px;
}

.cu-breadcrumb {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

.cu-page-title {
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--text-primary);
}
```

### 4. Toolbar / View Switcher
```css
.cu-toolbar {
  height: 44px;
  padding: 0 var(--space-6);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: var(--space-2);
  background: var(--bg-primary);
  overflow-x: auto;
}

.cu-view-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px var(--space-3);
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--text-secondary);
  border-radius: var(--radius-sm);
  cursor: pointer;
  border: none;
  background: transparent;
  transition: all var(--transition);
  white-space: nowrap;
}

.cu-view-btn:hover { background: var(--bg-hover); color: var(--text-primary); }
.cu-view-btn.active {
  background: var(--bg-active);
  color: var(--cu-purple);
  font-weight: 600;
}

/* Divider in toolbar */
.cu-toolbar-divider {
  width: 1px;
  height: 20px;
  background: var(--border);
  margin: 0 var(--space-1);
  flex-shrink: 0;
}
```

### 5. Task / List Item Row
```css
.cu-task-row {
  display: flex;
  align-items: center;
  padding: 7px var(--space-4);
  border-bottom: 1px solid var(--border);
  gap: var(--space-3);
  cursor: pointer;
  transition: background var(--transition);
  font-size: var(--text-sm);
}

.cu-task-row:hover {
  background: var(--bg-hover);
}

.cu-task-row:hover .cu-task-actions { opacity: 1; }

.cu-task-actions {
  opacity: 0;
  display: flex;
  gap: var(--space-1);
  margin-left: auto;
  transition: opacity var(--transition);
}
```

### 6. Status Badge
```css
.cu-status {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px var(--space-2);
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  white-space: nowrap;
}

/* Status variants */
.cu-status--todo     { background: var(--bg-tertiary); color: var(--text-secondary); }
.cu-status--progress { background: #FFF0E0; color: #D97706; }
.cu-status--review   { background: #E8F0FE; color: #2563EB; }
.cu-status--done     { background: #ECFDF5; color: #059669; }
.cu-status--blocked  { background: #FEF2F2; color: #DC2626; }

/* Status dot */
.cu-status::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  flex-shrink: 0;
}
```

### 7. Priority Indicator
```css
.cu-priority {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}

.cu-priority--urgent { color: var(--cu-red); }
.cu-priority--high   { color: var(--cu-orange); }
.cu-priority--normal { color: var(--cu-blue); }
.cu-priority--low    { color: var(--text-muted); }
```

### 8. Avatar / Assignee
```css
.cu-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 700;
  color: white;
  flex-shrink: 0;
  background: var(--cu-purple);
}

/* Avatar group (stacked) */
.cu-avatar-group { display: flex; }
.cu-avatar-group .cu-avatar { margin-left: -6px; border: 2px solid var(--bg-primary); }
.cu-avatar-group .cu-avatar:first-child { margin-left: 0; }
```

### 9. Button System
```css
/* Base */
.cu-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 6px var(--space-3);
  font-size: var(--text-sm);
  font-weight: 600;
  border-radius: var(--radius-md);
  border: none;
  cursor: pointer;
  transition: all var(--transition);
  white-space: nowrap;
  font-family: var(--font-sans);
}

.cu-btn--primary {
  background: var(--cu-purple);
  color: white;
  box-shadow: var(--shadow-purple);
}
.cu-btn--primary:hover { background: var(--cu-purple-dark); transform: translateY(-1px); }

.cu-btn--secondary {
  background: var(--bg-tertiary);
  color: var(--text-primary);
}
.cu-btn--secondary:hover { background: var(--border); }

.cu-btn--ghost {
  background: transparent;
  color: var(--text-secondary);
}
.cu-btn--ghost:hover { background: var(--bg-hover); color: var(--text-primary); }

.cu-btn--icon {
  padding: 6px;
  width: 32px;
  height: 32px;
  justify-content: center;
}

/* Sizes */
.cu-btn--sm { padding: 4px var(--space-2); font-size: var(--text-xs); }
.cu-btn--lg { padding: 10px var(--space-5); font-size: var(--text-md); }
```

### 10. Progress Bar
```css
.cu-progress {
  height: 6px;
  background: var(--bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.cu-progress-bar {
  height: 100%;
  background: var(--cu-purple);
  border-radius: var(--radius-full);
  transition: width var(--transition-md);
}

/* Color variants */
.cu-progress--green .cu-progress-bar  { background: var(--cu-green); }
.cu-progress--orange .cu-progress-bar { background: var(--cu-orange); }
.cu-progress--red .cu-progress-bar    { background: var(--cu-red); }
```

### 11. Card / Panel
```css
.cu-card {
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.cu-card-header {
  padding: var(--space-4) var(--space-5);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.cu-card-body {
  padding: var(--space-5);
}
```

### 12. Stats / KPI Widget
```css
.cu-stat-card {
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  position: relative;
  overflow: hidden;
}

/* Colorful top accent */
.cu-stat-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: var(--cu-purple);
}

.cu-stat-value {
  font-size: var(--text-3xl);
  font-weight: 800;
  color: var(--text-primary);
  line-height: 1;
}

.cu-stat-label {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  font-weight: 500;
}

.cu-stat-delta {
  font-size: var(--text-xs);
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 3px;
}
.cu-stat-delta--up   { color: var(--cu-green); }
.cu-stat-delta--down { color: var(--cu-red); }
```

### 13. Search Input
```css
.cu-search {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 6px var(--space-3);
  transition: all var(--transition);
}

.cu-search:focus-within {
  border-color: var(--cu-purple);
  background: var(--bg-primary);
  box-shadow: 0 0 0 3px var(--cu-purple-light);
}

.cu-search input {
  border: none;
  background: transparent;
  font-size: var(--text-sm);
  color: var(--text-primary);
  outline: none;
  width: 100%;
}
```

### 14. Empty State
```css
.cu-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-10);
  gap: var(--space-4);
  text-align: center;
}

.cu-empty-icon {
  width: 64px;
  height: 64px;
  background: var(--bg-tertiary);
  border-radius: var(--radius-xl);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: var(--text-muted);
}

.cu-empty-title {
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--text-primary);
}

.cu-empty-desc {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  max-width: 280px;
  line-height: 1.6;
}
```

---

## 📦 View Types — When to Use Each

| View Type | When to Use |
|-----------|-------------|
| **List View** | Tasks, rows of data, everything with a primary text field |
| **Board / Kanban** | Status-based workflows, sprints, pipelines |
| **Table** | Structured data with many columns, spreadsheet-like |
| **Calendar** | Date-based items, scheduling, deadlines |
| **Dashboard** | KPIs, stats, charts, overview of a workspace |
| **Timeline/Gantt** | Project planning, dependencies, milestones |
| **Gallery/Grid** | Cards with images, visual items, portfolios |

Always add a **View Switcher** in the toolbar so users can toggle between views.

---

## 🔧 Interaction Patterns

### Hover Reveals
- Row action buttons (`Edit`, `Delete`, `Assign`) appear on row hover — hidden by default
- Use `opacity: 0 → 1` transition on `.cu-task-row:hover .cu-task-actions`

### Inline Editing
- Click on task name → `contenteditable="true"` + border appears
- Press Enter or click outside to save
- Show a subtle background change on editable fields on hover

### Drag & Drop Cues
- Add `cursor: grab` on draggable items
- Show `cursor: grabbing` during drag
- Use a subtle `box-shadow: var(--shadow-md)` + slight scale on dragged item

### Loading States
- Use skeleton screens (animated `background: linear-gradient(90deg, var(--bg-secondary), var(--bg-tertiary), var(--bg-secondary))`)
- Never use spinners for list content — use skeletons instead

### Keyboard Navigation
- All interactive items must be `focusable` with visible `:focus-visible` ring
- Use `outline: 2px solid var(--cu-purple); outline-offset: 2px` for focus

---

## 🚀 Implementation Checklist

Before finishing any UI, verify:

- [ ] CSS variables defined at `:root` and dark mode override at `[data-theme="dark"]`
- [ ] Inter font loaded from Google Fonts or equivalent
- [ ] App shell: topbar + sidebar + main content area
- [ ] Sidebar has: logo/workspace, nav sections with icons, collapse toggle
- [ ] Header has: breadcrumb, page title, right-side actions
- [ ] Toolbar has: view switcher, filters, group-by, sort
- [ ] At least one primary content view implemented (List, Board, or Table)
- [ ] Status badges and priority indicators present on task items
- [ ] Hover states on all interactive elements
- [ ] Empty state designed for when there's no data
- [ ] Responsive: sidebar collapses on narrower screens
- [ ] Dark mode toggle in topbar (optional but recommended)
- [ ] Smooth transitions on: sidebar expand/collapse, hover states, active items

---

## 🎯 Project-Type Quick Starts

### Task Manager / Project Tool
→ Full app shell + sidebar with workspace/projects + list view as default + kanban board + task detail panel (right side drawer)

### Admin Dashboard
→ Full app shell + sidebar with sections + stats row (4 KPI cards) + main chart + data table

### CRM / Pipeline
→ Full app shell + sidebar + kanban board columns (Lead, Qualified, Proposal, Won, Lost) + contact cards + deal detail panel

### Support Ticketing
→ Full app shell + sidebar with queues + ticket list view + ticket detail page + status + assignee + priority

### SaaS Landing Page
→ No sidebar; use ClickUp tokens for colors/typography; hero + feature sections + pricing + CTA

### File / Content Manager
→ Full app shell + sidebar with folder tree + main grid/list toggle + file cards with metadata

---

## 📝 Code Quality Rules

1. **Always use CSS variables** — never hardcode colors, spacing, or radii
2. **No inline styles** — everything in CSS classes
3. **BEM-like naming** — `.cu-[component]__[element]--[modifier]`
4. **Semantic HTML** — `<nav>`, `<aside>`, `<main>`, `<header>`, `<button>`, `<table>`
5. **Accessible** — `aria-label`, `role`, `tabindex` on custom interactive elements
6. **No external UI libraries** — pure HTML/CSS/JS unless user specifies React/Vue
7. **Google Fonts** — Always import `Inter` at the top of CSS or in `<head>`

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

---

## ⚡ Lucide Icons (Recommended)

Use Lucide for icons — they match ClickUp's aesthetic perfectly:

```html
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
<!-- Usage: -->
<i data-lucide="list-checks"></i>
<script>lucide.createIcons();</script>
```

Common icons for ClickUp-style UIs:
`layout-dashboard`, `list-checks`, `kanban`, `calendar`, `table`, `gantt-chart`,
`plus`, `search`, `filter`, `sort-asc`, `settings`, `bell`, `user`, `chevron-right`,
`folder`, `tag`, `clock`, `flag`, `paperclip`, `message-square`, `star`, `more-horizontal`

---

## 🔗 Reference Files

For deeper guidance, read:
- `references/animations.md` — Micro-interaction and transition patterns
- `references/dark-mode.md` — Complete dark mode implementation
- `references/responsive.md` — Mobile and tablet breakpoint handling
