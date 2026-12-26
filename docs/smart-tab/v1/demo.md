---
layout: product
title: Smart Tab Interactive Demo & Playground
description: Interactive live demo for Smart Tab featuring all 12 themes, 11 color presets, built-in and Animate.css transitions, vertical layout, deck mode, and tab state controls.
head:
  - - link
    - rel: stylesheet
      href: https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css
---

<div class="tl-md-container tl-md-container-mt vp-doc">

# Live Demo

Explore all **12 themes**, **11 color presets**, **built-in & Animate.css transitions**, **horizontal & vertical layouts**, **auto-progress**, and **tab state controls** directly in your browser.

:::details SmartTab Configuration & Controls
<div class="settings-panel grid grid-cols-1 md:grid-cols-2 gap-4 p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
  <div class="settings-section">
    <h4>Appearance</h4>
    <div class="form-group">
      <label for="st_theme_selector">Theme</label>
      <select id="st_theme_selector">
        <option value="basic" selected>Basic (Default)</option>
        <option value="elite">Elite</option>
        <option value="pills">Pills</option>
        <option value="brick">Brick</option>
        <option value="forge">Forge</option>
        <option value="blocks">Blocks</option>
        <option value="segmented">Segmented</option>
        <option value="soft">Soft</option>
        <option value="cards">Cards</option>
        <option value="minimal">Minimal</option>
        <option value="folders">Folders</option>
        <option value="deck">Deck</option>
      </select>
    </div>
    <div class="form-group">
      <label for="st_animation_selector">Transition</label>
      <select id="st_animation_selector">
        <optgroup label="Built-in Animations">
          <option value="none">None</option>
          <option value="fade">Fade</option>
          <option value="slideHorizontal" selected>Slide Horizontal</option>
          <option value="slideVertical">Slide Vertical</option>
          <option value="slideSwing">Slide Swing</option>
          <option value="paging">Paging</option>
        </optgroup>
        <optgroup label="CSS Animations (Animate.css)">
          <option value="cssSlideH">Slide Horizontal</option>
          <option value="cssSlideV">Slide Vertical</option>
          <option value="cssFade">Fade</option>
          <option value="cssFadeSlideH">Fade + Slide Horizontal</option>
          <option value="cssFadeSlideV">Fade + Slide Vertical</option>
          <option value="cssBounce">Bounce</option>
          <option value="cssFlipH">Flip Horizontal</option>
          <option value="cssLightspeed">Lightspeed</option>
          <option value="cssZoom">Zoom</option>
        </optgroup>
      </select>
    </div>
    <div class="form-group">
      <label for="st_color_selector">Color Preset</label>
      <select id="st_color_selector">
        <option value="default" selected>Default</option>
        <option value="ocean">Ocean</option>
        <option value="teal">Teal</option>
        <option value="forest">Forest</option>
        <option value="violet">Violet</option>
        <option value="crimson">Crimson</option>
        <option value="amber">Amber</option>
        <option value="indigo">Indigo</option>
        <option value="slate">Slate</option>
        <option value="purple">Purple</option>
        <option value="green">Green</option>
      </select>
    </div>
    <div class="form-group">
      <label for="st_layout_selector">Layout</label>
      <select id="st_layout_selector">
        <option value="horizontal" selected>Horizontal</option>
        <option value="vertical">Vertical</option>
      </select>
    </div>
    <div class="form-group">
      <label class="checkbox-label" for="st_justified_toggle">
        <input type="checkbox" id="st_justified_toggle" checked />
        Justified tabs
      </label>
    </div>
    <div class="form-group">
      <label class="checkbox-label" for="st_autoprogress_toggle">
        <input type="checkbox" id="st_autoprogress_toggle" />
        Auto-progress (3.5s interval)
      </label>
    </div>
  </div>

  <div class="settings-section">
    <h4>Interactive Controls</h4>
    <div class="form-group">
      <label>Current Status</label>
      <div id="st-status-display" class="font-medium text-blue-600 dark:text-blue-400 py-1">Tab 1 of 4</div>
    </div>
    <h4>Navigation Actions</h4>
    <div class="button-group mb-4">
      <button type="button" class="btn btn-secondary" id="st-first-btn">First</button>
      <button type="button" class="btn btn-secondary" id="st-prev-btn" disabled>Previous</button>
      <button type="button" class="btn btn-secondary" id="st-next-btn">Next</button>
      <button type="button" class="btn btn-secondary" id="st-last-btn">Last</button>
      <button type="button" class="btn btn-danger" id="st-reset-btn">Reset</button>
    </div>
    <h4>Tab State Controls</h4>
    <div class="button-group">
      <button type="button" class="btn btn-secondary" id="st-toggle-disable-btn">Disable Tab 2</button>
      <button type="button" class="btn btn-secondary" id="st-toggle-error-btn">Mark Tab 3 Error</button>
      <button type="button" class="btn btn-secondary" id="st-toggle-warning-btn">Mark Tab 4 Warning</button>
    </div>
  </div>
