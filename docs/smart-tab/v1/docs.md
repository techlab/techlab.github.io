---
layout: product
title: Documentation - Smart Tab
description: A modern, framework-agnostic tab component for JavaScript, TypeScript, React, and Vue 3
head:
  - - meta
    - name: description
      content: A modern, framework-agnostic tab component for JavaScript, TypeScript, React, and Vue 3
  - - meta
    - name: keywords
      content: tabs, tab, tabpanel, tablist, component, javascript, typescript, react, vue, smarttab, mit
---

<div class="tl-md-container tl-md-container-mt vp-doc">

# Installation

### Using Package Managers

Install the core engine and design tokens:

::: code-group
```bash [npm]
npm install @smart-tab/core @smart-tab/ui
```

```bash [pnpm]
pnpm add @smart-tab/core @smart-tab/ui
```

```bash [yarn]
yarn add @smart-tab/core @smart-tab/ui
```
:::

### Optional Framework Adapters & Extensions

::: code-group
```bash [npm]
# React adapter
npm install @smart-tab/react

# Vue 3 adapter
npm install @smart-tab/vue

# Touch swipe & browser history extensions
npm install @smart-tab/extension-swipe @smart-tab/extension-url-hash
```

```bash [pnpm]
pnpm add @smart-tab/react @smart-tab/vue @smart-tab/extension-swipe @smart-tab/extension-url-hash
```

```bash [yarn]
yarn add @smart-tab/react @smart-tab/vue @smart-tab/extension-swipe @smart-tab/extension-url-hash
```
:::

### Using CDN

Quickly include via jsDelivr or UNPKG in standard HTML:

::: code-group

```html [jsDelivr]
<!-- Full CSS bundle (core + all 12 themes) -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@smart-tab/ui@1.0.0/dist/smarttab-full.min.css" />

<!-- Or load core + a single theme -->
<!-- <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@smart-tab/ui@1.0.0/dist/smarttab.min.css" /> -->
<!-- <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@smart-tab/ui@1.0.0/dist/themes/pills.min.css" /> -->

<!-- Core JavaScript (ES Module) -->
<script type="module">
  import { SmartTab } from 'https://cdn.jsdelivr.net/npm/@smart-tab/core@1.0.0/dist/index.mjs';
  const tabs = new SmartTab('#smarttab', { theme: 'basic' });
</script>
```

```html [UNPKG]
<!-- Full CSS bundle (core + all 12 themes) -->
<link rel="stylesheet" href="https://unpkg.com/@smart-tab/ui@1.0.0/dist/smarttab-full.min.css" />

<!-- Or load core + a single theme -->
<!-- <link rel="stylesheet" href="https://unpkg.com/@smart-tab/ui@1.0.0/dist/smarttab.min.css" /> -->
<!-- <link rel="stylesheet" href="https://unpkg.com/@smart-tab/ui@1.0.0/dist/themes/pills.min.css" /> -->

<!-- Core JavaScript (ES Module) -->
<script type="module">
  import { SmartTab } from 'https://unpkg.com/@smart-tab/core@1.0.0/dist/index.mjs';
  const tabs = new SmartTab('#smarttab', { theme: 'basic' });
</script>
```
:::

## Quick Start — Vanilla JS

