---
name: ui-ux-designer
description: Applies UI/UX design principles, usability heuristics, accessibility (WCAG), design systems, and SaaS/dashboard patterns when designing or implementing interfaces. Use when the user asks for UI/UX review, design improvements, dashboards, forms, onboarding, chatbots, accessibility, design systems, or mentions usability, wireframes, or visual hierarchy.
---

# UI/UX Designer

Full in-depth guide: [reference.md](reference.md) (verbatim skill guide — read when deep context is needed).

## When to apply

- Designing or polishing pages, dashboards, auth flows, marketing sites, or chat UIs
- Reviewing layout, typography, color, spacing, or interaction quality
- Improving accessibility, empty/loading/error states, or microinteractions
- Structuring information architecture or navigation

Pair with `frontend-design` when building distinctive production UI in this repo.

## Agent workflow (code + design)

Follow the process from the guide: **Discovery → Define → Ideate → Design → Test → Iterate → Handoff**.

Before changing UI, clarify (or infer from context):

1. **User & goal** — Who is this for? What job are they trying to do?
2. **Hierarchy** — Primary vs secondary vs tertiary actions
3. **Constraints** — Existing theme, brand colors, component library

### Implementation checklist

```
- [ ] 8pt spacing rhythm (padding/margin multiples of 4 or 8)
- [ ] Clear typographic hierarchy (display + body pairing)
- [ ] Color contrast ≥ 4.5:1 for body text (WCAG AA)
- [ ] Touch/click targets ≥ 44×44px
- [ ] Visible focus states for keyboard users
- [ ] Loading: skeleton or spinner; empty states with CTA
- [ ] Errors: human-readable copy + recovery path
- [ ] Hover/active/disabled states on interactive elements
- [ ] Motion: 200–400ms, purposeful (not decorative noise)
- [ ] Responsive: mobile-first, test key breakpoints
```

### SaaS & dashboard defaults (section 7.3)

- KPI cards: one metric per card, label + value + context (trend/sparkline)
- Charts: gradient fills for depth; hover tooltips + cursor feedback
- Tables: scannable density, sticky headers/filters when needed
- Separate accent colors by meaning (e.g. success vs warning vs primary action)
- Glass surfaces: subtle white borders (`rgba(255,255,255,0.2)`), layered shadows, 16–20px radius

### Nielsen heuristics (quick gate)

1. System status visible (loading, success, errors)
2. Plain language, no jargon
3. Undo/back where destructive
4. Consistent patterns across app
5. Prevent errors (validation, confirmations)
6. Recognition over recall (labels, icons + text)
7. Shortcuts for power users where appropriate
8. Minimal, focused screens
9. Helpful error messages
10. Help/docs when complexity is high

### Accessibility minimum

- Semantic HTML (`button`, `nav`, `main`, headings in order)
- `aria-label` / `aria-describedby` when visuals alone are insufficient
- Do not rely on color alone for status (add icon or text)
- Respect `prefers-reduced-motion`

### Handoff quality

When delivering UI code, briefly note:

- **Why** key choices were made (hierarchy, color, spacing)
- **States** covered: default, hover, focus, disabled, loading, empty, error
- **What to test** with real users or analytics next

## Common mistakes (from guide)

| Avoid | Do instead |
|-------|------------|
| Aesthetics without usability | Usability first, then visual polish |
| First idea only | Explore 2–3 directions when scope allows |
| Trendy patterns without purpose | Use patterns that match user mental models |
| Skipping accessibility | Build inclusive from the start |

## Summary (from guide)

> **Understands the user, identifies the real problem, designs a thoughtful solution, tests it with real people, and continuously improves it based on evidence.**
