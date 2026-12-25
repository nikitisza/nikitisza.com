# Deploy to GitHub Pages

The built site lives on the `gh-pages` branch. `main` holds the source. Pages serves `gh-pages`.

```
edit files -> push to main -> GitHub Actions: build + check old URLs -> gh-pages branch -> GitHub Pages
```

The workflow is [../.github/workflows/deploy.yml](../.github/workflows/deploy.yml). It:

1. installs dependencies (`pnpm install --frozen-lockfile`),
2. builds (`pnpm build`),
3. starts the built site and runs `pnpm check-urls`; if any old URL does not answer 200, the deploy stops,
4. replaces the contents of the `gh-pages` branch with `dist/` (one commit, the old one is dropped).

## One-time setup

1. Push this repo to https://github.com/nikitisza/nikitisza.com (the `main` branch). The workflow runs by itself.
2. Wait for the run to finish (repo > Actions). It creates the `gh-pages` branch.
3. Repo > Settings > Pages > Build and deployment: Source "Deploy from a branch", Branch `gh-pages`, folder `/ (root)`.
4. If the Actions run fails with a permission error: Settings > Actions > General > Workflow permissions > "Read and
   write permissions".

## Domain

The site is live on https://nikitisza.com, and `www.nikitisza.com` redirects there (301).

- `public/CNAME` contains `nikitisza.com`. Keep it: without it the next deploy removes the custom domain setting.
- DNS: `www` is a CNAME to `nikitisza.github.io`; the apex uses the A records listed in GitHub's guide "Managing a
  custom domain for your GitHub Pages site".
- Settings > Pages has the custom domain `nikitisza.com` with "Enforce HTTPS" on.
- The site uses root-relative paths (`/assets/...`, `/images/...`), so it only works at the root of a domain.
- To check the live site, run `pnpm check-urls https://nikitisza.com` and expect all URLs 200. The `www` address fails
  this check, because it answers with a redirect.

## Test before pushing

```bash
pnpm build
pnpm preview
pnpm check-urls
```

## When a deploy fails

- Red run in the Actions tab: open it. "Check old URLs" failing means a content change broke an old URL (a renamed
  or deleted file). Restore the file name, or fix the page. Do not remove the check to get past it.
- Build fails on a content file: the error names the file. Usually bad front matter (a missing quote or `---`).
- Site did not change after a green run: Pages takes a minute or two; hard refresh. Confirm Settings > Pages shows
  Source `gh-pages`.

## Roll back

Fix forward with a new commit on `main` (revert the bad commit: `git revert <commit>` then push). The `gh-pages`
branch keeps no history, so do not try to restore it.
