export default defineAppConfig({
  ui: {
    colors: {
      // Custom green palette defined in app/app.css (--color-hurricane-*)
      primary: 'hurricane',
      neutral: 'zinc',
    },
    prose: {
      codeIcon: {
        conf: 'i-vscode-icons-file-type-config',
        ini: 'i-vscode-icons-file-type-ini',
        service: 'i-vscode-icons-file-type-systemd',
      },
    },
  },
  seo: {
    titleTemplate: '%s · Django Hurricane',
    title: 'The Django-Native Application Server',
    description: 'The high-performance, Django-native application server with built-in edge defense, native static asset serving, and deep health observability.',
    schema: {
      type: 'SoftwareApplication',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Linux, macOS, Windows',
      price: 0,
      sameAs: [
        'https://github.com/django-hurricane/django-hurricane',
        'https://pypi.org/project/django-hurricane/',
      ],
    },
  },
  header: {
    title: 'Django Hurricane',
    logo: {
      alt: 'Django Hurricane',
    },
  },
  navigation: {
    // Section switcher lives in AppHeaderCenter (previous Docus layout).
    // Keep sidebar filtered to the active section without a second header tab bar.
    sub: 'aside',
  },
  socials: {
    github: 'https://github.com/django-hurricane/django-hurricane',
    discord: 'https://discord.gg/8NTPMVPaKy',
    linkedin: 'https://www.linkedin.com/company/blueshoe/',
  },
  github: {
    url: 'https://github.com/django-hurricane/django-hurricane',
    branch: 'main',
    rootDir: 'docs',
  },
})