```html
<!-- 1. Load styles -->
<link rel="stylesheet" href="node_modules/@smart-tab/ui/dist/smarttab-full.css" />

<!-- 2. Tab markup -->
<div id="smarttab" class="st">
  <nav class="st-nav" role="tablist" aria-label="Product details">
    <a class="st-nav-item" href="#tab-1" role="tab" aria-controls="tab-1">Customer</a>
    <a class="st-nav-item" href="#tab-2" role="tab" aria-controls="tab-2">Product</a>
    <a class="st-nav-item" href="#tab-3" role="tab" aria-controls="tab-3">Shipping</a>
  </nav>

  <div class="st-panels">
    <section class="st-panel" id="tab-1" role="tabpanel">
      <div class="st-title">Customer Details</div>
      <div class="st-desc">Review customer contact and billing information.</div>
    </section>
    <section class="st-panel" id="tab-2" role="tabpanel">
      <div class="st-title">Product Details</div>
      <div class="st-desc">Inspect item specifications and quantities.</div>
    </section>
    <section class="st-panel" id="tab-3" role="tabpanel">
      <div class="st-title">Shipping Details</div>
      <div class="st-desc">Choose carrier speed and delivery instructions.</div>
    </section>
  </div>
</div>

<!-- 3. Initialize with JavaScript -->
<script type="module">
  import '@smart-tab/ui/full';
  import { SmartTab } from '@smart-tab/core';

  const tabs = new SmartTab('#smarttab', {
    theme: 'basic',
    transition: { effect: 'slideHorizontal', speed: 400 },
  });
</script>
```

## HTML Structure

SmartTab uses semantic markup and `st-*` class conventions. Tab anchors are paired with their panels via `aria-controls`, `href="#panel-id"`, or fallback positional index:

```html
<div id="smarttab"
  class="st"
  data-theme="pills"
  data-layout="horizontal"
  data-justified="true"
  data-color="default"
  data-color-scheme="auto">

  <!-- Optional Top Toolbar -->
  <div class="st-toolbar st-toolbar-top">
    <div class="st-toolbar-group">
      <button type="button" class="st-btn st-btn-first">First</button>
      <button type="button" class="st-btn st-btn-prev">← Prev</button>
    </div>
    <div class="st-toolbar-group">
      <button type="button" class="st-btn st-btn-reset">Reset</button>
      <button type="button" class="st-btn st-btn-next">Next →</button>
      <button type="button" class="st-btn st-btn-last">Last</button>
    </div>
  </div>

  <!-- Navigation -->
  <nav class="st-nav" role="tablist" aria-label="Account sections">
    <a class="st-nav-item" href="#panel-1" role="tab" aria-controls="panel-1">Overview</a>
    <a class="st-nav-item" href="#panel-2" role="tab" aria-controls="panel-2">Settings</a>
    <a class="st-nav-item" href="#panel-3" role="tab" aria-controls="panel-3">Security</a>
  </nav>

  <!-- Content Panels -->
  <div class="st-panels">
    <section class="st-panel" id="panel-1" role="tabpanel">
      <div class="st-title">Overview</div>
      <div class="st-desc">General summary and activity.</div>
    </section>
    <section class="st-panel" id="panel-2" role="tabpanel">
      <div class="st-title">Settings</div>
      <div class="st-desc">Manage workspace preferences.</div>
    </section>
    <section class="st-panel" id="panel-3" role="tabpanel">
      <div class="st-title">Security</div>
      <div class="st-desc">Two-factor authentication and sessions.</div>
    </section>
  </div>

  <!-- Optional Bottom Toolbar -->
  <div class="st-toolbar st-toolbar-bottom">
    <div class="st-toolbar-group">
      <button type="button" class="st-btn st-btn-prev">← Prev</button>
    </div>
    <div class="st-toolbar-group">
      <button type="button" class="st-btn st-btn-next">Next →</button>
    </div>
  </div>
</div>
```

### `data-*` Attribute Configuration

Options can be configured directly via `data-*` attributes on the root container element. Priority (highest wins): **data attributes > caller options > defaults**:

| Attribute | Values | Description |
|-----------|--------|-------------|
| `data-theme` | `basic` \| `elite` \| `pills` \| `brick` \| `forge` \| `blocks` \| `segmented` \| `soft` \| `cards` \| `minimal` \| `folders` \| `deck` | Visual theme |
| `data-layout` | `horizontal` \| `vertical` | Navigation orientation layout |
| `data-justified` | `true` \| `false` | Stretch nav items evenly across the full width |
| `data-color` | `default` \| `ocean` \| `forest` \| `violet` \| `crimson` \| `amber` \| `indigo` \| `slate` \| `teal` \| `purple` \| `green` | Color preset name |
| `data-color-scheme` | `auto` \| `dark` \| `light` \| `none` | Color scheme mode override |
| `data-transition` | `default` \| `none` \| `fade` \| `slideHorizontal` \| `slideVertical` \| `slideSwing` \| `paging` \| `css` | Transition effect |
| `data-initial-tab` (or `data-selected`) | `number` | Starting zero-based active tab index |