</div>
:::

</div>

<ClientOnly>

<div class="tl-md-container vp-doc">

## Horizontal & Interactive Playground

</div>

<div class="tl-md-container st-demo-wrap">

<div id="smarttab-demo"
     class="st"
     data-theme="basic"
     data-layout="horizontal"
     data-justified="true"
     data-color="default"
     data-color-scheme="auto"
     role="region"
     aria-label="Order Details Tabs">
  <nav class="st-nav" role="tablist" aria-label="Order details">
    <a class="st-nav-item" role="tab" aria-controls="st-demo-1">Customer Details</a>
    <a class="st-nav-item" role="tab" aria-controls="st-demo-2">Product Details</a>
    <a class="st-nav-item" role="tab" aria-controls="st-demo-3">Shipping Details</a>
    <a class="st-nav-item" role="tab" aria-controls="st-demo-4">Confirm Order</a>
  </nav>

  <div class="st-panels">
    <section class="st-panel" id="st-demo-1" role="tabpanel">
      <div class="st-title">Customer Details</div>
      <div class="st-desc">Review and manage customer contact and billing information.</div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div>
          <label class="block text-sm font-medium mb-1">Full Name</label>
          <input type="text" class="w-full px-3 py-2 border rounded-md dark:bg-gray-900 dark:border-gray-700" value="Jane Doe" />
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Email Address</label>
          <input type="email" class="w-full px-3 py-2 border rounded-md dark:bg-gray-900 dark:border-gray-700" value="jane@example.com" />
        </div>
      </div>
    </section>
    <section class="st-panel" id="st-demo-2" role="tabpanel">
      <div class="st-title">Product Details</div>
      <div class="st-desc">Inspect item specifications, SKUs, and quantities.</div>
      <p class="mt-3">SmartTab works with any HTML content inside panels, supports automatic height adjustment, and stays zero-dependency with full TypeScript types.</p>
    </section>
    <section class="st-panel" id="st-demo-3" role="tabpanel">
      <div class="st-title">Shipping Details</div>
      <div class="st-desc">Choose carrier speed and delivery instructions.</div>
      <p class="mt-3">Use keyboard arrows, Home, or End keys to navigate between tabs, or enable the swipe extension for touch gestures on mobile devices.</p>
    </section>
    <section class="st-panel" id="st-demo-4" role="tabpanel">
      <div class="st-title">Confirm Order</div>
      <div class="st-desc">Final summary before submitting your order.</div>
      <p class="mt-3">SmartTab is released under the <strong>MIT License</strong> — free for personal, open-source, and commercial applications.</p>
    </section>
  </div>
</div>

</div>

<div class="tl-md-container vp-doc">

## Vertical Layout — Pills Theme

Sidebar tab navigation layout that automatically stacks horizontally on smaller viewports.

</div>

<div class="tl-md-container st-demo-wrap">

