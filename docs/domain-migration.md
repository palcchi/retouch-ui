# Custom domain asset migration

Retouch UI is hosted at https://retouch.valliant.works/ using GitHub Pages.

- Host icons resolve relative to the JavaScript module, including when served under a repository subpath.
- The shared specimen renderer normalizes historical asset references in markup, CSS, and serialized demo setup functions. Hosted standalone examples use relative asset URLs; downloaded standalone HTML uses the public custom domain. Attribution and media provenance remain unchanged.
- Next.js static builds target /implementations/nextjs by default. To build specifically for a repository subpath, set RETOUCH_SITE_BASE_PATH=/retouch-ui.
- Build revision hashing includes the shared asset inventory and build configuration.
- Source and CI checks do not replace real browser checks of network requests, SVG fragments, decoded images, audio playback, framework navigation, and Google login.

Regression: npm run check; npm test; npm run build.