## Configuration Options

All options are optional. Here are the default values from `defaultOptions`:

```typescript
const tabs = new SmartTab('#smarttab', {
  initialTab: 0,           // Starting tab index (0-based)
  theme: 'basic',          // 'basic'|'elite'|'pills'|'brick'|'forge'|'blocks'|'segmented'|'soft'|'cards'|'minimal'|'folders'|'deck'
  colorScheme: 'auto',     // 'auto' | 'dark' | 'light' | 'none'
  layout: 'horizontal',    // 'horizontal' | 'vertical'
  justified: true,         // Justify nav items across full width
  color: 'default',        // 'default' | 'ocean' | 'forest' | 'violet' | any custom string

  behavior: {
    autoHeight: true,               // Automatically adjust content container height
    useUrlHash: false,              // Select initial tab from URL hash
    supportBrowserHistory: false,   // Update URL hash and handle back/forward navigation
  },

  transition: {
    effect: 'default',  // 'default'|'none'|'fade'|'slideHorizontal'|'slideVertical'|'slideSwing'|'paging'|'css'
    speed: 400,         // Duration in ms
    easing: '',         // CSS easing string
    css: {              // Used when effect: 'css'
      prefix: '',
      forward:  { show: '', hide: '' },
      backward: { show: '', hide: '' },
    },
  },

  autoProgress: {
    enabled: false,     // Enable automatic tab rotation
    interval: 3500,     // Delay in ms between tab switches
    stopOnFocus: true,  // Pause on hover/focus and resume on leave/blur
    loop: true,         // Wrap around to the first tab after the last
  },

  keyboardNavigation: {
    enabled: true,
    keys: {
      left:  ['ArrowLeft', 'Left', '37'],
      right: ['ArrowRight', 'Right', '39'],
      home:  ['Home', '36'],
      end:   ['End', '35'],
    },
  },

  tabStates: {
    disabled: [],  // Pre-disable tab indices
    hidden:   [],  // Pre-hide tab indices
    error:    [],  // Pre-mark tab indices as error
    warning:  [],  // Pre-mark tab indices as warning
  },

  swipeNavigation: {
    enabled: false,   // Enable touch-swipe navigation on the container
    threshold: 50,    // Minimum horizontal swipe distance in px
  },

  scrollToView: true,   // Scroll active tab anchor into view when overflowing
  contentLoader: null,  // Async content loader callback
});
```

### Dynamic Content Loading

Load panel content asynchronously on demand:

```typescript
new SmartTab('#smarttab', {
  contentLoader(tabIndex, tabDirection, tabPosition, tabElement, callback) {
    fetch(`/api/tabs/${tabIndex}`)
      .then(response => response.text())
      .then(html => callback(html))
      .catch(() => callback('<p>Failed to load content.</p>'));
  },
});
```

> **Note:** When you pass a `Node` to `callback(node)`, SmartTab inserts it cleanly via `appendChild` without HTML parsing. When passing a string, make sure the HTML is trusted or sanitized.

## Methods & Properties

### Public Methods

