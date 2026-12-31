import { defineConfig, type HeadConfig } from 'vitepress'
import { fileURLToPath, URL } from 'node:url'
import { products } from './theme/data/products'

// Get Google Analytics ID from environment variable
const GA_TAG_ID = process.env.VITE_GA_TAG_ID ?? 'XXX1'
const GA_CLIENT_ID = process.env.VITE_GA_CLIENT_ID ?? 'XXX2'

const SITE_HOSTNAME = 'https://techlaboratory.net'

// Build version indexing metadata from products.ts (single source of truth).
// For each product, versions[0] is the latest release; remaining entries are legacy versions.
const latestVersionOverviewPaths = new Set<string>()
const legacyVersionPrefixes: string[] = []
const frontmatterNoindexPaths = new Set<string>()

for (const product of products) {
    const [latestVersion, ...legacyVersions] = product.versions
    if (latestVersion) {
        // Product root index.md includes ./<latest>/index.md verbatim, so canonicalize
        // the versioned overview page back to the versionless product root.
        latestVersionOverviewPaths.add(`/${product.id}/${latestVersion}/`)
    }
    for (const legacyVersion of legacyVersions) {
        legacyVersionPrefixes.push(`/${product.id}/${legacyVersion}/`)
    }
}

function toRoutePath(relativePath: string): string {
    const normalized = relativePath.replace(/\\/g, '/').replace(/^\/+/, '')
    if (!normalized || normalized === 'index.md') return '/'
    if (normalized.endsWith('/index.md')) {
        return `/${normalized.slice(0, -'index.md'.length)}`
    }
    return `/${normalized.replace(/\.md$/, '')}`
}

function normalizeWithTrailingSlash(routePath: string): string {
    return routePath.endsWith('/') ? routePath : `${routePath}/`
}

function isLatestVersionOverview(routePath: string): boolean {
    return latestVersionOverviewPaths.has(normalizeWithTrailingSlash(routePath))
}

function isLegacyVersionPath(routePath: string): boolean {
    const normalized = normalizeWithTrailingSlash(routePath)
    return legacyVersionPrefixes.some(prefix => normalized.startsWith(prefix))
}

