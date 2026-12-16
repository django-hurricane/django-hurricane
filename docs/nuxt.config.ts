// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  extends: ['docus'],

  modules: [
    '@nuxt/eslint',
    '@barzhsieh/nuxt-content-mermaid',
  ],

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
      },
      {
        name: 'Fira Mono',
        provider: 'google',
        weights: [400, 700],
      },
    ],
  },

  contentMermaid: {
    loader: {
      // Mermaid types `themeVariables` as `any`; RuntimeDataMember maps `any` → `never`.
      init: {
        theme: 'base',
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
          background: 'transparent',
          primaryColor: '#f0faf6',
          primaryTextColor: '#0c3c26',
          primaryBorderColor: '#0c4b33',
          lineColor: '#0c4b33',
          secondaryColor: '#d8f3e8',
          tertiaryColor: '#f1f5f9',
          mainBkg: '#ffffff',
          nodeBorder: '#0c4b33',
          clusterBkg: '#f1f5f9',
          clusterBorder: '#64748b',
          titleColor: '#0c3c26',
          edgeLabelBackground: '#ffffff',
          actorBkg: '#ffffff',
          actorBorder: '#0c4b33',
          actorTextColor: '#0f172a',
          signalColor: '#0c4b33',
          signalTextColor: '#0f172a',
          noteBkgColor: '#d8f3e8',
          noteTextColor: '#0c3c26',
          noteBorderColor: '#20aa76',
        },
      } as unknown as import('@barzhsieh/nuxt-content-mermaid').RuntimeMermaidConfig,
    },
    theme: {
      light: 'base',
      dark: 'base',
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
    prerender: {
      crawlLinks: true,
      routes: ['/sitemap.xml', '/robots.txt'],
    },
    preset: 'github_pages',
  },

  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
      meta: [
        { property: 'og:site_name', content: 'Django Hurricane' },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: 'https://django-hurricane.io/logo.png' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://django-hurricane.io/logo.png' },
      ],
      script: [
        {
          type: 'application/ld+json',
          textContent: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            'name': 'Django Hurricane',
            'applicationCategory': 'DeveloperApplication',
            'operatingSystem': 'Linux, macOS, Windows',
            'programmingLanguage': 'Python, Rust',
            'softwareVersion': '2.0.0',
            'license': 'https://opensource.org/licenses/MIT',
            'description': 'The high-performance, Django-native application server with built-in edge defense, native static asset serving, and deep health observability.',
          }),
        },
      ],
    },
  },
})
