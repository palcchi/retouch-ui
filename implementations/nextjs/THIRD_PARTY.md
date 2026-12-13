# Third-party inventory · Next.js

The original Retouch UI components use the custom [project license](LICENSE). Dependencies and fonts retain their own terms. A **Built with Retouch UI** credit does not replace those notices.

## Full notices and provenance

[THIRD-PARTY-NOTICES.txt](licenses/THIRD-PARTY-NOTICES.txt) retains complete license, copyright, and third-party notice files from installed packages. Each file’s contents are byte-for-byte copies; separating headers identify the source. [inventory.json](licenses/inventory.json) records versions, source paths, byte offsets, lengths, and SHA-256 hashes. Geist remains covered by [Geist.txt](licenses/Geist.txt), supplied with the embedded font.

## Runtime, emitted helpers, and stylesheet sources

These packages supply the framework runtime, supporting code, generated styles, or emitted helpers. Inclusion does not mean that an entire npm package is shipped. Vite is chiefly a build tool, but its generated module-preload helper is also covered. Tailwind supplies CSS source and compiler tooling.

| Package | Installed version | Declared license | Full notice |
| --- | --- | --- | --- |
| `@swc/helpers` | 0.5.24 | Apache-2.0 | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `next` | 16.5.1 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `react` | 19.3.1 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `react-dom` | 19.3.1 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `scheduler` | 0.28.0 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `styled-jsx` | 5.1.6 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `core-js` | 3.38.1 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |

## Build and development inventory

These entries support compilation, type checking, local development, server machinery, or optional platform tools. Their package source and native binaries are not copied into the starter or static preview merely because they are installed. Full supplied notices are retained as an additional record; this list does not claim every package below runs in the browser.

| Package | Installed version | Declared license | Full notice |
| --- | --- | --- | --- |
| `@img/colour` | 1.1.0 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@img/sharp-libvips-linux-x64` | 1.3.5 | LGPL-3.0-or-later | Metadata only; see below |
| `@img/sharp-linux-x64` | 0.35.6 | Apache-2.0 | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@next/env` | 16.5.1 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@next/safe-image-optimization` | 0.0.5 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@next/safe-image-optimization-linux-x64-gnu` | 0.0.5 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@next/swc-linux-x64-gnu` | 16.5.1 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@types/node` | 22.20.8 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@types/react` | 19.3.3 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@types/react-dom` | 19.3.0 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `baseline-browser-mapping` | 2.11.44 | Apache-2.0 | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `caniuse-lite` | 1.0.30001833 | CC-BY-4.0 | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `client-only` | 0.0.1 | MIT | Metadata only; see below |
| `csstype` | 3.2.4 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `detect-libc` | 2.1.2 | Apache-2.0 | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `nanoid` | 3.3.20 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `picocolors` | 1.1.1 | ISC | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `postcss` | 8.5.23 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `semver` | 7.8.6 | ISC | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `sharp` | 0.35.6 | Apache-2.0 | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `source-map-js` | 1.3.0 | BSD-3-Clause | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `typescript` | 5.9.3 | Apache-2.0 | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `undici-types` | 6.21.0 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |

### Packages without a separate notice file

These installed distributions declare a license in metadata but supply no standalone license text. No replacement wording or copyright holder has been invented. They are build/platform dependencies, or the empty `client-only` marker; their code/binaries are not copied into these static previews or source archives. Their metadata and upstream project links are recorded in the inventory. If redistributing these packages or native binaries themselves, obtain and retain their applicable full notices and source obligations.

- `@img/sharp-libvips-linux-x64@1.3.5` — LGPL-3.0-or-later
- `client-only@0.0.1` — MIT

## Next.js vendored libraries and legacy polyfill

Next.js ships its own React, React DOM, scheduler, React Server Components client, process support, and additional compiled libraries. The 130 complete installed vendored notice files are retained, including client, build, server, and development notices. This deliberately broad set is not a claim that every vendored library appears in every page. Exact paths under `next/dist/compiled/` are listed in the inventory.

The shipped legacy browser polyfill identifies **core-js 3.38.1**. Its full MIT license is copied from that exact npm archive because the installed Next package embeds the code without a separate full core-js license file. A minified source link alone was not substituted for the license. No core-js application code was added by this audit.

## Distribution and dependency updates

Keep this file, the entire `licenses/` directory, the project `LICENSE`, and `NOTICE` with the starter and published implementation. Installed dependency packages retain their upstream terms. Native libraries used only during tooling are not added to the static website by this notice inventory. Refresh the notices when changing versions, bundling new modules, or redistributing platform binaries. Third-party rights are not replaced by the Retouch UI license.
