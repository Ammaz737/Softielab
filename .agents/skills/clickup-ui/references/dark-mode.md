# Dark Mode

## Token override

Apply on `document.documentElement` or a root wrapper:

```css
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

Sidebar/topbar can stay on `--sidebar-bg` in both themes.

## Toggle + persistence

```html
<button class="cu-btn cu-btn--ghost" id="theme-toggle" aria-label="Toggle theme">
  <i data-lucide="moon"></i>
</button>
```

```js
const root = document.documentElement;
const stored = localStorage.getItem('cu-theme');
if (stored) root.setAttribute('data-theme', stored);

document.getElementById('theme-toggle')?.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('cu-theme', next);
});
```

Prefer `prefers-color-scheme` for first visit when no stored value:

```js
if (!localStorage.getItem('cu-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches) {
  root.setAttribute('data-theme', 'dark');
}
```

## React / Next.js

Sync `data-theme` on `<html>` in a client component; avoid flash with inline script in layout before paint.
