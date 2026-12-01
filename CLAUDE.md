# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository layout

Two independent Vite + React 19 + TypeScript apps share one Firebase project (`cristian-nass`):

- **Root (`/`)** — the portfolio site, deployed to hosting target `cristian-nass` (cristian-nass.web.app).
- **`cristian-blog/`** — a separate blog app with its own `package.json`, lockfile, ESLint 9 flat config and Vite 7. Deployed to hosting target `cristian-blog` (cristian-blog.web.app). The portfolio's navbar links to it.

The two apps don't share code. Run commands from the directory of the app you are changing.

## Commands

Node version: `.nvmrc` (26.13.1); both `package.json` files require `>=26` via `engines`.

Yarn 4 is pinned via `packageManager` and `.yarn/releases/yarn-4.9.3.cjs`. Node 25+ no longer bundles corepack, so `yarn` may be missing: either `npm i -g corepack && corepack enable`, or run the pinned release directly with `node .yarn/releases/yarn-4.9.3.cjs <command>` (from `cristian-blog/`, use `node ../.yarn/releases/yarn-4.9.3.cjs`; the blog inherits the root `.yarnrc.yml`).

The Firebase CLI is a global npm package, and nvm keeps global packages per Node version, so after switching Node versions it may need `npm i -g firebase-tools` again. firebase-tools 15.34 works on Node 26.

The project was created with Yarn. Stray `package-lock.json` files (from occasional `npm install`) exist in both apps; use `yarn` for installs, not npm. Yarn 4 writes `yarn.lock` with a `__metadata:` header. If the file shows `# yarn lockfile v1` instead, Yarn 1 rewrote it by mistake, so restore it rather than committing it.

Portfolio (repo root):

```bash
yarn dev        # Vite dev server
yarn build      # tsc && vite build → dist/
yarn lint       # eslint, --max-warnings 0 (warnings fail)
yarn preview
yarn deploy     # build + firebase deploy --only hosting:cristian-nass
```

Blog (`cristian-blog/`):

```bash
yarn dev | yarn build | yarn lint | yarn preview
firebase deploy --only hosting:cristian-blog   # from the repo root, after building the blog
```

Both apps can run at once: the portfolio takes port 5173 and the blog falls back to 5174. The portfolio's "Blog ↗" link is hardcoded to `https://cristian-blog.web.app` (in `Navbar.tsx`), so locally it opens the live blog, not the local one.

There is no test suite in either app. `tsc` (part of `build`) and `lint` are the checks.

Formatting follows `.prettierrc`: single quotes, no bracket spacing (`{a}` not `{ a }`), JSX closing `>` on the same line, 80 columns. Prettier isn't a dependency, and Prettier 3 ignores the deprecated `jsxBracketSameLine` key, so pass `--bracket-same-line` when running it (e.g. `npx prettier@3 --bracket-same-line --write <file>`). Several existing files aren't Prettier-clean; format only what you touch.

## Portfolio architecture

- A single-page scroller, with no router despite `react-router-dom` being installed. `src/App.tsx` stacks the `src/pages/*` components inside `<section id="...">` elements.
- `src/components/Navbar.tsx` owns the section list (`items`). It highlights the active link with an `IntersectionObserver` on those section ids. Adding, removing or renaming a section means updating both `App.tsx` and `items` in `Navbar.tsx`.
- Section headings use a manual index (`"01"`, `"02"`, …) passed to `SectionHeading`; renumber by hand when sections change.
- Content lives in `src/utils/experiences.ts`, `src/utils/education.ts` and `src/utils/projects.ts`. Each experience's `description` is an array of bullet strings, rendered by `ExperienceDescription` (it looks up the entry by `id`). Edit those files, not the page components, to change CV content. Exceptions are the bio copy and the tech stack in `About.tsx`, plus the hero text and stats in `Home.tsx`. Company names, job titles and the hero title ("Frontend Engineer") match LinkedIn; keep them that way.
- `experiences` is ordered newest first. The desktop detail panel shows `experiences[0]` until a role is clicked.
- `projects.ts` has `TODO` comments for missing screenshots, links and facts. A project without `image` renders a placeholder panel with its `monogram`.
- Years of experience ("15+") is hardcoded in several places: twice in `Home.tsx`, once in `About.tsx`, in the meta descriptions in `index.html`, and baked into `public/og-image.png` (1200×630, which also shows "Frontend Engineer"). Keep them in sync.
- The fixed header turns opaque (blurred `bg-ink/80`) once the page is scrolled, so content passes behind it. Decorative `.glow` blobs sit inside an `overflow-hidden` wrapper in their section so they can't widen the page; keep that pattern when adding glows.
- `Experiences.tsx` renders two different layouts, chosen in JS with `useMediaQuery('(min-width: 768px)')` (usehooks-ts): a timeline with a sticky detail panel on desktop and an accordion on mobile. `Navbar` switches menus the same way. UI changes usually need to be made in both branches.
- Animation is Framer Motion throughout. `Reveal` is the shared scroll-in wrapper; `Home` does the scroll-linked hero parallax.
- Styling is Tailwind with a custom dark design system in `tailwind.config.js` (colors `ink`, `ink-card`, `cloud`, `muted`, `accent`, `accent-2`; fonts `display`/`sans`/`mono`; `max-w-content`). Shared classes (`section-shell`, `eyebrow`, `display-xl`, `display-lg`, `link-underline`, `glow`, `grain`) are defined in `src/index.css`. Use these tokens instead of raw values.
- Google Fonts (Inter, JetBrains Mono, Space Grotesk) are loaded in `index.html`, which also holds the Open Graph / Twitter meta tags pointing at `https://cristian-nass.web.app/og-image.png`.
- The site is a PWA via `vite-plugin-pwa` (`vite.config.ts`). The service worker precaches the build and adds a CacheFirst rule for same-origin requests, so stale caches can show old content after a deploy.

## Blog architecture

- `src/firebase/setup.ts` initializes Firebase and exports the Firestore instance. The web API key in it is public by design; access is controlled by Firestore rules.
- `src/store/useDataBlogStore.ts` (Zustand) fetches the `blog-data` collection once from `App.tsx`. Each document has `title`, `category`, `description` (HTML, rendered with `dangerouslySetInnerHTML`), `example_link`, `posted_by`, and `created_at` (Firestore Timestamp).
- Routes (in `App.tsx`, inside the shared `Layout`): `/` → `BlogPage` (post list with category filter), `/posts/:id` → `PostPage` (`id` is the Firestore doc id). Unknown paths also render `PostPage`, which shows its not-found state.
- The old `html` Firestore collection was deleted on 2026-12-01; its content now lives in `blog-data` as the "Semantic HTML" series (doc ids `semantic-html-*`). The cristian-notes hosting site is an old copy of the blog that reads `blog-data`.
- The front-page hero shows `src/assets/img/cristian-cutout.webp`, a transparent cut-out of `cristian-back.webp` (which has a light background and is used for the round avatars).

## Firebase

- `firebase.json` defines both hosting targets (SPA rewrites to `/index.html`) plus Firestore rules and indexes. `.firebaserc` maps the targets.
- `firestore.rules` in the repo is **not** what's live. It's a time-limited open rule whose date has passed, while the deployed rules were set separately. Don't run a bare `firebase deploy` (it would push these rules); always use `--only hosting:<target>`, unless you are intentionally updating the rules.
- `.firebase/` (the hosting deploy cache) is committed and updated with each deploy.
