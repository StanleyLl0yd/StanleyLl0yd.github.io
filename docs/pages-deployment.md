# GitHub Pages deployment

The built-in branch-publishing workflow uses an older upload-artifact action that emits a Node.js 20 deprecation warning. The repository-controlled workflow uses immutable, verified releases of checkout, upload-pages-artifact (including its pinned Node.js 24 upload-artifact dependency), and deploy-pages.

## One-time migration

1. Merge the reviewed workflow after required checks and its read-only build/artifact job succeed.
2. In repository Settings → Pages → Build and deployment → Source, select GitHub Actions. Keep the existing HTTPS settings and github-pages environment branch restrictions.
3. In Actions → Deploy GitHub Pages, run the workflow on main.
4. Confirm the deployment succeeds and inspect the build annotations. Verify the homepage, EN/RU entry points, sitemap, robots.txt, Google verification file, and /.well-known/security.txt over HTTPS.

The current branch deployment remains active until the source setting is changed. The new workflow reads the publishing mode and skips the deployment job while the mode is legacy. Thereafter, each push to main triggers deployment. To roll back, change Source back to Deploy from a branch, main, / (root).

## Security

The build job has read-only repository and Pages permissions, checks out without persistent credentials, runs the existing security and site audits, and stages tracked files only. The official artifact action includes the existing hidden public files (.nojekyll and .well-known/security.txt) and excludes .git and .github. No site content or URLs are changed.

Only the isolated deploy job gets Pages write and OIDC token permissions. It runs only for main, after a successful build, and only with GitHub Actions configured as the Pages source. Pull requests cannot deploy. The github-pages environment continues to enforce deployment rules. No repository write permission, external runtime dependency, or credential is added.

## Live SEO smoke check

After successful deployment, a separate read-only job fetches the public `sitemap.xml` and `robots.txt` over HTTPS, requires HTTP 200, and compares their bytes with the deployed revision. Bounded retries accommodate CDN propagation. The job reports publication failures without changing site content or using credentials for public requests. It does not execute on pull requests or imply that Googlebot has fetched or indexed the site.
