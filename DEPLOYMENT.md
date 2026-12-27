# Publishing the portfolio

The site is built by [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
and served at <https://harshitmehra1.github.io/Portfolio_2025/>.

**The new site is not published until you complete the steps under "Going live".**

## How the workflow behaves

| Event                                                     | Build | Deploy |
| --------------------------------------------------------- | ----- | ------ |
| Push to `portfolio-v2`, no open pull request into `main`  | No    | No     |
| Push to `portfolio-v2`, pull request into `main` is open  | Yes   | No     |
| Pull request into `main` (opened or updated)              | Yes   | No     |
| Push or merge to `main`                                   | Yes   | Yes    |

A disabled workflow does none of these.

## GitHub Pages setup before going live

When this was written, Pages published the files at the root of `main` as they
were. That is the old site. It does not build Astro, so merging alone would not
publish the new one.

## Going live

1. Commit and push all the new files to `portfolio-v2` together. The build fails
   if `src/pages/index.astro` is committed without the components it imports.
2. Open a pull request from `portfolio-v2` into `main` and wait for the **Build**
   check to pass. Do not merge yet.
3. In the repository, go to **Settings > Pages > Build and deployment** and change
   **Source** from **Deploy from a branch** to **GitHub Actions**.
4. Check **Settings > Environments > github-pages**. The allowed deployment
   branches must include `main`.
5. Merge the pull request. The workflow builds and deploys.
6. In the **Actions** tab, confirm that both jobs passed, then open the site.

Changing the source in step 3 does not itself build or deploy anything.

## If a deployment fails

Fix the problem named in the run log, then re-run the workflow run:

- **Re-run failed jobs** works for a failed deploy job only while the uploaded
  site artifact still exists. It is kept for a limited time (one day by default).
- If the artifact has expired, use **Re-run all jobs**, so the build recreates it
  before deployment.

A re-run uses the same commit as the original run. If the fix is a code change,
push or merge it to `main` instead.

## What changes for visitors

- Only the contents of `dist` are published.
- The old `index.html`, `project.html` and `Images/` stay in the repository but are
  no longer served. Old links to `project.html` will show "page not found".

## Going back to the old site

Do these in order:

1. In the **Actions** tab, open **Build and deploy**, choose the **...** menu and
   select **Disable workflow**. Do this before anything that could trigger it.
   Cancel any of its runs that are still queued or in progress.
2. Go to **Settings > Pages > Build and deployment** and change **Source** to
   **Deploy from a branch**.
3. Choose `main` and `/ (root)`, then **Save**.
4. Wait for **pages build and deployment** to pass in the **Actions** tab, then
   open the site and confirm that the old one is being served. Reload if your
   browser still shows the new one.

Do not push to `main` to force a rollback while **Build and deploy** is enabled,
because that push would deploy the Astro site again.

**Keep the workflow disabled** until you intend to publish the Astro site again.
While it is disabled, pull requests get no build check.

### Publishing the Astro site again

1. Change **Source** back to **GitHub Actions**.
2. Enable **Build and deploy** in the **Actions** tab.
3. Push or merge to `main`. Enabling the workflow alone deploys nothing.
