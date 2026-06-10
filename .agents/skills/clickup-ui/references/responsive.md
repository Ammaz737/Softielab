# Responsive Design Patterns

## Breakpoints
```css
/* Mobile first */
/* xs: default (< 640px) */
/* sm: 640px+  */
/* md: 768px+  — tablet */
/* lg: 1024px+ — laptop */
/* xl: 1280px+ — desktop */

@media (max-width: 768px) {
  /* Sidebar becomes an overlay drawer */
  .cu-sidebar {
    position: fixed;
    top: 0; left: 0; bottom: 0;
    z-index: 200;
    transform: translateX(-100%);
    transition: transform var(--transition-slow);
    box-shadow: var(--shadow-lg);
  }
  .cu-sidebar.open { transform: translateX(0); }

  /* Main fills full width */
  .cu-main { margin-left: 0 !important; }

  /* Toolbar scrolls horizontally */
  .cu-toolbar { overflow-x: auto; flex-wrap: nowrap; }

  /* Stats stack to 2 columns */
  .cu-stats-grid { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 480px) {
  /* Single column stats */
  .cu-stats-grid { grid-template-columns: 1fr; }

  /* Hide non-essential columns in list */
  .cu-col--optional { display: none; }
}
```

## Hamburger Toggle (Mobile)
```html
<button class="cu-hamburger" onclick="toggleSidebar()" aria-label="Toggle menu">
  <i data-lucide="menu"></i>
</button>
```

```css
.cu-hamburger {
  display: none;
  background: transparent;
  border: none;
  color: var(--sidebar-text);
  cursor: pointer;
  padding: var(--space-2);
  border-radius: var(--radius-md);
}

@media (max-width: 768px) {
  .cu-hamburger { display: flex; align-items: center; }
}
```
