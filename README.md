# Retouch UI

**Good interfaces. Great details.**

A complete interactive UI/UX pattern library and reusable agent skill based on modern minimalism, Swiss hierarchy, thoughtful motion, accessible interaction, and complete product states.

**[Open the live gallery](https://palcchi.github.io/retouch-ui/) · [Design guidelines](https://palcchi.github.io/retouch-ui/#/guide) · [The skill](https://palcchi.github.io/retouch-ui/#/skill)**

## What is included

- **44 working examples across eight disciplines.**
- Preview, exact runnable code, usage guidance, trial steps, accessibility notes, performance notes, and primary references for every example.
- Search, category navigation, saved collection, light/dark themes, reduced-motion preference, real viewport controls, motion speed, restart, clipboard fallback, and standalone HTML downloads.
- A detailed design field guide and semantic token reference.
- A reusable **retouch-ui** skill with seven references, starter tokens, real spring/WAAPI utilities, and an honest source-review helper.
- A GitHub Pages build/deploy workflow with focused source and export regression checks.

The site is static HTML, CSS, and JavaScript. **No runtime dependencies, API keys, external fonts, analytics, or backend are required.**

## Run locally

Requires Node.js 20 or newer. There are no packages to install.

```bash
npm run check
npm test
npm run build
node scripts/serve.mjs --dist --port 4173
```

Open `http://localhost:4173/retouch-ui/`. During source editing, `npm run dev` serves the source files; standalone exports appear after a build and are served with `--dist`.

## Preview responsive layouts

[Open the whole-site viewport preview](https://palcchi.github.io/retouch-ui/preview.html) to inspect the actual gallery at 320, 390, 768, 1024, and 1440 CSS pixels. The selected width constrains an iframe; it does not scale a screenshot.

## Explore the collection

### Foundations — 6

- [Semantic colors](https://palcchi.github.io/retouch-ui/#/example/semantic-colors) — Satu peran warna, konsisten di setiap komponen.
- [Type & hierarchy](https://palcchi.github.io/retouch-ui/#/example/type-scale) — Bangun hierarki yang terasa jelas, bahkan tanpa warna.
- [Spacing & rhythm](https://palcchi.github.io/retouch-ui/#/example/spacing-grid) — Coba kepadatan layout dengan satu skala jarak.
- [Surfaces & depth](https://palcchi.github.io/retouch-ui/#/example/surface-hierarchy) — Bandingkan garis, layer, dan bayangan secukupnya.
- [Icon language](https://palcchi.github.io/retouch-ui/#/example/icon-language) — Ikon konsisten, label jelas, target sentuh cukup.
- [Light, dark, system](https://palcchi.github.io/retouch-ui/#/example/theme-system) — Tema berdasarkan peran, dengan preferensi yang tersimpan.

### Layouts — 6

- [Dashboard shell](https://palcchi.github.io/retouch-ui/#/example/dashboard-shell) — Sidebar adaptif menjaga navigasi tetap dekat tanpa mengorbankan ruang kerja.
- [Editorial rhythm](https://palcchi.github.io/retouch-ui/#/example/editorial-layout) — Hierarki tipografi dan ritme ruang yang bisa disesuaikan tanpa kehilangan keterbacaan.
- [Master & detail](https://palcchi.github.io/retouch-ui/#/example/master-detail) — Pilih item tanpa kehilangan konteks daftar, dengan alur satu panel di layar kecil.
- [Progressive settings](https://palcchi.github.io/retouch-ui/#/example/settings-layout) — Tampilkan pengaturan lanjutan hanya ketika pilihan sebelumnya membuatnya relevan.
- [Product, with focus](https://palcchi.github.io/retouch-ui/#/example/product-layout) — Satu produk, informasi yang mudah dibandingkan, dan aksi utama yang jelas.
- [Thumb-friendly navigation](https://palcchi.github.io/retouch-ui/#/example/mobile-navigation) — Navigasi bawah yang mempertahankan pilihan dan isi antartujuan.

### Components — 8

- [Buttons with a clear job](https://palcchi.github.io/retouch-ui/#/example/button-family) — Hierarki primary, secondary, subtle, danger, dan state proses dalam satu keluarga.
- [Forms that help you finish](https://palcchi.github.io/retouch-ui/#/example/form-fields) — Label, hint, validasi inline, error summary, dan input yang tetap tersimpan.
- [A choice, made clear](https://palcchi.github.io/retouch-ui/#/example/selection-controls) — Checkbox, radio, switch, dan select memakai semantik yang sesuai keputusan.
- [One space, related views](https://palcchi.github.io/retouch-ui/#/example/tabs-segments) — Tab dengan navigasi keyboard, fokus yang benar, dan indikator berpindah.
- [More, when you need it](https://palcchi.github.io/retouch-ui/#/example/disclosure) — Progressive disclosure dengan elemen details native dan hierarki yang tenang.
- [A focused moment](https://palcchi.github.io/retouch-ui/#/example/dialog-sheet) — Dialog dan bottom sheet dengan fokus terkurung, Escape, dan pemulihan fokus.
- [Useful data, less noise](https://palcchi.github.io/retouch-ui/#/example/data-table) — Tabel yang bisa dicari, diurutkan, dipilih, diarsipkan, dan dipulihkan.
- [Find your next action](https://palcchi.github.io/retouch-ui/#/example/command-search) — Command palette lokal dengan pencarian, tombol panah, dan aksi yang benar-benar dijalankan.

### Motion — 8

- [Easing, with intention](https://palcchi.github.io/retouch-ui/#/example/easing-lab) — Bandingkan tiga kurva gerak dengan jarak dan durasi yang sama.
- [The spring playground](https://palcchi.github.io/retouch-ui/#/example/spring-lab) — Ubah stiffness, damping, dan mass pada gerakan pegas yang benar-benar dihitung.
- [Keep the connection](https://palcchi.github.io/retouch-ui/#/example/shared-element) — Objek yang sama berpindah dari daftar ke detail dengan transisi FLIP.
- [A shape that responds](https://palcchi.github.io/retouch-ui/#/example/shape-morph) — Satu bentuk mengubah sudut dan orientasi untuk memperjelas state pilihan.
- [A gentle sequence](https://palcchi.github.io/retouch-ui/#/example/stagger-reveal) — Urutkan kemunculan isi dengan jeda kecil tanpa menunda akses ke konten.
- [Small actions, clear answers](https://palcchi.github.io/retouch-ui/#/example/micro-feedback) — Simpan, sukai, dan salin dengan feedback yang sesuai hasil tindakan.
- [A list you can move](https://palcchi.github.io/retouch-ui/#/example/drag-reorder) — Atur prioritas dengan drag handle atau tombol pindah yang setara.
- [Move between moments](https://palcchi.github.io/retouch-ui/#/example/page-transition) — Navigasi lokal menjaga arah, identitas halaman, dan fokus pengguna.

### States — 5

- [Every state matters](https://palcchi.github.io/retouch-ui/#/example/async-states) — Uji loading, success, empty, dan error sebagai bagian dari satu alur yang utuh.
- [Helpful validation](https://palcchi.github.io/retouch-ui/#/example/validation-recovery) — Jelaskan masalah di dekat input, pertahankan nilai, dan arahkan ke perbaikan.
- [Act, then undo](https://palcchi.github.io/retouch-ui/#/example/optimistic-undo) — Aksi ringan terasa cepat, dengan jalur pembatalan yang jelas dan tanpa batas waktu.
- [Search with a way back](https://palcchi.github.io/retouch-ui/#/example/search-states) — Pencarian mencakup keadaan awal, hasil, tanpa hasil, dan aksi reset.
- [Recover, without starting over](https://palcchi.github.io/retouch-ui/#/example/offline-retry) — Kegagalan koneksi tidak menghapus input; retry melanjutkan aksi yang sama.

### Flows — 4

- [Onboarding, at your pace](https://palcchi.github.io/retouch-ui/#/example/onboarding-flow) — Tiga langkah ringkas dengan validasi, kemampuan kembali, dan ringkasan sebelum selesai.
- [A considered checkout](https://palcchi.github.io/retouch-ui/#/example/checkout-flow) — Review pesanan, ubah pengiriman, dan selesaikan simulasi tanpa pembayaran nyata.
- [Explore without losing your place](https://palcchi.github.io/retouch-ui/#/example/search-detail-flow) — Pencarian dan filter dipertahankan ketika membuka detail lalu kembali.
- [Make it your Moneta](https://palcchi.github.io/retouch-ui/#/example/wallet-customizer) — Kartu datar, gradient tersimpan per kartu, dan sticker galeri yang bisa diposisikan ulang.

### Accessibility — 4

- [Keyboard & focus](https://palcchi.github.io/retouch-ui/#/example/keyboard-focus) — Coba alur fokus tanpa menyentuh mouse.
- [Contrast lab](https://palcchi.github.io/retouch-ui/#/example/contrast-lab) — Ukur pasangan warna dengan perhitungan luminance nyata.
- [Comfortable targets](https://palcchi.github.io/retouch-ui/#/example/target-size-lab) — Bandingkan ukuran glyph dengan area sentuh sebenarnya.
- [Motion, on your terms](https://palcchi.github.io/retouch-ui/#/example/reduced-motion) — Kurangi perjalanan visual sambil mempertahankan feedback.

### Quality — 3

- [A layout that listens](https://palcchi.github.io/retouch-ui/#/example/responsive-lab) — Ubah lebar kontainer sungguhan dan lihat komponen menyesuaikan diri dengan ruang yang tersedia.
- [Measure the movement](https://palcchi.github.io/retouch-ui/#/example/performance-lab) — Amati interval requestAnimationFrame yang benar-benar terjadi selama eksperimen lokal dua detik.
- [A review you can trust](https://palcchi.github.io/retouch-ui/#/example/visual-qa) — Checklist manual yang tersimpan, dengan status jujur dan catatan hasil pemeriksaan.

## Use the skill

The complete package lives in [skills/retouch-ui](skills/retouch-ui). Copy that complete directory into the skills location supported by your agent. Preserve its references, assets, and scripts.

Example prompt:

> Gunakan $retouch-ui untuk membangun dashboard ini. Pertahankan identitas produk, jelaskan hierarchy dan layout, lengkapi loading/empty/error/success, tambahkan motion yang punya tujuan, lalu periksa mobile, keyboard, dan reduced motion.

The repository's visibility follows its owner's settings. Authenticated GitHub access may be needed to clone it. The published site also exposes the authored skill files individually.

### Skill structure

- [SKILL.md](skills/retouch-ui/SKILL.md): workflow, decisions, completion criteria.
- [references](skills/retouch-ui/references): foundations, layouts/components, motion, accessibility, states/flows, performance/QA, and 44 example links.
- [tokens.css](skills/retouch-ui/assets/tokens.css): adaptable semantic tokens.
- [motion.js](skills/retouch-ui/assets/motion.js): cancellable physical spring and motion helpers.
- [audit_source.py](skills/retouch-ui/scripts/audit_source.py): lightweight source inspection; **not** a rendered accessibility audit or certification.

## Project structure

```text
src/
  app.js             Navigation, catalog, preferences, example pages
  content.js         Skill, tokens, and design field guide
  runtime.js         Shared example runtime and standalone exporter
  styles.css         Responsive light/dark gallery interface
  demos/             Eight category modules
skills/retouch-ui/   Reusable agent skill
scripts/            Dependency-free check, build, and local server
tests/              Focused export and catalog regression checks
.github/workflows/  GitHub Pages build and deployment
```

Every demo has self-contained HTML, CSS, and a setup function. The setup is serialized with the same shared runtime into both the live preview and the exported standalone HTML. Its code must not close over module variables. See [DEVELOPMENT.md](DEVELOPMENT.md) for the authoring contract.

## Publish to GitHub Pages

The workflow checks the source, runs tests, builds `dist/`, and uploads only that directory. GitHub Pages must use **GitHub Actions** as its publishing source. Pushes to `main` publish automatically; pull requests run the build checks without publishing. Hash routing and relative assets work below the `/retouch-ui/` project prefix.

## Scope and honest limitations

- Forms, checkout, onboarding, network failures, and offline scenarios are **local examples**, not connected accounts, payments, or production APIs.
- Preferences, favorites, and wallet customizations use localStorage. They are device/browser-local, with failure feedback when storage is unavailable.
- The Moneta example supports up to three flat cards and one sticker per card. Images are validated and downsampled; upload limit is 4 MB. Plain-background removal is a color-key operation, **not AI photographic segmentation**.
- The contrast lab checks solid sRGB color pairs. It does not certify a whole interface.
- The performance lab measures local animation-frame intervals. It does not claim field Core Web Vitals, Lighthouse scores, or a universal frame rate.
- The visual QA checklist records a user's manual review. Its export explicitly says an automated audit was not performed.
- Browser APIs are progressively enhanced where applicable. Desktop and mobile assistive-technology combinations still need product-specific testing.

## References

- [WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/)
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/)
- [Target Size Minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)
- [Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements)
- [MDN Reduced Motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion)
- [MDN View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API)
- [Animation Performance](https://web.dev/articles/animations-guide)
- [Web Vitals](https://web.dev/articles/vitals)

Visual choices and timing defaults in Retouch UI are project decisions, not universal standards.
