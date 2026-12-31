<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import { resolveRoute } from '../../utils/route'

const props = withDefaults(defineProps<{
  maxLength?: number
}>(), {
  maxLength: 50
})

const route = useRoute()
const { frontmatter, page } = useData()

// Get page data reactively bound to route.path
const routeData = computed(() => resolveRoute(route.path))
const pageData = computed(() => routeData.value?.pageData || []);

interface BreadcrumbItem {
  name: string
  fullName?: string
  url: string
}

function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength - 1).trimEnd()}…`
}

const items = computed<BreadcrumbItem[]>(() => {
  const path = route.path.replace(/\/$/, '')
  if (!path) return []

  const segments = path.split('/').filter(Boolean)
  const list: BreadcrumbItem[] = [{ name: 'Home', url: '/' }]

  let accumulated = ''
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i]
    accumulated += `/${seg}`
    if (routeData.value?.pageType === 'article' && seg === 'posts') {
      continue
    }
    let label = seg.replace(/-/g, ' ')
    label = label.charAt(0).toUpperCase() + label.slice(1)
    let fullName: string | undefined

    if (routeData.value?.pageType == 'product' && seg == pageData.value?.id) {
      label = pageData.value?.name;
    } else if (routeData.value?.pageType == 'product' && seg == pageData.value?.currentVersion) {
      label = pageData.value?.currentVersion;
    } else if (
      routeData.value?.pageType === 'article' &&
      !routeData.value.pageData.isIndex &&
      i === segments.length - 1
    ) {
      const articleTitle = frontmatter.value?.title || page.value?.title
      if (articleTitle) {
        fullName = articleTitle
        label = truncateText(articleTitle, props.maxLength)
      }
    } else {
      if (seg === 'docs') label = 'Docs'
      if (seg === 'demos') label = 'Demos'
      if (seg === 'tools') label = 'Tools'
      if (seg === 'articles') label = 'Articles'
    }

    list.push({ name: label, fullName, url: `${accumulated}/` })
  }

  return list
})
</script>

<template>
  <nav v-if="items.length > 1" class="tl-breadcrumbs" aria-label="Breadcrumbs">
    <ol itemscope itemtype="https://schema.org/BreadcrumbList">
      <li
        v-for="(item, idx) in items"
        :key="item.url"
        itemprop="itemListElement"
        itemscope
        itemtype="https://schema.org/ListItem"
      >
        <a
          v-if="idx < items.length - 1"
          :href="withBase(item.url)"
          itemprop="item"
          class="tl-breadcrumb-link"
        >
          <span itemprop="name">{{ item.name }}</span>
        </a>
        <span
          v-else
          class="tl-breadcrumb-current"
          itemprop="name"
          aria-current="page"
          :title="item.fullName && item.fullName !== item.name ? item.fullName : undefined"
        >
          {{ item.name }}
        </span>
        <meta itemprop="position" :content="String(idx + 1)" />
        <span v-if="idx < items.length - 1" class="tl-breadcrumb-separator" aria-hidden="true">/</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.tl-breadcrumbs {
  margin: 1rem 0 1.5rem 0;
  font-size: 0.8125rem;
  font-family: var(--tl-font-sans);
}

.tl-breadcrumbs ol {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  list-style: none;
  padding: 0;
  margin: 0;
  gap: 0.375rem;
}

.tl-breadcrumbs li {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  color: var(--tl-text-muted);
}

.tl-breadcrumb-link {
  color: var(--tl-text-secondary);
  text-decoration: none;
  transition: color var(--tl-transition-fast);
}

.tl-breadcrumb-link:hover {
  color: var(--tl-brand-glow);
}

.tl-breadcrumb-current {
  color: var(--tl-text-primary);
  font-weight: 600;
}

.tl-breadcrumb-separator {
  color: var(--tl-border);
  user-select: none;
}
</style>