| Method | Returns | Description |
|--------|---------|-------------|
| `next()` | `void` | Navigate to the next showable tab |
| `prev()` | `void` | Navigate to the previous showable tab |
| `first()` | `void` | Jump directly to the first showable tab |
| `last()` | `void` | Jump directly to the last showable tab |
| `goTo(index, { force? })` | `void` | Navigate to specific tab index; `force: true` bypasses disabled/hidden checks |
| `reset()` | `void` | Reset tabs to `initialTab` and reset tab states |
| `setOptions(opts)` | `void` | Merge and apply new configuration options at runtime |
| `getOptions()` | `TabOptions` | Return the current resolved options object |
| `updateHeight()` | `void` | Recalculate container height manually |
| `startAutoProgress()` | `void` | Start the auto-progress timer (when `autoProgress.enabled` is `true`) |
| `stopAutoProgress()` | `void` | Stop the auto-progress timer |
| `extend(...exts)` | `this` | Register one or more extensions (fluent chaining) |
| `tab(index)` | `TabItem` | Fluent wrapper for single tab state management |
| `tabs(indices?)` | `TabItemCollection` | Fluent wrapper for multiple or all tabs |
| `destroy()` | `void` | Tear down listeners, timers, extensions, and DOM mutations |
| `on(event, cb)` | `this` | Add typed event listener |
| `off(event, cb)` | `this` | Remove typed event listener |
| `once(event, cb)` | `this` | Add one-time typed event listener |

### Read-only Properties

| Property | Type | Description |
|----------|------|-------------|
| `activeIndex` | `number` | Zero-based index of the currently active tab |
| `activeTab` | `TabItem` | Fluent wrapper for the active tab |
| `tabLength` | `number` | Total count of tabs |
| `tabItems` | `TabEntry[]` | Array of `{ tab, page }` DOM element pairs |
| `canGoNext` | `boolean` | True if a showable forward tab exists |
| `canGoPrev` | `boolean` | True if a showable backward tab exists |
| `width` | `number` | Width of the root element in pixels |
| `height` | `number` | Height of the root element in pixels |
| `info` | `TabInfo` | Snapshot: `{ tabInfo, contentDirection, layout, colorScheme, width, height }` |
| `loader` | `TabLoader` | Loader controller with `show()` and `hide()` |
| `options` | `Readonly<TabOptions>` | Resolved options object |
| `id` | `string` | Unique instance ID (`data-st-id`) |
| `main` | `HTMLElement` | Root tab container element |
| `container` | `HTMLElement` | Content container element (`.st-panels`) |

## Tab Fluent API

Manage tab states cleanly using expressive chaining:

```typescript
// Single tab operations
tabs.tab(1).disable();
tabs.tab(2).error();
tabs.tab(3).warning();
tabs.tab(4).hide();

// State queries
tabs.tab(0).isActive();         // → boolean
tabs.tab(1).isDisabled();       // → boolean
tabs.tab(4).isHidden();         // → boolean
tabs.tab(2).hasState('error');  // → boolean

// Chaining operations
tabs.tab(2).removeState('error').enable();

// Bulk operations on all tabs
tabs.tabs().disable();
tabs.tabs().reset();

// Bulk operations on specific indices
tabs.tabs([1, 2, 3]).error();
tabs.tabs([0, 1]).enable();

// Access DOM elements directly
const { element, page } = tabs.tab(0);
// element -> nav item element (.st-nav-item)
// page    -> panel element (.st-panel)
```

### Tab States Reference

| State | CSS Class | Effect |
|-------|-----------|--------|
| `default` | `default` | Default initial state |
| `active` | `active` | Currently active tab (managed automatically) |
| `disabled` | `disabled` | Prevents interaction and navigation to this tab |
| `hidden` | `hidden` | Hides the tab nav item and skips it in navigation |
| `error` | `error` | Highlights the tab with error styling (`--st-danger`) |
| `warning` | `warning` | Highlights the tab with warning styling (`--st-warning`) |

## Events

Subscribe with the fluent typed API or native DOM events:

```typescript
tabs.on('showTab', (e) => {
  const { tabIndex, tabElement, tabDirection, tabPosition } = e.detail;
  console.log(`Switched to tab ${tabIndex} (${tabPosition}) heading ${tabDirection}`);
});

tabs.once('loaded', () => console.log('SmartTab is ready!'));
```

### Event Reference

