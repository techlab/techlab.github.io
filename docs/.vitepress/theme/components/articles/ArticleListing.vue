<script setup lang="ts">
import { useData } from 'vitepress'
import ArticleList from './ArticleList.vue'

const { frontmatter } = useData()
</script>

<template>
  <div class="tl-article-listing">
    <!-- Hero header styled consistently with ProductHero -->
    <header class="tl-articles-hero">
      <div class="tl-container">
        <div class="tl-ahero-inner">
          <h1 class="tl-ahero-title">
            {{ frontmatter.heroTitle || 'Engineering Articles' }}
          </h1>
          <p class="tl-ahero-desc">
            {{ frontmatter.heroDescription || 'Deep-dives, architecture notes, and practical guides from the TechLaboratory team.' }}
          </p>
        </div>
      </div>
    </header>

    <!-- Listing content area -->
    <div class="tl-container tl-articles-listing-wrap">
      <ArticleList />
    </div>
  </div>
</template>

<style scoped>
.tl-article-listing {
  width: 100%;
}

/* ── Listing hero (aligned with ProductHero) ── */
.tl-articles-hero {
  padding: 4.5rem 0 3.5rem;
  background: linear-gradient(180deg, var(--tl-surface-glass) 0%, transparent 100%);
  border-bottom: 1px solid var(--tl-border-subtle);
}

.tl-ahero-inner {
  margin: 0 auto;
  text-align: center;
}

.tl-ahero-title {
  font-size: 3rem;
  font-weight: 800;
  letter-spacing: -0.035em;
  color: var(--tl-text-primary);
  margin: 0 0 0.85rem;
  line-height: 1.1;
}

@media (max-width: 640px) {
  .tl-articles-hero {
    padding: 3rem 0 2.5rem;
  }

  .tl-ahero-title {
    font-size: 2.25rem;
  }
}

.tl-ahero-desc {
  font-size: 1.0625rem;
  color: var(--tl-text-secondary);
  margin: 0 auto;
  line-height: 1.6;
}

/* ── Listing content area ── */
.tl-articles-listing-wrap {
  padding-top: 2rem;
  padding-bottom: 4rem;
}
</style>
