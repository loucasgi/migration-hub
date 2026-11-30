# Migration Path Hub

A directory of self-hosted and lower-cost alternatives to SaaS tools. It is a static Next.js site, so it can be hosted for free.

Included:

- **Directory** of tools with pricing model, starting price, free tier, license, self-hosting profile and data export notes
- **Feature matrices** per category, with side-by-side **parity tables**
- **Migration guides** (`/migrate/<from>-to-<to>`) with parity table, data-migration notes and an interactive checklist (progress stored in the visitor's browser only)
- **Category pages** with comparison tables
- **Blog** with auto-generated drafts: cheaper-alternative roundups, migration comparisons, price-change posts, new-tool posts
- **Changelog** (`/changelog`, `CHANGELOG.md`, RSS at `/feed.xml`), generated from data changes
- **Automation**: validation, changelog, blog generation, sitemap, robots, weekly freshness check, GitHub Pages deploy

## Run it locally

Requires Node.js 22 or newer.

```powershell
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```powershell
npm run validate   # checks data: slugs, categories, feature keys, links (errors fail the build)
npm run sync       # validate, update changelog + blog drafts + review queue, write snapshot
npm run build      # sync, then static export to ./out
```

## How updates work

1. Edit a JSON file in `data/`:
   - `data/tools.json`: tools, pricing, self-hosting, feature values
   - `data/migrations.json`: migration guides and checklists
   - `data/categories.json`: categories and feature columns
2. `npm run sync` (also runs on every build) compares the data with `data/snapshot.json` and:
   - appends dated entries to `data/changelog.json` and regenerates `CHANGELOG.md`
   - creates blog drafts in `content/blog/` for price changes, new tools and missing comparison posts. Existing files are never overwritten, so your edits survive.
   - writes `data/review-queue.json`: every tool that has no `lastVerified` date or is older than 90 days
3. Commit and push. The GitHub Action in `.github/workflows/publish.yml` runs the same sync, commits the generated files back, builds and deploys. It also runs every Monday as a freshness check.

### Adding a tool

Add an object to `data/tools.json`. The `category` must exist in `categories.json`, and `features` must use only the keys of that category (values: `yes`, `partial`, `paid`, `no`). Then run `npm run validate`.

### Adding a migration guide

Add an object to `data/migrations.json`. The slug must be `<from>-to-<to>`, and both tools must exist. Checklists need at least 3 items.

### Affiliate links

Partner programs are optional. Set the `affiliate` field of a tool to `{ "program": "Program name", "url": "https://..." }`. The tool page then shows a labelled affiliate disclosure. Only add links for programs you have actually joined, and keep the ranking and wording independent of commissions.

## Data quality: please read

The seed data was written from general knowledge of these products and is **not** live-verified. Prices, plans, licenses and feature values change often. Before you publish, go through `data/review-queue.json`, check each tool on its official pricing page, then set `lastVerified` to the date you checked (`"YYYY-MM-DD"`). Pricing-change detection and blog drafts are only as accurate as the data you enter. Automatic price scraping is intentionally not included, because it breaks often and many vendors prohibit it.

## Free hosting

The site builds to plain files in `out/`. Any static host works. Two free options are described below.

### Option A: GitHub Pages (recommended, fully automated)

Free for public repositories. The included workflow does everything.

1. Create a new **public** repository on GitHub, for example `migration-hub`.
2. In this folder, initialise git and push:

```powershell
git init -b main
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR-USER/migration-hub.git
git push -u origin main
```

3. In GitHub, go to **Settings > Pages** and set **Build and deployment > Source** to **GitHub Actions**.
4. Go to **Settings > Actions > General** and under **Workflow permissions** choose **Read and write permissions**. The sync job commits generated files back to `main`.
5. Open the **Actions** tab and run **Sync & publish** once (or wait for the next push). The site appears at `https://YOUR-USER.github.io/migration-hub/`.

**Important:** the site is built with a base path when it is not served from the root of a domain. Set the repository variable so links and assets resolve:

- Go to **Settings > Secrets and variables > Actions > Variables** and add:
  - `BASE_PATH` = `/migration-hub` (your repository name, with a leading slash). Skip this if your repository is named `YOUR-USER.github.io`.
  - `SITE_URL` = `https://YOUR-USER.github.io/migration-hub` (or your custom domain, for example `https://example.com`). This is used for the sitemap, RSS and canonical links.
- Run the workflow again afterwards.

**Custom domain (free):** in **Settings > Pages** add your domain, then set `SITE_URL` to it and `BASE_PATH` to empty. Your DNS provider needs a CNAME to `YOUR-USER.github.io`. Free TLS is provided by GitHub.

**Limits:** GitHub Pages sites are limited to about 1 GB and a soft 100 GB of bandwidth per month. This site is small, so you are well within those limits.

### Option B: Cloudflare Pages (free, no base path needed)

1. Push the repository to GitHub (see step 2 above).
2. In the Cloudflare dashboard, go to **Workers & Pages > Create > Pages > Connect to Git** and select the repository.
3. Build settings:
   - Framework preset: **None**
   - Build command: `npm run build`
   - Build output directory: `out`
   - Environment variable: `NODE_VERSION` = `22`
4. Deploy. Your site is at `https://<project>.pages.dev`. Cloudflare rebuilds on each push. The weekly freshness check still needs the GitHub workflow, so keep the workflow file in the repository.

### Option C: Netlify (free tier)

Connect the repository, set build command `npm run build`, publish directory `out`, and add `NODE_VERSION=22` under Environment variables.

## Project structure

```
data/                 catalogue (JSON) + generated changelog, snapshot and review queue
content/blog/         blog posts (generated drafts and hand-written ones)
scripts/              lib.mjs, validate.mjs, sync.mjs, posts.mjs
src/app/              Next.js routes (pages, sitemap, robots, feed)
src/components/       UI components (search, checklist, parity table)
src/lib/              content.ts (client-safe data), blog.ts (server-only markdown reader)
.github/workflows/    publish.yml: sync, commit, build, deploy
```

## Writing a blog post by hand

Create `content/blog/your-post-slug.md`:

```markdown
---
title: "Your title"
description: "One-sentence summary"
date: "2026-12-01"
category: "team-chat"
type: "article"
generated: false
draft: false
---

Your markdown here. Link internal pages with /tools/slack/ or /migrate/slack-to-mattermost/.
```

## Licence

The code is yours to use. Tool names and logos belong to their respective owners, and this site does not claim any affiliation with them.
