# Search indexing — manual owner actions

The website deliberately does not embed analytics, webmaster SDKs or tracking scripts. Search-engine ownership and sitemap submission are external administrative actions.

## Google Search Console

1. Add `https://stanleyll0yd.github.io/` as an appropriate Search Console property.
2. Complete the ownership method offered for the property type without adding runtime tracking code to the site.
3. Submit `https://stanleyll0yd.github.io/sitemap.xml`.
4. After a localized `/en/` and `/ru/` migration is deployed, inspect representative pages and confirm canonical/hreflang interpretation.

## Bing Webmaster Tools

1. Add and verify `https://stanleyll0yd.github.io/` (or import the verified Google Search Console property).
2. Submit `https://stanleyll0yd.github.io/sitemap.xml`.
3. Check crawl diagnostics and indexed URLs.

## Yandex Webmaster

1. Add `https://stanleyll0yd.github.io/` in Yandex Webmaster.
2. Complete site verification without adding analytics or advertising SDKs.
3. Submit `https://stanleyll0yd.github.io/sitemap.xml`.
4. Review indexing diagnostics after material sitemap or localization changes.

## Post-deployment verification

- Check the sitemap and robots.txt over HTTPS, and verify that canonical pages return HTTP 200.
- The complete bilingual catalog contains 69 canonical URLs: the root and 34 EN/RU route pairs.
- Inspect both languages of the homepage and representative released, development, research and tool pages. Check user-declared and search-engine-selected canonicals.
- Monitor indexing coverage, impressions and clicks by page and language. Sitemap submission does not guarantee indexing or rankings.
- Keep existing playable application URLs intact when adding links to portfolio product pages.

## What not to add

Do not add Google Analytics, Yandex Metrica, tracking pixels, cookie banners, remote JavaScript or tag-manager code merely for indexing. Search Console and Yandex Webmaster do not require on-site analytics to submit a sitemap.
