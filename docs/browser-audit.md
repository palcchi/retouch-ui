# Browser verification

The browser audit workflow builds the actual static site and tests it in Chromium. It visits each standalone example at 390 and 1280 CSS pixels, plus the library, course, playground, and five web framework previews. The shell is checked at 320, 390, 768, 1024 and 1440 CSS pixels. Selected pages also run in dark mode. Third-party requests are intentionally blocked in this fixture so the report cannot claim real Google sign-in.

The artifact contains screenshots, local request failures, initialization errors, broken image candidates, and horizontal overflow candidates. Review each overflow in context: a deliberate scrollable specimen is not necessarily an accessibility failure. Screenshot generation is not the same as a human visual review. Real mobile devices, VoiceOver/TalkBack, physical touch, network performance and authorized Google login need separate checks.

Run locally after installing Playwright and its browser, then serving dist:
`RETOUCH_PLAYWRIGHT=/absolute/path/to/playwright/index.mjs node scripts/browser-audit.mjs`