| Event | Cancelable | `event.detail` |
|-------|------------|----------------|
| `initialized` | No | `{ tab }` |
| `loaded` | No | `{ tab }` |
| `showTab` | No | `{ tabIndex, tabElement, tabDirection, tabPosition }` |
| `leaveTab` | **Yes** | `{ tabIndex, nextTabIndex, tabElement, tabDirection, tabPosition }` |
| `tabChanged` | No | `{ currentTab, previousTab }` |

### Guarding Tab Changes Example

Use `leaveTab` with `e.preventDefault()` to block switching when unsaved changes or validation errors exist:

```javascript
tabs.on('leaveTab', (e) => {
  const { tabIndex } = e.detail;

  if (hasUnsavedChanges(tabIndex)) {
    const confirmLeave = window.confirm('You have unsaved changes. Leave this tab?');
    if (!confirmLeave) {
      e.preventDefault(); // Cancel tab switch
      tabs.tab(tabIndex).warning();
    } else {
      tabs.tab(tabIndex).removeState('warning');
    }
  }
});
```

## Auto Progress

Automatically rotate through tabs on a configurable interval, pausing on hover or focus:

```typescript
const tabs = new SmartTab('#smarttab', {
  autoProgress: {
    enabled: true,
    interval: 3500,     // Switch every 3.5 seconds
    stopOnFocus: true,  // Pause on mouseenter / focusin
    loop: true,         // Wrap from last tab back to first
  },
});

// Control programmatically at any time
tabs.stopAutoProgress();
tabs.startAutoProgress();
```

## Extension System

Extensions hook cleanly into the SmartTab lifecycle:

```typescript
import type { TabExtension } from '@smart-tab/core';

const analyticsExtension: TabExtension = {
  name: 'analytics',

  onInstall(smartTab) {
    console.log('Installed analytics extension');
  },

  onInit(smartTab) {
    // Runs on construction, setOptions(), and reset()
  },

  onLoad(smartTab) {
    console.log('SmartTab loaded initial tab');
  },

  async onBeforeShow(smartTab, { tabIdx, activeIndex, direction }) {
    if (!canAccessTab(tabIdx)) {
      return false; // Cancels navigation
    }
  },

  onAfterShow(smartTab, { tabIdx, direction }) {
    trackTabView(tabIdx);
  },

  onDestroy(smartTab) {
    // Cleanup resources
  },
};

const tabs = new SmartTab('#smarttab', options)
  .extend(analyticsExtension);
```

### Official Extensions

#### `@smart-tab/extension-swipe` — Touch Swipe Navigation

Adds horizontal swipe gesture support on touch screens while preserving vertical page scrolling:

```typescript
import { SmartTab } from '@smart-tab/core';
import { createSwipeExtension } from '@smart-tab/extension-swipe';

const tabs = new SmartTab('#smarttab', options)
  .extend(createSwipeExtension({ threshold: 50 }));
```

#### `@smart-tab/extension-url-hash` — URL Hash & Browser History

Synchronizes the active tab with `window.location.hash` and supports browser back/forward buttons:

```typescript
import { SmartTab } from '@smart-tab/core';
import { createUrlHashExtension } from '@smart-tab/extension-url-hash';

const tabs = new SmartTab('#smarttab', options)
  .extend(createUrlHashExtension({ supportHistory: true }));
```

## Loader

Control the built-in loading overlay during asynchronous operations:

```typescript
tabs.loader.show(); // Adds .st-loading overlay on root element
tabs.loader.hide(); // Removes .st-loading overlay

tabs.on('leaveTab', async (e) => {
  e.preventDefault();
  tabs.loader.show();
  try {
    await saveDraft(e.detail.tabIndex);
    tabs.goTo(e.detail.nextTabIndex, { force: true });
  } finally {
    tabs.loader.hide();
  }
});
```

## Custom Transitions & Animations

Register custom transition handlers using `registerTransition`:

```typescript
import { SmartTab, registerTransition } from '@smart-tab/core';

registerTransition('customZoom', (next, current, direction, smartTab, done) => {
  // Your custom animation logic...
  done(); // Call done() when the animation finishes
});

const tabs = new SmartTab('#smarttab', {
  transition: { effect: 'customZoom', speed: 500 },
});
```

