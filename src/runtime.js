/** Shared runtime is embedded in exported examples; no hidden dependencies. */
export function demoRuntime() {
  window.$ = (selector) => document.querySelector(selector);
  window.$$ = (selector) => Array.from(document.querySelectorAll(selector));
  window.compact = document.documentElement.dataset.compact === 'true';
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  window.motionAllowed = () => document.documentElement.dataset.motion !== 'reduce' && !preference.matches;
  window.scaledDuration = (ms) => motionAllowed() ? ms / (Number(document.documentElement.dataset.speed) || 1) : 0;
  window.announce = (message) => { const target = $('#demo-announcement'); if (target) { target.textContent = ''; requestAnimationFrame(() => { target.textContent = message; }); } };
  window.safeStore = {
    get(key, fallback) { try { const raw = localStorage.getItem(`retouch.example.${key}`); return raw === null ? fallback : JSON.parse(raw); } catch { return fallback; } },
    set(key, value) { try { localStorage.setItem(`retouch.example.${key}`, JSON.stringify(value)); return true; } catch { announce('Penyimpanan tidak tersedia. Perubahan hanya berlaku selama halaman terbuka.'); return false; } }
  };
  const animations = new Set();
  window.animate = (element, keyframes, options = {}) => {
    if (!element?.animate) return null;
    const config = typeof options === 'number' ? { duration: options } : {...options};
    const animation = element.animate(keyframes, {...config, duration: scaledDuration(config.duration ?? 220), delay: scaledDuration(config.delay ?? 0)});
    animations.add(animation);
    animation.finished.then(() => animations.delete(animation)).catch(() => animations.delete(animation));
    return animation;
  };
  const springs = new Set();
  window.spring = ({from = 0, to = 1, stiffness = 260, damping = 24, mass = 1, onUpdate = () => {}, onComplete = () => {}} = {}) => {
    let position = from, velocity = 0, frame = 0, last = 0, elapsed = 0, cancelled = false;
    const finish = () => { if (cancelled) return; onUpdate(to); onComplete(); springs.delete(cancel); };
    const cancel = () => { cancelled = true; cancelAnimationFrame(frame); springs.delete(cancel); };
    if (!motionAllowed()) { finish(); return cancel; }
    stiffness = Math.max(1, stiffness); damping = Math.max(0.1, damping); mass = Math.max(0.05, mass);
    function step(now) {
      if (cancelled) return;
      if (!motionAllowed()) { finish(); return; }
      const dt = Math.min((now - (last || now)) / 1000, 0.032) * (Number(document.documentElement.dataset.speed) || 1);
      last = now; elapsed += dt;
      const subdivisions = Math.max(1, Math.ceil(dt / 0.004));
      const h = dt / subdivisions;
      for (let index = 0; index < subdivisions; index++) {
        velocity += (-stiffness * (position - to) - damping * velocity) / mass * h;
        position += velocity * h;
      }
      onUpdate(position);
      if ((Math.abs(position - to) < 0.001 && Math.abs(velocity) < 0.001) || elapsed > 12) finish();
      else frame = requestAnimationFrame(step);
    }
    springs.add(cancel); frame = requestAnimationFrame(step); return cancel;
  };
  preference.addEventListener('change', () => { if (!motionAllowed()) for (const animation of animations) { try { animation.finish(); } catch { animation.cancel(); } } });
  addEventListener('pagehide', () => { for (const cancel of [...springs]) cancel(); for (const animation of animations) animation.cancel(); });
  addEventListener('message', (event) => {
    if (event.source !== parent || event.data?.type !== 'retouch-settings') return;
    const {theme, motion, speed} = event.data;
    if (theme === 'dark' || theme === 'light') document.documentElement.dataset.theme = theme;
    if (motion === 'reduce' || motion === 'system') document.documentElement.dataset.motion = motion;
    if ([0.5,1,1.5,2].includes(Number(speed))) document.documentElement.dataset.speed = speed;
    if (!motionAllowed()) for (const animation of animations) { try { animation.finish(); } catch { animation.cancel(); } }
  });
}

