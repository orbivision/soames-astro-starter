import { defineConfig } from 'astro/config';
import { existsSync } from 'node:fs';
import soamesTheme from 'soames-astro-theme';

// Local dev/build: load .env into process.env so the theme integration can read
// WORDPRESS_GRAPHQL_URL / WORDPRESS_BASE_URL. On a host like Netlify there is no
// .env file (it's git-ignored) — the value comes from the build environment
// instead, so only load the file when it actually exists (loadEnvFile throws
// otherwise). Node 20.12+/22+.
if (existsSync('.env')) process.loadEnvFile?.('.env');

const wordpressUrl = process.env.WORDPRESS_GRAPHQL_URL;

// Fail loudly rather than building an empty site. Without an endpoint the build
// would "succeed" with no pages, which is a confusing first experience.
if (!wordpressUrl) {
  throw new Error(
    'WORDPRESS_GRAPHQL_URL is not set, so there is no WordPress to read content from.\n' +
      'Copy .env.example to .env and set it to your WPGraphQL endpoint:\n' +
      '  WORDPRESS_GRAPHQL_URL=https://your-site.example.com/graphql\n' +
      'On a host (Netlify, Vercel, …) set it as a build environment variable instead.',
  );
}

export default defineConfig({
  output: 'static',
  integrations: [soamesTheme({ wordpressUrl })],
});