<div id="smarttab-vertical"
     class="st"
     data-theme="pills"
     data-layout="vertical"
     data-color="ocean"
     data-color-scheme="auto"
     role="region"
     aria-label="Settings Tabs">
  <nav class="st-nav" role="tablist" aria-label="Settings sections">
    <a class="st-nav-item" role="tab" aria-controls="st-vert-1">General</a>
    <a class="st-nav-item" role="tab" aria-controls="st-vert-2">Appearance</a>
    <a class="st-nav-item" role="tab" aria-controls="st-vert-3">Notifications</a>
    <a class="st-nav-item" role="tab" aria-controls="st-vert-4">Security</a>
  </nav>

  <div class="st-panels">
    <section class="st-panel" id="st-vert-1" role="tabpanel">
      <div class="st-title">General Settings</div>
      <div class="st-desc">Configure workspace name, language, and regional preferences.</div>
      <p class="mt-3">Manage your core workspace settings and default locale options.</p>
    </section>
    <section class="st-panel" id="st-vert-2" role="tabpanel">
      <div class="st-title">Appearance</div>
      <div class="st-desc">Switch between light, dark, and automatic OS color schemes.</div>
      <p class="mt-3">Toggle the site's light/dark switch in the header to watch every SmartTab instance update reactively.</p>
    </section>
    <section class="st-panel" id="st-vert-3" role="tabpanel">
      <div class="st-title">Notifications</div>
      <div class="st-desc">Choose how and when you receive alerts.</div>
      <p class="mt-3">Fine-tune email digests, mentions, and browser notifications.</p>
    </section>
    <section class="st-panel" id="st-vert-4" role="tabpanel">
      <div class="st-title">Security</div>
      <div class="st-desc">Two-factor authentication and active session management.</div>
      <p class="mt-3">Review active sessions and configure passkeys or authenticator apps.</p>
    </section>
  </div>
</div>

</div>

<div class="tl-md-container vp-doc">

## Deck Theme — Paging Transition

Click either the tab headers or the fanned background cards directly to cycle through panels.

</div>

<div class="tl-md-container st-demo-wrap">

<div id="smarttab-deck"
     class="st"
     data-theme="deck"
     data-layout="horizontal"
     data-color="violet"
     data-color-scheme="auto"
     role="region"
     aria-label="Deck Showcase Tabs">
  <nav class="st-nav" role="tablist" aria-label="Deck showcase">
    <a class="st-nav-item" role="tab" aria-controls="st-deck-1">Design Tokens</a>
    <a class="st-nav-item" role="tab" aria-controls="st-deck-2">Zero Deps</a>
    <a class="st-nav-item" role="tab" aria-controls="st-deck-3">Extensions</a>
    <a class="st-nav-item" role="tab" aria-controls="st-deck-4">MIT License</a>
  </nav>

  <div class="st-panels">
    <section class="st-panel" id="st-deck-1" role="tabpanel">
      <div class="st-title">CSS Design Tokens</div>
      <div class="st-desc">Customize every surface, border, radius, and brand color via <code>--st-*</code> variables.</div>
      <p class="mt-3">All 12 themes share a consistent token system with built-in dark mode support.</p>
    </section>
    <section class="st-panel" id="st-deck-2" role="tabpanel">
      <div class="st-title">Zero Runtime Dependencies</div>
      <div class="st-desc">Built strictly in TypeScript with clean ES module and CommonJS outputs.</div>
      <p class="mt-3">Pair the framework-agnostic core with official React and Vue 3 adapters.</p>
    </section>
    <section class="st-panel" id="st-deck-3" role="tabpanel">
      <div class="st-title">Lifecycle Extensions</div>
      <div class="st-desc">Compose touch swipe navigation, URL hash sync, or custom analytics hooks.</div>
      <p class="mt-3">Extensions attach fluently via <code>tabs.extend(...)</code> and clean up automatically on <code>destroy()</code>.</p>
    </section>
    <section class="st-panel" id="st-deck-4" role="tabpanel">
      <div class="st-title">MIT Licensed</div>
      <div class="st-desc">Free forever for personal, open-source, and commercial projects.</div>
      <p class="mt-3">No license keys, no dual licensing — just install from npm and ship.</p>
    </section>
  </div>
</div>

</div>

</ClientOnly>

<script setup lang="ts">
import { useData } from 'vitepress'
import { onMounted, onUnmounted, watch } from 'vue'
import '@smart-tab/ui/full'

const { isDark } = useData()