export const demoBaseCSS = `
:root{--bg:#f5f6f3;--surface:#fff;--surface-2:#edf0e9;--ink:#202b26;--muted:#606b64;--line:#dce2d9;--accent:#245c43;--accent-soft:#e1efd6;--danger:#b83438;--radius:14px;color-scheme:light;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:14px}
:root[data-theme="dark"]{--bg:#17201c;--surface:#202d26;--surface-2:#2a382f;--ink:#edf2e9;--muted:#a7b5a8;--line:#3d4d40;--accent:#b8e294;--accent-soft:#30472e;--danger:#ff9d9d;color-scheme:dark}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);line-height:1.5;min-height:100vh;display:grid;align-items:center}#demo-root{width:100%;max-width:1000px;margin:auto;padding:28px}button,input,select,textarea{font:inherit;color:inherit}button,a,input,select,textarea{touch-action:manipulation}button{cursor:pointer}button:disabled{cursor:not-allowed;opacity:.5}button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible,[tabindex]:focus-visible{outline:3px solid var(--accent);outline-offset:4px}button{border:1px solid var(--line);background:var(--surface);border-radius:9px;padding:9px 14px;min-height:42px}input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]),select,textarea{background:var(--surface);border:1px solid var(--line);border-radius:9px;padding:10px 12px;min-height:44px;max-width:100%}input[type="range"]{max-width:100%;accent-color:var(--accent)}input[type="checkbox"],input[type="radio"]{accent-color:var(--accent);width:18px;height:18px}input[type="color"]{min-width:44px;min-height:44px;padding:3px;border:1px solid var(--line);background:var(--surface);border-radius:8px}label{font-size:13px;font-weight:550}h1,h2,h3,p{margin-top:0}h1{font-size:32px;line-height:1.12;letter-spacing:-1px}h2{font-size:24px;line-height:1.2;letter-spacing:-.7px}h3{font-size:16px;letter-spacing:-.2px}p{margin-bottom:12px}a{color:var(--accent)}svg{max-width:100%}img{max-width:100%;display:block}fieldset{min-width:0;border:1px solid var(--line);border-radius:12px;padding:14px}legend{padding:0 6px}.btn{display:inline-flex;gap:8px;align-items:center;justify-content:center;text-decoration:none;font-size:13px;font-weight:600;min-height:44px}.btn-primary{background:var(--accent);border-color:var(--accent);color:var(--surface)}[data-theme="dark"] .btn-primary{color:#17301e}.btn-small{padding:7px 10px;min-height:36px;font-size:12px}.row{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.stack{display:grid;gap:16px}.panel{padding:22px;border:1px solid var(--line);background:var(--surface);border-radius:var(--radius)}.muted{color:var(--muted);font-size:12px}.eyebrow{font-size:10px;font-weight:650;letter-spacing:1.8px;text-transform:uppercase;color:var(--muted)}.tag{display:inline-flex;align-items:center;padding:4px 9px;border-radius:5px;background:var(--surface-2);font-size:10px;font-weight:600}.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}output{font-variant-numeric:tabular-nums}dialog{color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:18px;max-width:calc(100vw - 32px);box-shadow:0 24px 80px #0003}dialog::backdrop{background:#14241b66}table{border-collapse:collapse;width:100%}th,td{text-align:left;padding:10px;border-bottom:1px solid var(--line)}[hidden]{display:none!important}[data-compact="true"]{font-size:12px;overflow:hidden}[data-compact="true"] #demo-root{padding:20px}[data-compact="true"] body{align-items:start;height:100vh;overflow:hidden}[data-compact="true"] .panel{padding:16px}[data-compact="true"] h1{font-size:25px}[data-compact="true"] h2{font-size:21px}[data-motion="reduce"] *,[data-motion="reduce"] *::before,[data-motion="reduce"] *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
@media(max-width:420px){#demo-root{padding:18px}.panel{padding:18px}h1{font-size:28px}h2{font-size:22px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`;

export function buildDemoDocument(demo, options = {}) {
  const settings = {theme:'light',motion:'system',speed:1,compact:false,...options};
  const safeTitle = demo.title.replace(/[<>&"]/g, (char) => ({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[char]));
  const script = `(${demoRuntime.toString()})();\n(${demo.setup.toString()})();`.replace(/<\/script/gi,'<\\/script');
  return `<!doctype html>\n<html lang="id" data-theme="${settings.theme}" data-motion="${settings.motion}" data-speed="${settings.speed}" data-compact="${settings.compact}">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>${safeTitle} — Retouch UI</title>\n<style>\n${demoBaseCSS}\n${demo.css}\n</style>\n</head>\n<body>\n<main id="demo-root">\n${demo.html}\n</main>\n<div id="demo-announcement" class="sr-only" role="status" aria-live="polite"></div>\n<script>\n${script}\n</script>\n</body>\n</html>`;
}
