<p align="center">
  <a href="https://soames.app">
    <img alt="Soames" src="https://raw.githubusercontent.com/orbivision/soames-astro-theme/main/assets/soames-mark.svg" width="60" />
  </a>
</p>
<h1 align="center">
  Soames Astro Starter
</h1>

A minimal starting point for a **Soames** website: you author content in WordPress,
and this static [Astro](https://astro.build) front end reads it over
[WPGraphQL](https://www.wpgraphql.com/) and renders the site.

Everything visual — layouts, components, routes for pages, the blog, and the
Knowledge Base — comes from the
[`soames-astro-theme`](https://www.npmjs.com/package/soames-astro-theme) package. This
repo is deliberately almost empty: it's the handful of config files that point the theme
at *your* WordPress, plus one CSS file for your own styles.

See [soames.app](https://soames.app) for the project and its
[Knowledge Base](https://soames.app/docs/).

> **This is the starter.** If you're looking for a real, fully built Soames site to read,
> that's [`soames-site`](https://github.com/orbivision/soames-site) — but don't start
> from it. It *is* soames.app, with that site's own styling and deployment baked in.

## Before you start

- A **WordPress** site you can administer, with the **Soames plugin** and **WPGraphQL**
  installed. Get the plugin and its install instructions at
  [soames.app/download/](https://soames.app/download/). You need this first — without it
  there's no content to read.
- **Node.js ≥ 18.20.8** (22 recommended, pinned in `.nvmrc`) and **npm ≥ 9**.

## Create your project

### Use this template (recommended)

Click **Use this template → Create a new repository** at the top of
[this repo on GitHub](https://github.com/orbivision/soames-astro-starter). You get a fresh
repository of your own, with no shared history to disentangle. Then clone it:

```bash
git clone https://github.com/your-username/your-site.git
cd your-site
```

### Or clone and re-init

If you'd rather work from the command line:

```bash
git clone https://github.com/orbivision/soames-astro-starter.git your-site
cd your-site
rm -rf .git          # drop the starter's history
git init             # start your own
```

## Point it at your WordPress

```bash
cp .env.example .env
```

Then edit `.env` and set your WPGraphQL endpoint:

```
WORDPRESS_GRAPHQL_URL=https://your-site.example.com/graphql
```

`.env` is git-ignored, so the URL never gets committed. If it isn't set, the build stops
with a message telling you so — rather than quietly producing an empty site.

## Run it

```bash
nvm use              # Node 22, from .nvmrc
npm install
npm run dev
```

Open **http://localhost:4321**. You're now looking at your WordPress content.

Editing content in WordPress and refreshing the browser shows the change. **Adding or
removing** a page or post creates or destroys a route, so restart `npm run dev` for those.

```bash
npm run build        # static site in dist/
npm run preview      # serve the production build locally
```

## Make it yours

### Your own CSS

Write your site-wide styles in `src/overrides/styles/site-overrides.css`. The theme imports
it **last**, so your rules win the cascade without `!important`.

### Overriding any theme file

The theme imports its own files as `@theme/<path>`. Create a file at the matching path
under `src/overrides/` and yours replaces the theme's, wholesale, resolved at build time —
no change at the import site, no forking the theme:

```
src/overrides/components/Footer.tsx     replaces the theme's components/Footer.tsx
src/overrides/layouts/Base.astro         replaces the theme's layouts/Base.astro
src/overrides/styles/site-overrides.css  your site-wide CSS (already here)
```

Start by copying the theme's version out of `node_modules/soames-astro-theme/src/<path>`,
then edit it. Because an override is a whole-file replacement, it stops tracking upstream
changes to that file — override the smallest thing that gets you what you want.

Most of what people reach for first, though, isn't code: the logo, favicon, company name,
footer contact blurb, menus, and per-page hero headers are all WordPress-side settings. See
*Editor Guide* in the [Knowledge Base](https://soames.app/docs/).

## Deploy

The build output is a static `dist/` directory, so any static host will serve it. Configure
your host with:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Environment variable:** `WORDPRESS_GRAPHQL_URL` (it isn't committed)
- **Node version:** 22

A `netlify.toml` with the first two and the Node version is already included, so Netlify
needs only the environment variable.

Because the site is static, publishing in WordPress doesn't change the live site until it's
rebuilt. Set a **Build hook URL** under *Soames → Settings* in wp-admin and the plugin will
trigger a rebuild whenever you publish. See *Developer Guide → Setting Up a Publish Webhook*
in the Knowledge Base.

## Keeping up with the theme

The starter tracks theme patches within the current minor version. A clean
`npm ci` installs the exact version in `package-lock.json`. Existing projects
keep their own lockfile when the starter updates. To upgrade deliberately,
check compatibility first, then run the following and commit both package files.

```bash
npm install soames-astro-theme@latest --prefer-online
```

The plugin and the theme are two halves of one contract — the plugin emits block markup,
the theme renders it — so keep them roughly in step. The
[download page](https://soames.app/download/) lists which versions go together.

## License

BSD-3-Clause. See [LICENSE](./LICENSE).
