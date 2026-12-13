# Third-party inventory · React + TypeScript + Tailwind CSS

The original Retouch UI components use the custom [project license](LICENSE). Dependencies and fonts retain their own terms. A **Built with Retouch UI** credit does not replace those notices.

## Full notices and provenance

[THIRD-PARTY-NOTICES.txt](licenses/THIRD-PARTY-NOTICES.txt) retains complete license, copyright, and third-party notice files from installed packages. Each file’s contents are byte-for-byte copies; separating headers identify the source. [inventory.json](licenses/inventory.json) records versions, source paths, byte offsets, lengths, and SHA-256 hashes. Geist remains covered by [Geist.txt](licenses/Geist.txt), supplied with the embedded font.

## Runtime, emitted helpers, and stylesheet sources

These packages supply the framework runtime, supporting code, generated styles, or emitted helpers. Inclusion does not mean that an entire npm package is shipped. Vite is chiefly a build tool, but its generated module-preload helper is also covered. Tailwind supplies CSS source and compiler tooling.

| Package | Installed version | Declared license | Full notice |
| --- | --- | --- | --- |
| `react` | 19.3.1 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `react-dom` | 19.3.1 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `scheduler` | 0.28.0 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `tailwindcss` | 4.3.5 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `vite` | 8.4.2 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |

## Build and development inventory

These entries support compilation, type checking, local development, server machinery, or optional platform tools. Their package source and native binaries are not copied into the starter or static preview merely because they are installed. Full supplied notices are retained as an additional record; this list does not claim every package below runs in the browser.

| Package | Installed version | Declared license | Full notice |
| --- | --- | --- | --- |
| `@emnapi/core` | 1.11.3 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@emnapi/runtime` | 1.11.3 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@emnapi/wasi-threads` | 1.2.3 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@jridgewell/gen-mapping` | 0.3.13 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@jridgewell/remapping` | 2.3.5 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@jridgewell/resolve-uri` | 3.1.3 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@jridgewell/sourcemap-codec` | 1.6.0 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@jridgewell/trace-mapping` | 0.3.31 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@napi-rs/wasm-runtime` | 1.2.2 | MIT | Metadata only; see below |
| `@oxc-project/types` | 0.161.0 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@rolldown/binding-linux-x64-gnu` | 1.4.0 | MIT | Metadata only; see below |
| `@rolldown/pluginutils` | 1.1.2 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@tailwindcss/node` | 4.3.5 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@tailwindcss/oxide` | 4.3.5 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@tailwindcss/oxide-linux-x64-gnu` | 4.3.5 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@tailwindcss/oxide-wasm32-wasi` | 4.3.5 | MIT | Metadata only; see below |
| `@tailwindcss/vite` | 4.3.5 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@tybys/wasm-util` | 0.10.3 | MIT | Metadata only; see below |
| `@types/node` | 22.20.8 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@types/react` | 19.3.3 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `@types/react-dom` | 19.3.0 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `csstype` | 3.2.4 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `detect-libc` | 2.1.2 | Apache-2.0 | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `enhanced-resolve` | 5.27.2 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `fdir` | 6.5.0 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `graceful-fs` | 4.2.12 | BlueOak-1.0.0 | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `jiti` | 2.7.0 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `lightningcss` | 1.33.0 | MPL-2.0 | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `lightningcss-linux-x64-gnu` | 1.33.0 | MPL-2.0 | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `magic-string` | 1.4.5 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `nanoid` | 3.3.20 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `picocolors` | 1.1.1 | ISC | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `picomatch` | 4.0.7 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `postcss` | 8.5.35 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `rolldown` | 1.4.0 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `source-map-js` | 1.3.0 | BSD-3-Clause | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `tapable` | 2.3.6 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `tinyglobby` | 0.2.17 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `tslib` | 2.8.1 | 0BSD | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `typescript` | 5.9.3 | Apache-2.0 | [Included](licenses/THIRD-PARTY-NOTICES.txt) |
| `undici-types` | 6.21.0 | MIT | [Included](licenses/THIRD-PARTY-NOTICES.txt) |

### Packages without a separate notice file

These installed distributions declare a license in metadata but supply no standalone license text. No replacement wording or copyright holder has been invented. They are build/platform dependencies, or the empty `client-only` marker; their code/binaries are not copied into these static previews or source archives. Their metadata and upstream project links are recorded in the inventory. If redistributing these packages or native binaries themselves, obtain and retain their applicable full notices and source obligations.

- `@napi-rs/wasm-runtime@1.2.2` — MIT
- `@rolldown/binding-linux-x64-gnu@1.4.0` — MIT
- `@tailwindcss/oxide-wasm32-wasi@4.3.5` — MIT
- `@tybys/wasm-util@0.10.3` — MIT

## Distribution and dependency updates

Keep this file, the entire `licenses/` directory, the project `LICENSE`, and `NOTICE` with the starter and published implementation. Installed dependency packages retain their upstream terms. Native libraries used only during tooling are not added to the static website by this notice inventory. Refresh the notices when changing versions, bundling new modules, or redistributing platform binaries. Third-party rights are not replaced by the Retouch UI license.