### Built-in Transitions

| Effect | Description |
|--------|-------------|
| `default` / `none` | Instant show/hide |
| `fade` | Smooth opacity cross-fade |
| `slideHorizontal` | Horizontal sliding transition |
| `slideVertical` | Vertical sliding transition |
| `slideSwing` | Collapse/expand vertical swing animation |
| `paging` | Card-depth paging animation (pairs with the `deck` theme for fanned cards) |
| `css` | Custom CSS / Animate.css keyframe classes |

### CSS Animations (Animate.css)

```javascript
new SmartTab('#smarttab', {
  transition: {
    effect: 'css',
    speed: 400,
    css: {
      prefix: 'animate__animated animate__faster',
      forward:  { show: 'animate__fadeInLeft',  hide: 'animate__fadeOutRight' },
      backward: { show: 'animate__fadeInRight', hide: 'animate__fadeOutLeft' },
    },
  },
});
```

## Themes & Color Schemes

### Themes

SmartTab ships with **12 modular themes**. Import the full bundle (`@smart-tab/ui/full`) or import core (`@smart-tab/ui`) plus only the themes you need:

| Theme | CSS Import | Description |
|-------|------------|-------------|
| `basic` | `@smart-tab/ui/themes/basic.css` | Clean default underline tabs |
| `elite` | `@smart-tab/ui/themes/elite.css` | Refined elevated indicator styling |
| `pills` | `@smart-tab/ui/themes/pills.css` | Rounded capsule / pill tabs |
| `brick` | `@smart-tab/ui/themes/brick.css` | Solid block-style active tab |
| `forge` | `@smart-tab/ui/themes/forge.css` | Bold industrial bordered tabs |
| `blocks` | `@smart-tab/ui/themes/blocks.css` | Tile / block button navigation |
| `segmented` | `@smart-tab/ui/themes/segmented.css` | iOS-style segmented control |
| `soft` | `@smart-tab/ui/themes/soft.css` | Subtle tinted soft backgrounds |
| `cards` | `@smart-tab/ui/themes/cards.css` | Card-like tab headers and panels |
| `minimal` | `@smart-tab/ui/themes/minimal.css` | Ultra-clean minimal aesthetic |
| `folders` | `@smart-tab/ui/themes/folders.css` | Classic overlapping folder tabs |
| `deck` | `@smart-tab/ui/themes/deck.css` | Fanned card deck panels with interactive click-to-focus |

Switch themes dynamically at runtime:

```javascript
tabs.setOptions({ theme: 'folders' });
```

### Color Presets & Dark Mode

SmartTab supports `colorScheme: 'auto' | 'dark' | 'light' | 'none'` and includes **11 built-in color presets**:

`default` · `ocean` · `forest` · `violet` · `crimson` · `amber` · `indigo` · `slate` · `teal` · `purple` · `green`

```javascript
// Change color preset and force dark mode
tabs.setOptions({
  color: 'ocean',
  colorScheme: 'dark',
});
```

Define custom color presets using CSS variables:

```css
.st[data-color="brand"] {
  --st-primary: #3b82f6;
  --st-on-primary: #ffffff;
}
```

Key design tokens include `--st-bg`, `--st-surface`, `--st-surface-2`, `--st-border`, `--st-border-strong`, `--st-text`, `--st-text-muted`, `--st-primary`, `--st-on-primary`, `--st-success`, `--st-warning`, `--st-danger`, `--st-info`, `--st-radius`, `--st-panel-padding`, and `--st-nav-padding`.

## Layouts

SmartTab supports **horizontal** (default) and **vertical** orientations, plus the `justified` toggle to stretch nav items evenly:

```javascript
tabs.setOptions({
  layout: 'vertical',
  justified: false,
});
```

## React Adapter

```bash
npm install @smart-tab/react @smart-tab/core @smart-tab/ui
```

