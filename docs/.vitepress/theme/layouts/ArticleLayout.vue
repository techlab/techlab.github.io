<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import SiteHeader from '../components/global/SiteHeader.vue'
import SiteFooter from '../components/global/SiteFooter.vue'
import ArticleListing from '../components/articles/ArticleListing.vue'
import ArticleDetail from '../components/articles/ArticleDetail.vue'

const { frontmatter } = useData()

// true  → article listing page  (ArticleListing component)
// false → article detail page   (ArticleDetail component)
const isListingPage = computed(() => frontmatter.value.articleList === true)
</script>

<template>
  <div class="tl-site-wrapper">
    <!-- TechLaboratory Global Navigation Header -->
    <SiteHeader />

    <div class="tl-content-body">
      <!-- Article listing page -->
      <ArticleListing v-if="isListingPage" />

      <!-- Article detail page -->
      <ArticleDetail v-else />
    </div>

    <!-- TechLaboratory Developer Footer -->
    <SiteFooter />
  </div>
</template>

<style scoped>
.tl-site-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: var(--tl-bg);
  color: var(--tl-text-primary);
}

.tl-content-body {
  flex: 1 0 auto;
  padding-top: var(--tl-header-height);
}
</style>
