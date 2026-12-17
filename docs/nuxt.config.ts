// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  extends: ['docus'],

  devtools: {
    enabled: true,
  },

  modules: [
    '@nuxt/eslint',
    '@barzhsieh/nuxt-content-mermaid',
    '@blueshoe/community-widget',
  ],

  community: {
    apiBase: 'https://community.django-hurricane.io',
    authCallback: true,
  },

  compatibilityDate: '2026-11-06',

  sourcemap: false,

  site: {
    name: 'Django Hurricane',
    url: 'https://django-hurricane.io',
    description: 'The high-performance, Django-native application server with built-in edge defense, native static asset serving, and deep health observability.',
  },

  devServer: {
    host: 'localhost',
    port: 3000,
  },

  router: {
    options: {
      scrollBehaviorType: 'smooth',
    },
  },

  fonts: {
    provider: 'google',
    families: [
      {
        name: 'Roboto',
        provider: 'google',
        weights: [300, 400, 700],
        styles: ['normal', 'italic'],
        // Required so nuxt-og-image / Takumi can draw page titles on OG images.
        global: true,
      },
      {
        name: 'Fira Mono',
        provider: 'google',
        weights: [400, 700],
      },
    ],
  },

  // github_pages is not in nuxt-og-image's preset map; static + node bindings
  // make prerender use nitro-prerender compatibility instead of the unknown-preset warn.
  ogImage: {
    compatibility: {
      runtime: {
        browser: false,
        resvg: 'node',
        satori: 'node',
        takumi: 'node',
        sharp: 'node',
      },
    },
  },

  contentMermaid: {
    loader: {
      // Mermaid types `themeVariables` as `any`; RuntimeDataMember maps `any` → `never`.
      // Avoid light brand colors here — they override Mermaid's dark theme text.
      init: {
        flowchart: {
          padding: 20,
          nodeSpacing: 36,
          rankSpacing: 44,
          diagramPadding: 16,
          htmlLabels: true,
          useMaxWidth: true,
        },
        sequence: {
          diagramMarginX: 16,
          diagramMarginY: 16,
          actorMargin: 40,
          boxMargin: 12,
          messageMargin: 36,
          noteMargin: 12,
          useMaxWidth: true,
        },
        themeVariables: {
          fontSize: '16px',
        },
      } as unknown as import('@barzhsieh/nuxt-content-mermaid').RuntimeMermaidConfig,
    },
    theme: {
      light: 'default',
      dark: 'dark',
    },
    toolbar: {
      buttons: {
        copy: false,
        fullscreen: false,
        expand: true,
      },
    },
    expand: true,
  },

  content: {
    build: {
      markdown: {
        highlight: {
          langs: [
            'bash',
            'diff',
            'dockerfile',
            'ini',
            'js',
            'json',
            'md',
            'mdc',
            'mermaid',
            'nginx',
            'py',
            'python',
            'sh',
            'toml',
            'ts',
            'vue',
            'yaml',
          ],
        },
      },
    },
  },

  eslint: {
    config: {
      standalone: false,
    },
  },

  llms: {
    domain: 'https://django-hurricane.io',
    title: 'Django Hurricane',
    description: 'Docs for Django Hurricane: the Django-native application server with built-in edge defense, health probes, rate limiting and Prometheus metrics.',
  },

  nitro: {
    // Forces og-image to resolve nitro-prerender (known) instead of github-pages.
    static: true,
    prerender: {
      crawlLinks: true,
      routes: ['/sitemap.xml', '/robots.txt', '/community-widget-test'],
    },
    preset: 'github_pages',
  },

  routeRules: {
    // Internal widget smoke-test page — keep out of robots / indexing.
    '/community-widget-test': { robots: false },
    '/community-widget-test/': { robots: false },
  },

  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
    },
  },
})
