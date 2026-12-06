import tailwindcss from '@tailwindcss/vite';

// Derive the dev HMR transport from the public APP_URL. Behind OrbStack's HTTPS
// proxy (e.g. https://web.nuxion-dev.orb.local) the browser loads the app on
// port 443, but Vite can't infer where to open the HMR WebSocket and falls back
// to the container port (localhost:5173) — which the browser can't reach, so HMR
// silently dies and edits need a manual refresh. Pointing the client at wss://
// <host>:443 routes the socket back through the same proxy to the dev server.
// Plain localhost dev keeps APP_URL=http://localhost:… and needs no override
// (native ws on the dev port already works).
function resolveAppUrl() {
  const raw = process.env.APP_URL;
  if (!raw) return undefined;
  try {
    return new URL(raw);
  } catch {
    return undefined;
  }
}
const appUrl = resolveAppUrl();

function resolveDevHmr() {
  if (!appUrl || appUrl.protocol !== 'https:') return undefined;
  return {
    protocol: 'wss' as const,
    host: appUrl.hostname,
    clientPort: appUrl.port ? Number(appUrl.port) : 443,
  };
}
const devHmr = resolveDevHmr();

// Vite refuses requests whose Host header it doesn't recognise (DNS-rebinding
// guard). Behind the same OrbStack proxy the browser sends the proxy hostname —
// e.g. web.nuxion-dev.orb.local — which Vite cannot infer from its own
// listen address, so the request is rejected with "This host is not allowed"
// before the app ever renders. Allow exactly the APP_URL host, reusing the
// single source of truth above so the two can never drift apart. Plain
// localhost dev needs no entry (Vite already trusts localhost).
const devAllowedHosts = appUrl && appUrl.hostname !== 'localhost' ? [appUrl.hostname] : undefined;

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },

  // Dev server port comes from the single root .env (WEB_PORT). In containers/prod
  // the process `PORT` (set by compose) wins.
  devServer: {
    host: process.env.HOST || 'localhost',
    port: Number(process.env.PORT || process.env.WEB_PORT) || 3000,
  },

  // Nuxt 4: srcDir defaults to app/ (alias ~ → app/), matching the spec structure.
  modules: ['@pinia/nuxt', '@nuxt/eslint', '@nuxtjs/i18n', '@nuxtjs/seo', '@vueuse/nuxt'],

  // vue-sonner's Nuxt module doesn't yet declare Nuxt 4 compat, so we register
  // <Toaster> manually in app.vue and just transpile the package for SSR.
  build: { transpile: ['vue-sonner'] },

  app: {
    head: {
      // Every page title already ends with "· APP_NAME" (see the per-page
      // useHead calls), so opt out of the "%s %separator %siteName" template
      // nuxt-seo-utils would otherwise append (its useHead runs at a lower
      // tag priority than app.head, so this wins). Canonical/OG injection
      // from mergeWithSiteConfig is unaffected.
      titleTemplate: '%s',
      // Scopes the Astryx token layer (its theme CSS uses
      // @scope ([data-astryx-theme="neutral"])) to the whole document,
      // including reka-ui portals, from the first SSR paint. Unlike
      // data-theme this attribute is static, so SSR'ing it is safe.
      htmlAttrs: { 'data-astryx-theme': 'neutral' },
      // NOTE: do NOT put `data-theme` in htmlAttrs. SSR'ing a static
      // `data-theme="light"` here makes unhead re-assert it during hydration,
      // clobbering whatever the anti-FOUC script below resolved pre-paint —
      // every reload landed on light even with dark/system mode. The inline
      // script (synchronous, in <head>) sets the attribute before first paint;
      // without it the Astryx reset's color-scheme: light dark follows the OS
      // until the script runs.
      // Type system: Figtree, the Astryx neutral theme's family (same source
      // as @astryxdesign/theme-neutral/fonts.css; linked here rather than
      // @imported from main.css so the remote import never lands mid-sheet).
      // UI icons are local Lucide Vue components, so no icon font needs to
      // load before rendering.
      // Favicon links are NOT static here — app.vue sets them reactively so an
      // uploaded branding favicon (Settings → Branding) wins once set.
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&display=swap',
        },
      ],
      script: [
        {
          // Anti-FOUC: resolve the appearance mode (light | dark | system)
          // before first paint so the scheme never flashes on reload. Mirrors
          // useTheme.ts: reads the persisted 'theme-mode' (legacy 'theme'
          // resolved values are migrated), system falls back to
          // prefers-color-scheme. Keeps data-theme (drives the Astryx color-scheme)
          // and .dark (legacy utilities) in lockstep — see useTheme.ts.
          innerHTML:
            "(function(){try{var m=localStorage.getItem('theme-mode');if(m!=='light'&&m!=='dark'&&m!=='system'){var l=localStorage.getItem('theme');m=(l==='dark'||l==='light')?l:'system';}var d=m==='dark'||(m==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.setAttribute('data-theme',d?'dark':'light');r.classList.toggle('dark',d);}catch(e){}})();",
          tagPosition: 'head',
        },
      ],
    },
  },

  css: ['~/assets/css/main.css'],

  /*
   * The /admin area renders client-side (SPA island): its public user lives in
   * browser memory (restored from the session cookie by plugins/auth.client.ts)
   * and every admin data call runs in the browser, so server-rendering those
   * shells adds nothing — unauthenticated visitors get bounced to /login right
   * after hydration anyway. Public + auth pages stay SSR.
   */
  routeRules: {
    '/admin': { ssr: false },
    '/admin/**': { ssr: false },
  },

  vite: {
    plugins: [
      tailwindcss(),
      // Pinia statically imports `setupDevtoolsPlugin` from `@vue/devtools-api`,
      // which ships only a bare CJS `main` (no `exports` map). Under Bun's `.bun`
      // layout Vite serves that CommonJS file raw to the browser, which throws
      // `exports is not defined`. Redirect the import to the package's ESM build
      // — but ONLY for the client (`!options.ssr`). The SSR build resolves CJS
      // natively in Node; swapping it there corrupts pinia's payload
      // serialization. A plugin `resolveId` is the one place Vite reliably tells
      // us client-vs-server (Nuxt's `vite:extendConfig` shares one config and
      // leaks the change into SSR).
      {
        name: 'nuxion:devtools-api-client-esm',
        enforce: 'pre',
        async resolveId(source, importer, options) {
          if (source !== '@vue/devtools-api' || options.ssr || !importer) return null;
          const esm = await this.resolve('@vue/devtools-api/lib/esm/index.js', importer, {
            skipSelf: true,
          });
          return esm?.id ?? null;
        },
      },
    ],
    // Bundle these (instead of externalizing) so named ESM exports survive the
    // dev SSR transform under Bun — otherwise `import { z } from 'zod'` is
    // undefined server-side. Prod (Nitro) already inlines them.
    ssr: {
      noExternal: ['zod', '@vee-validate/zod', 'vee-validate'],
    },
    // In Docker on macOS/Windows, bind-mount file events don't reach the container,
    // so HMR needs polling to detect edits. Enabled only when NUXT_DEV_POLLING=true
    // (set by the dev compose) — local dev keeps native, CPU-friendly watching.
    // `hmr` is set only behind the OrbStack HTTPS proxy (see resolveDevHmr above);
    // it routes the HMR WebSocket back through wss://<host>:443 to the dev server.
    server: {
      ...(process.env.NUXT_DEV_POLLING === 'true'
        ? { watch: { usePolling: true, interval: 300 } }
        : {}),
      ...(devHmr ? { hmr: devHmr } : {}),
      ...(devAllowedHosts ? { allowedHosts: devAllowedHosts } : {}),
    },
  },

  // ── SPEC: Auto-import boundary strategy ──────────────────────────────────────
  // ON for shared layers; features/ is intentionally NOT registered so the
  // dependency rule is enforced via explicit barrel imports.
  components: [
    {
      path: '~/components/ui',
      pathPrefix: false,
      pattern: '**/*.vue',
      ignore: ['alert-dialog/**'],
    },
    { path: '~/components/common', pathPrefix: false },
    { path: '~/components/blocks', pathPrefix: false },
    { path: '~/components/shell', pathPrefix: false },
    // features/ → not registered (explicit import via features/<x>/index.ts)
  ],

  imports: {
    dirs: ['composables', 'utils', 'stores'],
    // 'features' & 'lib' intentionally excluded — explicit imports only.
  },

  runtimeConfig: {
    // API ROOT (no path) — server-only target for the /api & /uploads proxies
    // and SSR fetches. Always plain http over the internal network: node/undici
    // rejects the dev stack's self-signed https CA the browser trusts.
    apiInternalBase: process.env.NUXT_API_INTERNAL_BASE ?? 'http://localhost:8000',
    // server-only secrets go here
    public: {
      // Same-origin proxy path — the browser only ever talks to the web origin
      // (server/routes/api proxy forwards to apiInternalBase).
      apiBase: process.env.NUXT_PUBLIC_API_BASE ?? '/api',
      // Mirror the API's AUTH_REGISTRATION_ENABLED so the UI can show/hide sign-up.
      registrationEnabled: process.env.NUXT_PUBLIC_REGISTRATION_ENABLED === 'true',
      // Mirror AUTH_2FA_ENABLED — when true, the auth middleware funnels users
      // without an activated authenticator to /two-factor/setup.
      twoFactorEnabled: process.env.NUXT_PUBLIC_2FA_ENABLED === 'true',
      // Mirror AUTH_PASSKEY_ENABLED — toggles the passkey UI (login + management).
      passkeyEnabled: process.env.NUXT_PUBLIC_PASSKEY_ENABLED === 'true',
    },
  },

  // ── i18n (English default + Indonesian) ─────────────────────────────────────
  // `no_prefix`: locale is kept in a cookie, URLs are unchanged (routes/middleware
  // /E2E stay intact). Locale files lazy-load from i18n/locales/.
  i18n: {
    strategy: 'no_prefix',
    defaultLocale: 'en',
    locales: [
      { code: 'en', name: 'English', language: 'en-US', file: 'en.json' },
      { code: 'id', name: 'Bahasa Indonesia', language: 'id-ID', file: 'id.json' },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_locale',
      redirectOn: 'root',
    },
  },

  // ── SEO (@nuxtjs/seo: site config + robots + sitemap + canonical/OG meta) ────
  // The canonical site URL is runtime-first: NUXT_PUBLIC_SITE_URL (read by
  // nuxt-site-config at runtime, so Dokploy can set the real domain without a
  // rebuild), falling back to APP_URL (the same source of truth the dev HMR
  // setup uses), then plain localhost. i18n's no_prefix strategy keeps one URL
  // per route, so the sitemap stays single-locale.
  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL ?? process.env.APP_URL ?? 'http://localhost:3000',
    name: 'Nuxion',
  },
  // /admin is a client-side island behind auth — keep crawlers out (also
  // filters those URLs from the sitemap).
  robots: {
    disallow: ['/admin'],
  },
  // Lean setup: og-image (satori render runtime) and link-checker (dev-only
  // noise) stay off until the kit ships behind a real public domain.
  ogImage: { enabled: false },
  linkChecker: { enabled: false },

  typescript: {
    strict: true,
  },
});