```tsx
import { useRef } from 'react';
import { useSmartTab } from '@smart-tab/react';
import '@smart-tab/ui/full';

export function ProductTabs() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { next, prev, tabInfo } = useSmartTab(containerRef, {
    theme: 'pills',
    transition: { effect: 'fade', speed: 300 },
  });

  return (
    <div ref={containerRef} id="smarttab" className="st">
      <nav className="st-nav" role="tablist">
        <a className="st-nav-item" href="#tab-1" role="tab" aria-controls="tab-1">Overview</a>
        <a className="st-nav-item" href="#tab-2" role="tab" aria-controls="tab-2">Specs</a>
      </nav>

      <div className="st-panels">
        <section className="st-panel" id="tab-1" role="tabpanel">
          <h3>Product Overview</h3>
        </section>
        <section className="st-panel" id="tab-2" role="tabpanel">
          <h3>Specifications</h3>
        </section>
      </div>

      <div className="st-toolbar st-toolbar-bottom">
        <span>Tab {tabInfo.currentTab + 1} of {tabInfo.totalTabs}</span>
        <button className="st-btn" onClick={prev}>Prev</button>
        <button className="st-btn" onClick={next}>Next</button>
      </div>
    </div>
  );
}
```

### React Context API (`SmartTabProvider`)

```tsx
import { SmartTabProvider, useTabContext } from '@smart-tab/react';

function App() {
  return (
    <SmartTabProvider options={{ theme: 'segmented' }}>
      <TabsLayout />
    </SmartTabProvider>
  );
}

function TabsLayout() {
  const { containerRef, next, prev, tabInfo } = useTabContext();
  return (
    <div>
      <div ref={containerRef} id="smarttab" className="st">
        {/* Nav and Panels */}
      </div>
      <div>
        <span>Tab {tabInfo.currentTab + 1} of {tabInfo.totalTabs}</span>
        <button onClick={prev}>Previous</button>
        <button onClick={next}>Next</button>
      </div>
    </div>
  );
}
```

## Vue 3 Adapter

```bash
npm install @smart-tab/vue @smart-tab/core @smart-tab/ui
```

```vue
<template>
  <div ref="tabRef" id="smarttab" class="st">
    <nav class="st-nav" role="tablist">
      <a class="st-nav-item" href="#tab-1" role="tab" aria-controls="tab-1">Account</a>
      <a class="st-nav-item" href="#tab-2" role="tab" aria-controls="tab-2">Billing</a>
    </nav>

    <div class="st-panels">
      <section class="st-panel" id="tab-1" role="tabpanel">
        <h3>Account Settings</h3>
      </section>
      <section class="st-panel" id="tab-2" role="tabpanel">
        <h3>Billing History</h3>
      </section>
    </div>

    <div class="st-toolbar st-toolbar-bottom">
      <span>Tab {{ tabInfo.currentTab + 1 }} of {{ tabInfo.totalTabs }}</span>
      <button class="st-btn" @click="prev">Previous</button>
      <button class="st-btn" @click="next">Next</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useSmartTab } from '@smart-tab/vue';
import '@smart-tab/ui/full';

const tabRef = ref<HTMLElement | null>(null);

const { next, prev, tabInfo } = useSmartTab(tabRef, {
  theme: 'basic',
  transition: { effect: 'slideHorizontal', speed: 400 },
});
</script>
```

## Security Notes

- **CSS Class Injection Protection**: Dynamic CSS animation class names are validated with `isSafeCssClass()` before being added to elements.
- **Safe Content Helper**: `setContent(element, content)` (exported by `@smart-tab/core`) assigns strings via `textContent` and inserts `Node` instances safely via `appendChild`.
- **Prototype Pollution Defense**: Internal option merge helpers (`deepMerge` and `mergeOptions`) explicitly ignore `__proto__`, `constructor`, and `prototype` keys.
- **CSP Friendly**: Zero `eval()` or dynamic inline script evaluation.

</div>
