# Deployment boundary

This branch is for review only. No deployment integration, secrets, production URL, DNS change or automatic publishing workflow is configured. Keep `noindex,nofollow` in HTML and the disallow rule in robots.txt. Both are crawler guidance and provide no confidentiality.

The local static build uses `npm ci` and `npm run build`, producing `dist/`. There is no server-side state. Serve the output over HTTP for review. Current hash routes work on a root-hosted static build. Unknown fragments recover in the client and do not produce an HTTP 404.

Cloudflare Pages is a provisional candidate. Before setup, verify the current [Pages build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/), supported Node runtime, preview visibility, security headers, redirect rules and 404 behavior. Obtain explicit owner authorization before connecting hosting or deploying anything. Avoid automatic public previews.

At release, verify direct URLs, canonical host, social cards, sitemap, structured data, contact links and résumé. Review a restrictive same-origin content security policy and other response headers on the chosen host. Remove crawler restrictions and revise their build check only for an approved public release. Validate real responses and rehearse rollback to a previously reviewed build.
