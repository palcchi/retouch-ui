// Vendored public assets; provenance and licenses: ../docs/asset-credits.md.
// Keep these paths stable for both the host and standalone widget examples.
export const pgAssetBase = '/retouch-ui/assets/playground/';
export const pgAssets = Object.freeze({
  robot: pgAssetBase + 'robot-3d.png',
  avatarWoman: pgAssetBase + 'avatar-woman.png',
  avatarMan: pgAssetBase + 'avatar-man.png',
  avatarPerson: pgAssetBase + 'avatar-person.png',
  headphones: pgAssetBase + 'headphones-3d.png',
  landscape: pgAssetBase + 'weather-landscape.webp',
  audio: pgAssetBase + 'audio-preview.mp3',
  icons: pgAssetBase + 'phosphor-regular.svg'
});
export const pgIconNames = Object.freeze(["airplane-tilt", "arrow-clockwise", "arrow-counter-clockwise", "arrow-left", "arrow-right", "arrow-square-out", "arrow-up-right", "arrows-out-simple", "battery-charging", "book-open", "bookmark-simple", "calendar-blank", "caret-left", "caret-right", "check", "check-circle", "circle", "clock", "cloud", "cloud-rain", "code", "copy", "dots-three", "download-simple", "drop", "eye", "eye-slash", "floppy-disk", "gear", "grid-four", "hand-tap", "headphones", "heart", "info", "lightning", "link-simple", "list", "list-bullets", "magnifying-glass", "map-pin", "microphone", "microphone-slash", "moon", "music-notes", "note-pencil", "palette", "pause", "pencil-simple", "person-simple-walk", "play", "plus", "question", "robot", "selection", "skip-back", "skip-forward", "sliders-horizontal", "sparkle", "speaker-high", "speaker-slash", "squares-four", "stop", "sun", "thermometer", "users-three", "video-camera", "video-camera-slash", "wifi-high", "wind", "x"]);
const available = new Set(pgIconNames);
const escapeAttribute = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
// Icons are decorative. Give the surrounding button/link its accessible name.
// An unknown icon falls back to the same family's question icon.
export function pgIcon(name, className = '') {
  const icon = available.has(name) ? name : 'question';
  const classes = 'pg-icon' + (className ? ' ' + String(className) : '');
  return '<svg class="' + escapeAttribute(classes) + '" viewBox="0 0 256 256" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><use href="' + pgAssets.icons + '#ph-' + icon + '"></use></svg>';
}