function resolveCanonicalUrl(routePath: string, customCanonical?: string): string {
    if (typeof customCanonical === 'string' && customCanonical.trim()) {
        const trimmed = customCanonical.trim()
        if (/^https?:\/\//i.test(trimmed)) return trimmed
        return `${SITE_HOSTNAME}${trimmed.startsWith('/') ? trimmed : `/${trimmed}`}`
    }
    if (isLatestVersionOverview(routePath)) {
        const productId = routePath.split('/').filter(Boolean)[0]
        return `${SITE_HOSTNAME}/${productId}/`
    }
    return `${SITE_HOSTNAME}${routePath}`
}

function hasHeadTag(
    head: HeadConfig[] | undefined,
    tagName: string,
    attrName: string,
    attrValue: string
): boolean {
    if (!Array.isArray(head)) return false
    return head.some(([tag, attrs]) => tag === tagName && attrs?.[attrName] === attrValue)
}

export default defineConfig({
    title: 'TechLaboratory',
    titleTemplate: ':title | TechLaboratory',
    description: 'Modern developer tools, open-source components, interactive playgrounds, and engineering guides for building better web applications.',
    base: '/',
    cleanUrls: true,
    appearance: true, // Enable dark mode toggle
    themeConfig: {
        search: {
            provider: 'local'
        },
        logo: '/images/logo.png',
        nav: [
            { text: 'Home', link: '/' },
            {
                text: 'Components',
                items: [
                    { text: 'Smart Wizard', link: '/smart-wizard/', rel: 'smart-wizard' },
                    { text: 'Smart Tab', link: '/smart-tab/', rel: 'smart-tab' },
                    { text: 'Copify JS', link: '/copify/', rel: 'copify' },
                    { text: 'React Smart Tab', link: '/react-smart-tab/', rel: 'react-smart-tab' }
                ]
            },
            {
                text: 'jQuery',
                items: [
                    { text: 'jQuery Smart Wizard', link: '/jquery-smartwizard/', rel: 'jquery-smartwizard' },
                    { text: 'jQuery Smart Cart', link: '/jquery-smartcart/', rel: 'jquery-smartcart' },
                    { text: 'jQuery Smart Tab', link: '/jquery-smarttab/', rel: 'jquery-smarttab' },
                    { text: 'create-jquery-plugin', link: '/create-jquery-plugin/', rel: 'create-jquery-plugin' }
                ]
            },
            // {
            //     text: 'Tools',
            //     link: '/tools/'
            // },
            // {
            //     text: 'Articles',
            //     link: '/articles/'
            // }
        ],
        // sidebar: {
        //     '/tools/': [
        //         {
        //             text: 'Developer Utilities',
        //             items: [
        //                 { text: 'All Tools Suite', link: '/tools/' },
        //                 { text: 'JSON Formatter & Validator', link: '/tools/json-formatter/' },
        //                 { text: 'Base64 Encoder / Decoder', link: '/tools/base64/' },
        //                 { text: 'URL Encoder / Decoder', link: '/tools/url-encoder/' },
        //                 { text: 'UUID Generator (v4)', link: '/tools/uuid-generator/' },
        //                 { text: 'Regex Tester & Matcher', link: '/tools/regex-tester/' }
        //             ]
        //         }
        //     ],
        //     '/articles/': [
        //         {
        //             text: 'Engineering Blog',
        //             items: [
        //                 { text: 'All Articles', link: '/articles/' },
        //                 { text: 'Designing Multi-Step Form UX', link: '/articles/posts/multi-step-form-ux' },
        //                 { text: 'Smart Wizard v1 Architecture', link: '/articles/posts/smart-wizard-v1-architecture' },
        //                 { text: 'Zero-Dependency Component Design', link: '/articles/posts/zero-dependency-component-design' },
        //                 { text: 'AI Trap #1', link: '/articles/posts/ai-trap-1' }
        //             ]
        //         }
        //     ]
        // },
        socialLinks: [
            { icon: 'github', link: 'https://github.com/techlab' },
            { icon: 'npm', link: 'https://www.npmjs.com/~dipuraj' }
        ]
    },
    head: [
        // Preconnect Fonts
        ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
        ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
        ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap' }],

        // Open Graph Meta
        ['meta', { property: 'og:site_name', content: 'TechLaboratory' }],
        ['meta', { property: 'og:type', content: 'website' }],
        ['meta', { property: 'og:image', content: 'https://techlaboratory.net/images/og-card.png' }],
        ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
        ['meta', { name: 'twitter:site', content: '@techlaboratory' }],
        ['meta', { name: 'theme-color', content: '#080c14' }],
        ['link', { rel: 'icon', href: '/favicon.ico' }],

        // Google Adsense
        [
            'script',
            {
                async: '',
                src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + GA_CLIENT_ID,
                crossorigin: 'anonymous'
            }
        ],
        // Google Tag manager
        [
            'script',
            { async: '', src: 'https://www.googletagmanager.com/gtag/js?id=' + GA_TAG_ID }
        ],
        // Google Analytics
        [
            'script',
            {},
            `window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${GA_TAG_ID}');`
        ]
    ],
    sitemap: {
        hostname: SITE_HOSTNAME,
        transformItems(items) {
            return items.filter(item => {
                const rawUrl = item.url.replace(/^\/+/, '')
                const routePath = `/${rawUrl}`
                const withoutSlash = routePath.replace(/\/+$/, '')

                // Exclude 404 page
                if (withoutSlash === '/404' || withoutSlash === '/404.html') return false
                // Exclude pages explicitly marked noindex via frontmatter
                if (frontmatterNoindexPaths.has(routePath) || frontmatterNoindexPaths.has(withoutSlash)) return false
                // Exclude legacy/unmaintained version pages (served with noindex, follow)
                if (isLegacyVersionPath(routePath)) return false
                // Exclude duplicate latest-version overview pages (canonicalized to /<product>/)
                if (isLatestVersionOverview(routePath)) return false

                return true
            })
        }
    },
    transformPageData(pageData) {
        if (pageData.isNotFound) return
        const routePath = toRoutePath(pageData.relativePath)
        if (pageData.frontmatter?.noindex === true) {
            frontmatterNoindexPaths.add(routePath)
            frontmatterNoindexPaths.add(routePath.replace(/\/+$/, ''))
        }
    },
    transformHead({ pageData }) {
        const frontmatterHead = pageData.frontmatter?.head as HeadConfig[] | undefined
        const head: HeadConfig[] = []

        if (pageData.isNotFound) {
            if (!hasHeadTag(frontmatterHead, 'meta', 'name', 'robots')) {
                head.push(['meta', { name: 'robots', content: 'noindex, nofollow' }])
            }
            return head
        }

        const routePath = toRoutePath(pageData.relativePath)
        const isNoindex = pageData.frontmatter?.noindex === true || isLegacyVersionPath(routePath)
        const robotsContent = typeof pageData.frontmatter?.robots === 'string'
            ? pageData.frontmatter.robots
            : isNoindex
                ? 'noindex, follow'
                : 'index, follow'

        if (!hasHeadTag(frontmatterHead, 'meta', 'name', 'robots')) {
            head.push(['meta', { name: 'robots', content: robotsContent }])
        }

        // Legacy noindex pages stay self-canonical to avoid conflicting noindex + cross-canonical signals.
        const canonicalUrl = resolveCanonicalUrl(
            routePath,
            isNoindex ? undefined : pageData.frontmatter?.canonical
        )

        if (!hasHeadTag(frontmatterHead, 'link', 'rel', 'canonical')) {
            head.push(['link', { rel: 'canonical', href: canonicalUrl }])
        }

        if (!hasHeadTag(frontmatterHead, 'meta', 'property', 'og:url')) {
            head.push(['meta', { property: 'og:url', content: canonicalUrl }])
        }

        return head
    },
    ignoreDeadLinks: true,
    srcExclude: ['**/*bakcup*', '**/*backup*'],
    vite: {
        resolve: {
            alias: {
                // Creates an alias pointing directly to your .vitepress directory
                '@vitepress': fileURLToPath(new URL('./', import.meta.url))
            }
        }
    }
})
