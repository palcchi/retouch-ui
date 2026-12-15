# Playground asset credits

The current pattern Playground uses Pip, an original CSS/HTML circle with two capsule eyes, and original HTML/CSS/SVG study geometry. Utility icons use licensed Phosphor symbols. Pip does not use a public mascot image. The earlier app examples retain the locally vendored public assets listed below, with their original provenance and license notices.

Sources and license statements were checked on **December 13, 2026**. The complete machine-readable inventory, per-file SHA-256 hashes, source blob hashes, and individual icon source URLs are in [the asset manifest](../assets/playground/manifest.json).

## Files and authors

All public paths begin with `/retouch-ui/assets/playground/`.

| Local file | Creator and original source | Format and size | Reuse license |
| --- | --- | --- | --- |
| `robot-3d.png` | Microsoft Corporation — [Fluent Emoji Robot](https://github.com/microsoft/fluentui-emoji/blob/main/assets/Robot/3D/robot_3d.png) | 256 × 256 transparent PNG; 43,362 bytes | [MIT](https://github.com/microsoft/fluentui-emoji/blob/main/LICENSE) |
| `avatar-woman.png` | Microsoft Corporation — [Fluent Emoji Woman, Medium-Light](https://github.com/microsoft/fluentui-emoji/blob/main/assets/Woman/Medium-Light/3D/woman_3d_medium-light.png) | 256 × 256 transparent PNG; 44,219 bytes | [MIT](https://github.com/microsoft/fluentui-emoji/blob/main/LICENSE) |
| `avatar-man.png` | Microsoft Corporation — [Fluent Emoji Man, Medium](https://github.com/microsoft/fluentui-emoji/blob/main/assets/Man/Medium/3D/man_3d_medium.png) | 256 × 256 transparent PNG; 39,017 bytes | [MIT](https://github.com/microsoft/fluentui-emoji/blob/main/LICENSE) |
| `avatar-person.png` | Microsoft Corporation — [Fluent Emoji Person, Medium-Dark](https://github.com/microsoft/fluentui-emoji/blob/main/assets/Person/Medium-Dark/3D/person_3d_medium-dark.png) | 256 × 256 transparent PNG; 40,106 bytes | [MIT](https://github.com/microsoft/fluentui-emoji/blob/main/LICENSE) |
| `headphones-3d.png` | Microsoft Corporation — [Fluent Emoji Headphone](https://github.com/microsoft/fluentui-emoji/blob/main/assets/Headphone/3D/headphone_3d.png) | 256 × 256 transparent PNG; 27,986 bytes | [MIT](https://github.com/microsoft/fluentui-emoji/blob/main/LICENSE) |
| `weather-landscape.webp` | [Simon Joseph (@bumpyshot)](https://unsplash.com/@bumpyshot) — [A quiet morning in the French Alpes](https://unsplash.com/photos/a-mountain-range-with-a-lake-in-the-foreground-cNdZ4S5O8A4) | 800 × 600 WebP; 60,042 bytes | [Unsplash License](https://unsplash.com/license) |
| `audio-preview.mp3` | Samplelib project — [sample music collection](https://samplelib.com/sample-mp3.html), [original 10-second MP3](https://samplelib.com/mp3/sample-10s.mp3) | MP3; 10.031 seconds; 44.1 kHz stereo; 128 kbps; 160,958 bytes | [Samplelib unrestricted sample-use statement](https://samplelib.com/license.html) |
| `phosphor-regular.svg` | [Phosphor Icons](https://phosphoricons.com/), created by Helena Zhang and Tobias Fried — [core package](https://github.com/phosphor-icons/core) | 70 regular-weight symbols; 256 × 256 viewBox; 28,984 bytes | [MIT](https://github.com/phosphor-icons/core/blob/main/LICENSE) |

The eight media files total **444,674 bytes**. Every raster image is below 100 KB, the audio is below 300 KB, and no external media host is needed at playback time.

## Modifications and attribution

### Fluent Emoji

The five PNGs retain their original bytes, dimensions, transparency, colors, and artwork. Only their local filenames changed. The Robot is retained as a legacy guide asset and is not the current Pip mascot. The other characters remain example avatars in the Library. The Headphone is a generic music-widget image, not an album cover.

The MIT copyright and permission notice is retained in [Fluent-Emoji-MIT.txt](../licenses/Fluent-Emoji-MIT.txt). Preserve that notice when redistributing these assets. The collection name identifies the source; it does not identify the example interface as a Microsoft product.

### Landscape photograph

The selected photo's own page identifies it as free under the Unsplash License. The license permits copying, modification, distribution, and commercial and noncommercial use. Attribution is appreciated rather than required. It excludes compiling a competing image service, and its summary also prohibits selling an image without significant modification.

Retouch UI retains the credit **Photo by Simon Joseph on Unsplash**. A provenance notice is included in [Unsplash-notice.txt](../licenses/Unsplash-notice.txt).

The vendored image was requested from [Unsplash's image CDN](https://images.unsplash.com/photo-1635589848389-162d8f9c3b83?fit=crop&w=800&h=600&fm=webp&q=78) with crop/resize to 800 × 600, WebP encoding, and quality 78. No recoloring, compositing, added illustration, or generative editing was applied. A widget may use CSS `object-fit` or a background crop without altering the stored asset.

### Audio preview

Samplelib's license page permits unrestricted use and modification of its downloaded sample files and states that the audio and video were created specifically for the project. Its MP3 collection page identifies the sample music as having no license restrictions. No individual composer or attribution condition is listed.

The MP3 is the original, unmodified 10-second sample. No trimming, transcoding, synthetic audio, or third-party song was substituted. Retain the voluntary label **Samplelib demo melody** and [Samplelib-notice.txt](../licenses/Samplelib-notice.txt). Use the media element's actual duration and current time. The preview should play only after an explicit user action.

### Phosphor icons

The selected SVGs came from **`@phosphor-icons/core@2.1.1`**, acquired from the [official npm package archive](https://registry.npmjs.org/@phosphor-icons/core/-/core-2.1.1.tgz). Each original regular-weight SVG's inner markup is placed in a `<symbol>` wrapper with its original viewBox. Path geometry is unchanged. Symbol IDs use the prefix `ph-`.

The full MIT copyright and permission notice is retained in [Phosphor-Icons-MIT.txt](../licenses/Phosphor-Icons-MIT.txt). Each selected icon's original GitHub file URL and source SHA-256 appear under `symbols` in the asset manifest.

The subset includes:

`airplane-tilt`, `arrow-clockwise`, `arrow-counter-clockwise`, `arrow-left`, `arrow-right`, `arrow-square-out`, `arrow-up-right`, `arrows-out-simple`, `battery-charging`, `book-open`, `bookmark-simple`, `calendar-blank`, `caret-left`, `caret-right`, `check`, `check-circle`, `circle`, `clock`, `cloud`, `cloud-rain`, `code`, `copy`, `dots-three`, `download-simple`, `drop`, `eye`, `eye-slash`, `floppy-disk`, `gear`, `grid-four`, `hand-tap`, `headphones`, `heart`, `info`, `lightning`, `link-simple`, `list`, `list-bullets`, `magnifying-glass`, `map-pin`, `microphone`, `microphone-slash`, `moon`, `music-notes`, `note-pencil`, `palette`, `pause`, `pencil-simple`, `person-simple-walk`, `play`, `plus`, `question`, `robot`, `selection`, `skip-back`, `skip-forward`, `sliders-horizontal`, `sparkle`, `speaker-high`, `speaker-slash`, `squares-four`, `stop`, `sun`, `thermometer`, `users-three`, `video-camera`, `video-camera-slash`, `wifi-high`, `wind`, and `x`.

## Integration contract

[src/playground-assets.js](../src/playground-assets.js) exports:

- `pgAssetBase`: the stable public asset directory.
- `pgAssets`: URLs for `robot`, `avatarWoman`, `avatarMan`, `avatarPerson`, `headphones`, `landscape`, `audio`, and `icons`.
- `pgIconNames`: the available Phosphor symbol names.
- `pgIcon(name, className = '')`: decorative SVG markup using the local sprite. Unknown names fall back to `question`; class names are escaped.

```js
import {pgIcon, pgAssets} from './playground-assets.js';

const playButton = `<button type="button" aria-label="Play sample">
  ${pgIcon('play')}
</button>`;
const avatar = `<img src="${pgAssets.avatarWoman}" alt=""
  width="40" height="40" loading="lazy" decoding="async">`;
```

Give icon-only controls an accessible name on the button or link. Use empty image alt text when nearby text already identifies an example participant. Provide descriptive alt text when a photo itself conveys necessary information. The helper has no runtime package dependency and does not download icon code.

## Official design references

These sources inform the playground's interaction patterns. They are reference material, not additional installed libraries or copied artwork.

| Reference | What it informs |
| --- | --- |
| [Magic UI — Bento Grid](https://magicui.design/docs/components/bento-grid) | A composition of distinct cards with focused content, actions, and responsive spans. |
| [Motion — Layout animation](https://motion.dev/docs/react-layout-animations) | Continuity between collapsed and expanded elements, return transitions, and the practical limits of layout animation. |
| [Driver.js — Basic Usage](https://driverjs.com/docs/basic-usage) | Short tours tied to visible elements, single highlights, and hints that leave the interface usable. |
| [Intro.js — Tour Hello World](https://introjs.com/docs/tour/examples/hello-world) | Concise step titles and descriptions attached to specific controls. |

## Stack logos

The Supported stacks and Get component views use monochrome [Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/tree/16.41.0) artwork from its CC0 collection. Logos identify compatible source targets. Each mark remains subject to its owner’s trademark terms.

## Field Notes audio

Field Notes is an original synthesized track created for the Retouch UI Audio player. It is released with the repository’s original material under the Retouch UI Attribution License 1.0. The player also retains the separately credited Samplelib track.

## Vintage camera studies

[Vintage Video Camera](https://polyhaven.com/a/vintage_video_camera) is by James Ray Cock and Jenelle van Heerden, distributed by Poly Haven under [CC0](https://polyhaven.com/license). The catalogue, deck, composition study, and standalone files credit the source.

- [camera-images.js](../src/demos/camera-images.js) contains four resized WebP stills from the asset's preview and front, side, and top renders.
- [camera-mesh.js](../src/demos/camera-mesh.js) contains quantized positions, normals, and UVs, original triangle indices, and a reduced WebP diffuse texture from the 1K glTF package. It retains the two original mesh groups. The sample viewer supplies its own simplified lighting and opaque lens finish.
- The published studies render these embedded derivatives without requesting assets from the source site.

## Certificate verification QR

[QR Code Generator for JavaScript](https://github.com/kazuhikoarase/qrcode-generator/tree/js2.0.4) by Kazuhiko Arase, release js2.0.4, is vendored unmodified in `src/vendor/qrcode.js` (upstream blob `444522524987df3a4e37c2a5150dc5c8a052bd44`). Its full MIT notice is in `licenses/QRCode-Generator-MIT.txt`. QR encoding runs locally when the certificate is displayed. It does not send the certificate ID to a third-party QR service.
