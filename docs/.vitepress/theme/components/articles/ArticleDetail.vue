<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import Breadcrumbs from '../global/Breadcrumbs.vue'

const { frontmatter } = useData()

const formattedDate = computed(() => {
  if (!frontmatter.value.date) return ''
  return new Date(frontmatter.value.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
})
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
    <div class="tl-md-container tl-article-detail-wrap">
      <article class="tl-article-main">
        <!-- Article meta bar: author · date · tags -->
        <div
          v-if="frontmatter.author || frontmatter.date || frontmatter.tags"
          class="tl-article-meta"
        >
          <span v-if="frontmatter.author" class="tl-art-meta-author">
            {{ frontmatter.author }}
          </span>
          <span
            v-if="frontmatter.author && (frontmatter.date || frontmatter.tags?.length)"
            class="tl-art-meta-dot"
          >·</span>
          <span v-if="formattedDate" class="tl-art-meta-date">
            {{ formattedDate }}
          </span>
          <template v-if="frontmatter.tags && frontmatter.tags.length">
            <span class="tl-art-meta-dot">·</span>
            <span
              v-for="tag in frontmatter.tags.slice(0, 3)"
              :key="tag"
              class="tl-badge tl-badge-blue tl-badge-sm"
            >{{ tag }}</span>
          </template>
        </div>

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
  width: 100%;
}

/* Meta bar */
.tl-article-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
  margin-bottom: 1.25rem;
  font-size: 0.8125rem;
  font-family: var(--tl-font-mono);
  color: var(--tl-text-muted);
}

.tl-art-meta-author {
  font-weight: 600;
  color: var(--tl-text-secondary);
}

.tl-art-meta-dot {
  color: var(--tl-border);
  user-select: none;
}

/* Cover image */
.tl-article-cover-wrap {
  margin-bottom: 1.5rem;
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

/* Article content */
.tl-article-content {
  margin-top: 1rem;
}
</style>
