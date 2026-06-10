# Animations & Micro-interactions

## Page Load (Staggered Reveal)
```css
@keyframes cu-fade-in-up {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}

.cu-animate {
  animation: cu-fade-in-up 300ms ease both;
}

/* Stagger children */
.cu-animate-children > *:nth-child(1) { animation-delay: 0ms; }
.cu-animate-children > *:nth-child(2) { animation-delay: 60ms; }
.cu-animate-children > *:nth-child(3) { animation-delay: 120ms; }
.cu-animate-children > *:nth-child(4) { animation-delay: 180ms; }
.cu-animate-children > *:nth-child(5) { animation-delay: 240ms; }
```

## Sidebar Collapse
```css
.cu-sidebar {
  transition: width 300ms cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

.cu-sidebar.collapsed { width: var(--sidebar-collapsed); }
.cu-sidebar.collapsed .cu-sidebar-label,
.cu-sidebar.collapsed .cu-sidebar-item span { opacity: 0; width: 0; overflow: hidden; }
```

## Skeleton Loading
```css
@keyframes skeleton-shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

.cu-skeleton {
  background: linear-gradient(
    90deg,
    var(--bg-secondary) 25%,
    var(--bg-tertiary) 50%,
    var(--bg-secondary) 75%
  );
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.5s infinite;
  border-radius: var(--radius-sm);
}
```

## Dropdown Menu
```css
.cu-dropdown {
  position: absolute;
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  min-width: 180px;
  padding: var(--space-1) 0;
  z-index: 1000;
  animation: cu-fade-in-up 150ms ease;
}
```

## Toast Notification
```css
@keyframes cu-toast-in {
  from { transform: translateX(100%); opacity: 0; }
  to   { transform: translateX(0); opacity: 1; }
}

.cu-toast {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  background: var(--text-primary);
  color: var(--bg-primary);
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-lg);
  font-size: var(--text-sm);
  font-weight: 500;
  box-shadow: var(--shadow-lg);
  animation: cu-toast-in 250ms ease;
}
```