const cssAnimations: Record<string, any> = {
  cssSlideH: { prefix: 'animate__animated animate__faster', forward: { show: 'animate__slideInLeft', hide: 'animate__slideOutRight' }, backward: { show: 'animate__slideInRight', hide: 'animate__slideOutLeft' } },
  cssSlideV: { prefix: 'animate__animated animate__faster', forward: { show: 'animate__slideInDown', hide: 'animate__slideOutDown' }, backward: { show: 'animate__slideInUp', hide: 'animate__slideOutUp' } },
  cssFade: { prefix: 'animate__animated animate__faster', forward: { show: 'animate__fadeIn', hide: 'animate__fadeOut' }, backward: { show: 'animate__fadeIn', hide: 'animate__fadeOut' } },
  cssFadeSlideH: { prefix: 'animate__animated animate__faster', forward: { show: 'animate__fadeInLeft', hide: 'animate__fadeOutRight' }, backward: { show: 'animate__fadeInRight', hide: 'animate__fadeOutLeft' } },
  cssFadeSlideV: { prefix: 'animate__animated animate__faster', forward: { show: 'animate__fadeInDown', hide: 'animate__fadeOutDown' }, backward: { show: 'animate__fadeInUp', hide: 'animate__fadeOutUp' } },
  cssBounce: { prefix: 'animate__animated animate__faster', forward: { show: 'animate__bounceIn', hide: 'animate__bounceOut' }, backward: { show: 'animate__bounceIn', hide: 'animate__bounceOut' } },
  cssFlipH: { prefix: 'animate__animated animate__faster', forward: { show: 'animate__flipInY', hide: 'animate__flipOutY' }, backward: { show: 'animate__flipInY', hide: 'animate__flipOutY' } },
  cssLightspeed: { prefix: 'animate__animated animate__faster', forward: { show: 'animate__lightSpeedInLeft', hide: 'animate__lightSpeedOutRight' }, backward: { show: 'animate__lightSpeedInRight', hide: 'animate__lightSpeedOutLeft' } },
  cssZoom: { prefix: 'animate__animated animate__faster', forward: { show: 'animate__zoomIn', hide: 'animate__zoomOut' }, backward: { show: 'animate__zoomIn', hide: 'animate__zoomOut' } },
}

let mainTab: any = null
let verticalTab: any = null
let deckTab: any = null

watch(isDark, (dark) => {
  const colorScheme = dark ? 'dark' : 'light'
  mainTab?.setOptions({ colorScheme })
  verticalTab?.setOptions({ colorScheme })
  deckTab?.setOptions({ colorScheme })
})

