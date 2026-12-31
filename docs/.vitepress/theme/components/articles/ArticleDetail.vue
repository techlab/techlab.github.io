<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import Breadcrumbs from '../global/Breadcrumbs.vue'
import { data as articles } from '../../data/articles.data'

const route = useRoute()
const { frontmatter } = useData()

const currentArticle = computed(() => {
  const currentPath = route.path.replace(/\.html$/, '').replace(/\/+$/, '')
  return articles.find(a => a.url.replace(/\.html$/, '').replace(/\/+$/, '') === currentPath)
})

const tags = computed<string[]>(() => {
  if (Array.isArray(frontmatter.value.tags) && frontmatter.value.tags.length > 0) {
    return frontmatter.value.tags
  }
  return currentArticle.value?.tags || []
})

const title = computed(() => frontmatter.value.title || currentArticle.value?.title || '')
const description = computed(() => frontmatter.value.description || currentArticle.value?.description || '')
const featured = computed(() => frontmatter.value.featured || currentArticle.value?.featured || false)

const author = computed(() => frontmatter.value.author || currentArticle.value?.author || '')

const formattedDate = computed(() => {
  if (frontmatter.value.date) {
    return new Date(frontmatter.value.date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }
  return currentArticle.value?.formattedDate || ''
})

const readTime = computed(() => frontmatter.value.readTime || currentArticle.value?.readTime || '')
</script>

<template>
  <div class="tl-article-detail">
    <!-- Sticky sub-nav matching ProductNav -->
    <nav class="tl-article-nav" aria-label="Article Navigation">
      <div class="tl-container tl-article-nav-inner">
        <Breadcrumbs class="tl-anav-breadcrumbs" />
        <a :href="withBase('/articles/')" class="tl-anav-back">
          ← All Articles
        </a>
      </div>
    </nav>

    <!-- Article body -->
    <div class="tl-container tl-article-detail-wrap">
      <article class="tl-article-main">
        <!-- Article header: tags, description, author · date · read time -->
        <header v-if="tags.length || description || author || formattedDate || readTime" class="tl-article-header">
          <!-- Tags at top -->
          <div v-if="tags.length" class="tl-article-tags">
            <span v-if="featured" class="tl-badge tl-badge-emerald">Featured</span>

            <span
              v-for="tag in tags"
              :key="tag"
              class="tl-badge tl-badge-blue"
            >{{ tag }}</span>
          </div>

           <!-- Article title -->
          <h1 v-if="title" class="tl-article-title" tabindex="-1">
            {{ title }}
          </h1>

          <!-- Article description -->
          <h2 v-if="description" class="tl-article-desc">
            {{ description }}
          </h2>

          <!-- Meta bar: author · date · read time -->
          <div
            v-if="author || formattedDate || readTime"
            class="tl-article-meta"
          >
            <span v-if="author" class="tl-art-meta-author">
              {{ author }}
            </span>
            <span
              v-if="author && (formattedDate || readTime)"
              class="tl-art-meta-dot"
            >·</span>
            <span v-if="formattedDate" class="tl-art-meta-date">
              {{ formattedDate }}
            </span>
            <span
              v-if="formattedDate && readTime"
              class="tl-art-meta-dot"
            >·</span>
            <span v-if="readTime" class="tl-art-meta-read">
              {{ readTime }}
            </span>
          </div>
        </header>

        <!-- Cover image -->
        <div v-if="frontmatter.cover" class="tl-article-cover-wrap">
          <img
            :src="withBase(frontmatter.cover)"
            :alt="frontmatter.title"
            class="tl-article-cover"
            loading="eager"
          />
        </div>

        <!-- vp-doc applies VitePress markdown typography / code styles -->
        <div class="vp-doc tl-article-content">
          <Content />
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.tl-article-detail {
  width: 100%;
}

/* ── Sticky sub-nav (aligned with ProductNav) ── */
.tl-article-nav {
  position: sticky;
  top: var(--tl-header-height);
  z-index: 40;
  background-color: var(--tl-surface-glass);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--tl-border);
  height: 48px;
}

.tl-article-nav-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

:deep(.tl-anav-breadcrumbs),
.tl-anav-breadcrumbs {
  margin: 0 !important;
  min-width: 0;
}

.tl-anav-back {
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--tl-text-secondary);
  padding: 0.35rem 0.75rem;
  border-radius: var(--tl-radius-sm);
  text-decoration: none !important;
  transition: all var(--tl-transition-fast);
  white-space: nowrap;
  flex-shrink: 0;
}

.tl-anav-back:hover {
  color: var(--tl-text-primary);
  background-color: var(--tl-surface-hover);
}

/* ── Article detail content ── */
.tl-article-detail-wrap {
  padding-top: 2.5rem;
  padding-bottom: 4rem;
}

.tl-article-main {
  margin: 0 auto;
  width: 100%;
}

/* Article header */
.tl-article-header {
  margin-bottom: 1.75rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--tl-border-subtle);
}

.tl-article-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.tl-article-desc {
  font-size: 1.25rem;
  line-height: 1.65;
  color: var(--tl-text-secondary);
  margin: 0 0 1.25rem;
}

.tl-article-title {
    font-size: 2.25rem !important;
    font-weight: 800 !important;
    line-height: 1.18 !important;
    letter-spacing: -0.03em !important;
    color: var(--tl-text-primary) !important;
    margin-top: 0 !important;
    margin-bottom: 0.85rem !important;
}

/* Meta bar */
.tl-article-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  font-family: var(--tl-font-mono);
  color: var(--tl-text-muted);
}

.tl-art-meta-author {
  font-weight: 600;
  color: var(--tl-text-primary);
}

.tl-art-meta-dot {
  color: var(--tl-border);
  user-select: none;
}

/* Cover image */
.tl-article-cover-wrap {
  margin-bottom: 2rem;
  border-radius: var(--tl-radius-lg);
  overflow: hidden;
  border: 1px solid var(--tl-border);
}

.tl-article-cover {
  width: 100%;
  max-height: 420px;
  object-fit: cover;
  display: block;
}

/* Remove extra horizontal padding added globally by .vp-doc in styles.css */
.tl-article-content {
  padding-left: 0 !important;
  padding-right: 0 !important;
}
</style>