onMounted(async () => {
  if (typeof window === 'undefined') return
  const { SmartTab } = await import('@smart-tab/core')
  const scheme = isDark.value ? 'dark' : 'light'

  const mainEl = document.getElementById('smarttab-demo')
  if (mainEl) {
    mainTab = new SmartTab(mainEl, {
      initialTab: 0,
      theme: 'basic',
      layout: 'horizontal',
      justified: true,
      color: 'default',
      colorScheme: scheme,
      transition: { effect: 'slideHorizontal', speed: 400 },
    })

    const prevBtn = document.getElementById('st-prev-btn') as HTMLButtonElement | null
    const nextBtn = document.getElementById('st-next-btn') as HTMLButtonElement | null
    const firstBtn = document.getElementById('st-first-btn') as HTMLButtonElement | null
    const lastBtn = document.getElementById('st-last-btn') as HTMLButtonElement | null
    const resetBtn = document.getElementById('st-reset-btn') as HTMLButtonElement | null
    const statusEl = document.getElementById('st-status-display')

    const updateControls = (tabIndex: number, tabPosition: string) => {
      if (prevBtn) prevBtn.disabled = tabPosition === 'first'
      if (nextBtn) nextBtn.disabled = tabPosition === 'last'
      if (statusEl) statusEl.textContent = `Tab ${tabIndex + 1} of ${mainTab.tabLength}`
    }

    mainTab.on('showTab', (e: CustomEvent) => {
      updateControls(e.detail.tabIndex, e.detail.tabPosition)
    })

    if (firstBtn) firstBtn.onclick = () => mainTab.first()
    if (prevBtn) prevBtn.onclick = () => mainTab.prev()
    if (nextBtn) nextBtn.onclick = () => mainTab.next()
    if (lastBtn) lastBtn.onclick = () => mainTab.last()
    if (resetBtn) resetBtn.onclick = () => mainTab.reset()

    const disableBtn = document.getElementById('st-toggle-disable-btn')
    if (disableBtn) {
      disableBtn.onclick = () => {
        const t = mainTab.tab(1)
        if (t.isDisabled()) {
          t.enable()
          disableBtn.textContent = 'Disable Tab 2'
        } else {
          t.disable()
          disableBtn.textContent = 'Enable Tab 2'
        }
      }
    }

    const errorBtn = document.getElementById('st-toggle-error-btn')
    if (errorBtn) {
      errorBtn.onclick = () => {
        const t = mainTab.tab(2)
        if (t.hasState('error')) {
          t.removeState('error')
          errorBtn.textContent = 'Mark Tab 3 Error'
        } else {
          t.error()
          errorBtn.textContent = 'Clear Tab 3 Error'
        }
      }
    }

    const warningBtn = document.getElementById('st-toggle-warning-btn')
    if (warningBtn) {
      warningBtn.onclick = () => {
        const t = mainTab.tab(3)
        if (t.hasState('warning')) {
          t.removeState('warning')
          warningBtn.textContent = 'Mark Tab 4 Warning'
        } else {
          t.warning()
          warningBtn.textContent = 'Clear Tab 4 Warning'
        }
      }
    }

    const themeSelect = document.getElementById('st_theme_selector') as HTMLSelectElement | null
    if (themeSelect) {
      themeSelect.onchange = () => mainTab.setOptions({ theme: themeSelect.value })
    }

    const animSelect = document.getElementById('st_animation_selector') as HTMLSelectElement | null
    if (animSelect) {
      animSelect.onchange = () => {
        const val = animSelect.value
        if (val in cssAnimations) {
          mainTab.setOptions({
            transition: { effect: 'css', speed: 400, css: cssAnimations[val] },
          })
        } else {
          mainTab.setOptions({ transition: { effect: val, speed: 400 } })
        }
      }
    }

    const colorSelect = document.getElementById('st_color_selector') as HTMLSelectElement | null
    if (colorSelect) {
      colorSelect.onchange = () => mainTab.setOptions({ color: colorSelect.value })
    }

    const layoutSelect = document.getElementById('st_layout_selector') as HTMLSelectElement | null
    if (layoutSelect) {
      layoutSelect.onchange = () => mainTab.setOptions({ layout: layoutSelect.value })
    }

    const justifiedToggle = document.getElementById('st_justified_toggle') as HTMLInputElement | null
    if (justifiedToggle) {
      justifiedToggle.onchange = () => mainTab.setOptions({ justified: justifiedToggle.checked })
    }

    const autoProgressToggle = document.getElementById('st_autoprogress_toggle') as HTMLInputElement | null
    if (autoProgressToggle) {
      autoProgressToggle.onchange = () => {
        mainTab.setOptions({
          autoProgress: {
            enabled: autoProgressToggle.checked,
            interval: 3500,
            stopOnFocus: true,
            loop: true,
          },
        })
      }
    }
  }

  const vertEl = document.getElementById('smarttab-vertical')
  if (vertEl) {
    verticalTab = new SmartTab(vertEl, {
      theme: 'pills',
      layout: 'vertical',
      color: 'ocean',
      colorScheme: scheme,
      transition: { effect: 'fade', speed: 300 },
    })
  }

  const deckEl = document.getElementById('smarttab-deck')
  if (deckEl) {
    deckTab = new SmartTab(deckEl, {
      theme: 'deck',
      layout: 'horizontal',
      color: 'violet',
      colorScheme: scheme,
      transition: { effect: 'paging', speed: 450 },
    })
  }
})

onUnmounted(() => {
  mainTab?.destroy()
  verticalTab?.destroy()
  deckTab?.destroy()
})
</script>

<style>
.st-demo-wrap {
  margin: 1.5rem auto 2.5rem auto;
  padding-left: 16px;
  padding-right: 16px;
}

@media (min-width: 768px) {
  .st-demo-wrap {
    padding-left: 24px;
    padding-right: 24px;
  }
}

@media (min-width: 1024px) {
  .st-demo-wrap {
    padding-left: 32px;
    padding-right: 32px;
  }
}
</style>
