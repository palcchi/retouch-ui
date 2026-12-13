const componentSources = ['https://www.w3.org/WAI/ARIA/apg/patterns/', 'https://www.w3.org/WAI/tutorials/forms/'];

export const componentDemos = [
  {
    id: 'button-family', category: 'components', title: 'Buttons with a clear job',
    summary: 'Hierarki primary, secondary, subtle, danger, dan state proses dalam satu keluarga.',
    tags: ['buttons', 'primary', 'loading', 'disabled', 'hierarchy'], featured: true,
    html: `<div class="buttons-demo stack"><div><p class="eyebrow">COMPONENT / BUTTONS</p><h2>One clear next step.</h2><p class="muted buttons-intro">A strong primary. A quieter alternative.</p></div><div class="button-specimen"><span class="specimen-label">HIERARCHY</span><div class="row buttons-wrap"><button class="btn btn-primary" type="button" id="button-continue">Continue <span aria-hidden="true">→</span></button><button class="btn" type="button" id="button-preview">Preview</button><button class="button-subtle" type="button" id="button-later">Maybe later</button></div></div><div class="button-specimen"><span class="specimen-label">WITH A PURPOSE</span><div class="row buttons-wrap"><button class="btn" type="button" id="button-save"><svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 3h8l3 3v11H4V3Z"/><path d="M7 3v5h6V3M7 17v-6h6v6"/></svg> Save changes</button><button class="btn button-danger" type="button" id="button-remove">Remove</button><button class="button-icon" type="button" id="button-more" aria-label="More options" aria-expanded="false" aria-controls="button-options">···</button></div></div><div class="button-specimen"><span class="specimen-label">UNAVAILABLE</span><div class="row buttons-wrap"><button class="btn" type="button" disabled aria-describedby="button-disabled-reason">Publish</button><p id="button-disabled-reason" class="muted">Add a title before publishing.</p></div></div><div id="button-options" class="button-options panel" hidden><button class="btn btn-small" id="button-density" type="button" aria-pressed="false">Compact spacing</button><button class="btn btn-small" id="button-reset" type="button">Reset states</button></div><p id="button-result" class="button-result" role="status">Try an action to see its response.</p></div>`,
    css: `.buttons-demo{max-width:580px;margin:auto;gap:22px}.buttons-demo h2{font-size:26px;letter-spacing:-.7px;margin:7px 0}.buttons-intro{font-size:12px;margin:9px 0 0}.button-specimen{padding-top:18px;border-top:1px solid var(--line)}.specimen-label{display:block;font-size:9px;font-weight:600;letter-spacing:1.3px;color:var(--muted);margin-bottom:13px}.buttons-wrap{gap:10px;flex-wrap:wrap}.buttons-wrap .btn{display:inline-flex;align-items:center;gap:8px}.button-subtle{border:0;border-radius:8px;background:none;min-height:44px;padding:10px 13px;color:var(--muted);font-size:12px;cursor:pointer}.button-subtle:hover{background:var(--surface-2);color:var(--ink)}.button-danger{color:var(--danger)!important;border-color:color-mix(in srgb,var(--danger) 25%,var(--line))!important}.button-icon{border:1px solid var(--line);background:var(--surface);color:var(--ink);width:44px;height:44px;border-radius:10px;font-size:23px;cursor:pointer}.buttons-wrap p{font-size:11px;line-height:1.5;flex:1;min-width:120px}.buttons-demo button:disabled{opacity:.45;cursor:not-allowed}.button-options{display:flex;flex-wrap:wrap;gap:8px;padding:12px}.buttons-demo.is-compact .buttons-wrap{gap:5px}.buttons-demo.is-compact .button-specimen{padding-top:10px}.button-result{font-size:11px;color:var(--accent);line-height:1.5;min-height:32px;margin:0}.buttons-demo button[aria-busy="true"]{cursor:progress}html[data-compact="true"] .buttons-intro,html[data-compact="true"] .button-specimen:nth-of-type(4),html[data-compact="true"] .button-result{display:none}html[data-compact="true"] .buttons-demo{gap:12px}html[data-compact="true"] .buttons-demo h2{font-size:21px}html[data-compact="true"] .button-specimen{padding-top:12px}html[data-compact="true"] .buttons-wrap{gap:6px}html[data-compact="true"] .buttons-wrap .btn{padding:8px 10px;font-size:11px}`,
    setup: function () {
      const result = $('#button-result');
      $('#button-continue').addEventListener('click', () => { result.textContent = 'Next step selected. This example stays on the same page.'; });
      $('#button-preview').addEventListener('click', () => { result.textContent = 'Preview is ready: buttons share the same height, spacing, and focus treatment.'; });
      $('#button-later').addEventListener('click', () => { result.textContent = 'Deferred. Your current choices remain available.'; });
      $('#button-more').addEventListener('click', () => {
        const options = $('#button-options'); options.hidden = !options.hidden;
        $('#button-more').setAttribute('aria-expanded', String(!options.hidden));
        result.textContent = options.hidden ? 'Additional options closed.' : 'Additional options opened below.';
      });
      $('#button-density').addEventListener('click', () => {
        const dense = $('.buttons-demo').classList.toggle('is-compact');
        $('#button-density').setAttribute('aria-pressed', String(dense));
        result.textContent = dense ? 'Compact spacing applied to this specimen.' : 'Comfortable spacing restored.';
      });
      let removal = false;
      $('#button-remove').addEventListener('click', () => {
        removal = !removal;
        $('#button-remove').textContent = removal ? 'Undo removal' : 'Remove';
        result.textContent = removal ? 'Example item removed. Undo is available on the same button.' : 'Example item restored.';
      });
      const save = $('#button-save');
      let timer;
      save.addEventListener('click', () => {
        clearTimeout(timer);
        save.disabled = true;
        save.setAttribute('aria-busy', 'true');
        save.textContent = 'Saving…';
        result.textContent = 'Simulating a save. No server request is sent.';
        timer = setTimeout(() => {
          save.disabled = false;
          save.removeAttribute('aria-busy');
          save.textContent = '✓ Saved';
          result.textContent = 'Saved in this example. You can try again.';
        }, 850);
      });
      $('#button-reset').addEventListener('click', () => {
        clearTimeout(timer); removal = false;
        $('#button-remove').textContent = 'Remove'; save.disabled = false; save.removeAttribute('aria-busy'); save.textContent = 'Save changes';
        $('.buttons-demo').classList.remove('is-compact'); $('#button-density').setAttribute('aria-pressed', 'false');
        result.textContent = 'Button states and spacing restored.';
      });
      window.addEventListener('pagehide', () => clearTimeout(timer), { once: true });
    },
    usage: 'Gunakan satu tombol primary pada kelompok keputusan utama. Secondary menawarkan alternatif, subtle untuk tindakan berprioritas rendah, dan danger hanya untuk dampak destruktif. State loading mencegah pengiriman ganda dan disabled perlu alasan yang terlihat.',
    steps: ['Bandingkan bobot visual Continue, Preview, dan Maybe later.', 'Tekan Save changes untuk mencoba pending dan success.', 'Tekan Remove lalu Undo removal; perhatikan Publish yang punya alasan disabled.'],
    accessibility: ['Tombol memakai elemen button dengan type yang jelas.', 'Tombol ikon memiliki aria-label.', 'Status proses diumumkan dan tombol disabled punya penjelasan terlihat.', 'Target interaksi mengikuti minimum nyaman proyek sekitar 44 px, bukan klaim otomatis lolos semua WCAG.'],
    performance: ['Tidak memakai library ikon atau animasi tambahan.', 'Simulasi memakai satu timer yang dibersihkan saat halaman dilepas.', 'Hasil aksi tetap berupa teks yang bisa dibaca.'],
    principles: [{ title: 'Hierarchy is a decision', body: 'Kekuatan visual menyampaikan tindakan yang paling masuk akal berikutnya.' }, { title: 'State is part of the component', body: 'Pending, disabled, sukses, dan undo harus dirancang bersama bentuk default.' }],
    related: ['micro-feedback', 'validation-recovery'], sources: componentSources,
  },
  {
    id: 'form-fields', category: 'components', title: 'Forms that help you finish',
    summary: 'Label, hint, validasi inline, error summary, dan input yang tetap tersimpan.',
    tags: ['form', 'input', 'validation', 'password', 'error'], featured: true,
    html: `<div class="form-demo"><p class="eyebrow">A CONSIDERED START</p><h2>Make yourself at home.</h2><p class="muted form-intro">Create a profile in this local example.</p><div id="form-summary" class="form-summary" hidden tabindex="-1" role="alert"></div><form id="profile-form" novalidate><div class="form-field"><label for="profile-name">Your name</label><input id="profile-name" name="name" type="text" autocomplete="name" placeholder="Alex Morgan" required minlength="2" aria-describedby="profile-name-help profile-name-error"><small id="profile-name-help">At least 2 characters.</small><p id="profile-name-error" class="field-error" hidden></p></div><div class="form-field"><label for="profile-email">Email address</label><input id="profile-email" name="email" type="email" autocomplete="email" placeholder="alex@example.com" required aria-describedby="profile-email-help profile-email-error"><small id="profile-email-help">Used only for validation in this example.</small><p id="profile-email-error" class="field-error" hidden></p></div><div class="form-field"><label for="profile-password">Password</label><div class="password-wrap"><input id="profile-password" name="password" type="password" autocomplete="new-password" minlength="8" required aria-describedby="profile-password-help profile-password-error"><button id="password-toggle" type="button" aria-label="Show password" aria-pressed="false">Show</button></div><small id="profile-password-help">Use at least 8 characters. Do not enter a real password.</small><p id="profile-password-error" class="field-error" hidden></p></div><button class="btn btn-primary form-submit" type="submit">Create example profile <span aria-hidden="true">→</span></button></form><p id="form-success" class="form-success" role="status"></p></div>`,
    css: `.form-demo{max-width:390px;margin:auto}.form-demo h2{font-size:27px;letter-spacing:-.8px;margin:9px 0}.form-intro{font-size:12px;margin:9px 0 23px}.form-field{display:grid;gap:7px;margin-bottom:18px}.form-field label{font-size:12px;font-weight:600}.form-field input{width:100%;min-width:0;min-height:44px;padding:11px 13px;border:1px solid var(--line);border-radius:9px;background:var(--surface);color:var(--ink);font-size:13px}.form-field input::placeholder{color:var(--muted);opacity:.8}.form-field input[aria-invalid="true"]{border-color:var(--danger);box-shadow:0 0 0 2px color-mix(in srgb,var(--danger) 12%,transparent)}.form-field small{font-size:10px;color:var(--muted);line-height:1.5}.field-error{font-size:11px;color:var(--danger);margin:0;line-height:1.5}.password-wrap{display:flex;border:1px solid var(--line);border-radius:9px;background:var(--surface);overflow:hidden}#profile-password{border:0;border-radius:0;flex:1}.password-wrap button{min-width:53px;border:0;background:transparent;font-size:11px;color:var(--muted);cursor:pointer}.password-wrap:focus-within{outline:2px solid var(--accent);outline-offset:2px}.password-wrap input:focus-visible{outline:0}.form-submit{width:100%;display:flex;justify-content:center;gap:12px}.form-summary{border:1px solid color-mix(in srgb,var(--danger) 35%,var(--line));border-radius:9px;padding:13px;margin-bottom:18px;font-size:12px;color:var(--danger);line-height:1.6}.form-summary ul{margin:6px 0 0;padding-left:17px}.form-summary a{color:inherit}.form-success{font-size:12px;line-height:1.5;color:var(--accent);margin:16px 0 0;min-height:18px}[hidden]{display:none!important}html[data-compact="true"] .form-intro,html[data-compact="true"] .form-field small,html[data-compact="true"] .form-field:nth-child(3),html[data-compact="true"] .form-submit,html[data-compact="true"] .form-success{display:none}html[data-compact="true"] .form-demo h2{font-size:21px;margin-bottom:15px}html[data-compact="true"] .form-field{margin-bottom:12px}`,
    setup: function () {
      const form = $('#profile-form');
      const fields = [$('#profile-name'), $('#profile-email'), $('#profile-password')];
      let attempted = false;
      const validate = input => {
        let message = '';
        if (!input.value.trim()) message = 'Please fill in ' + (input.name === 'name' ? 'your name.' : input.name === 'email' ? 'your email address.' : 'a demo password.');
        else if (input.name === 'name' && input.value.trim().length < 2) message = 'Use at least 2 characters for your name.';
        else if (input.name === 'email' && input.validity.typeMismatch) message = 'Use an email address such as alex@example.com.';
        else if (input.name === 'password' && input.value.length < 8) message = 'Use at least 8 characters for this demo password.';
        input.setAttribute('aria-invalid', String(Boolean(message)));
        const error = $('#' + input.id + '-error');
        error.textContent = message;
        error.hidden = !message;
        return message;
      };
      fields.forEach(input => input.addEventListener('input', () => {
        if (attempted) validate(input);
        $('#form-success').textContent = '';
        $('#form-summary').hidden = true;
      }));
      $('#password-toggle').addEventListener('click', () => {
        const password = $('#profile-password');
        const show = password.type === 'password';
        password.type = show ? 'text' : 'password';
        $('#password-toggle').textContent = show ? 'Hide' : 'Show';
        $('#password-toggle').setAttribute('aria-label', show ? 'Hide password' : 'Show password');
        $('#password-toggle').setAttribute('aria-pressed', String(show));
      });
      form.addEventListener('submit', event => {
        event.preventDefault();
        attempted = true;
        const errors = fields.map(input => ({ input, message: validate(input) })).filter(item => item.message);
        const summary = $('#form-summary');
        summary.replaceChildren();
        if (errors.length) {
          const heading = document.createElement('strong');
          heading.textContent = 'A few things need your attention.';
          const list = document.createElement('ul');
          errors.forEach(({ input, message }) => {
            const li = document.createElement('li');
            const link = document.createElement('a');
            link.href = '#' + input.id;
            link.textContent = message;
            link.addEventListener('click', e => { e.preventDefault(); input.focus(); });
            li.append(link); list.append(li);
          });
          summary.append(heading, list);
          summary.hidden = false;
          summary.focus();
          $('#form-success').textContent = '';
        } else {
          summary.hidden = true;
          $('#form-success').textContent = 'Profile validated for ' + fields[0].value.trim() + '. This demo has not created an account or sent your data.';
        }
      });
    },
    usage: 'Pakai label yang selalu terlihat, hint sebelum pengguna salah, dan pesan error yang memberi tindakan perbaikan. Setelah submit gagal, jaga semua nilai input. Validasi frontend membantu pengguna; produk nyata tetap memerlukan validasi server dan aturan keamanan yang sesuai.',
    steps: ['Kirim form kosong untuk melihat error summary dan validasi inline.', 'Isi email tanpa format yang benar atau password pendek, lalu perbaiki.', 'Gunakan Show/Hide dan kirim data contoh yang valid.'],
    accessibility: ['Label terhubung lewat for/id; hint dan error melalui aria-describedby.', 'aria-invalid mengikuti hasil validasi.', 'Error summary menerima fokus dan memiliki tautan ke tiap field.', 'Input tidak dihapus ketika validasi gagal.'],
    performance: ['Validasi berjalan saat submit, kemudian pada field yang diedit.', 'Tidak ada jaringan, penyimpanan password, atau layanan akun.', 'Pesan yang memuat nama pengguna ditulis dengan textContent.'],
    principles: [{ title: 'Prevent, then recover', body: 'Hint mencegah kesalahan; error yang spesifik membantu menyelesaikannya.' }, { title: 'Respect the effort', body: 'Nilai yang sudah dimasukkan tetap ada setelah kegagalan.' }],
    related: ['validation-recovery', 'onboarding-flow'], sources: [...componentSources, 'https://www.w3.org/WAI/tutorials/forms/validation/'],
  },
  {
    id: 'selection-controls', category: 'components', title: 'A choice, made clear',
    summary: 'Checkbox, radio, switch, dan select memakai semantik yang sesuai keputusan.',
    tags: ['checkbox', 'radio', 'switch', 'select', 'settings'],
    html: `<form class="selection-demo stack" id="selection-form"><div><p class="eyebrow">YOUR PREFERENCES</p><h2>A workspace that fits.</h2></div><fieldset class="selection-fieldset"><legend>Appearance</legend><div class="selection-radio-row"><label><input type="radio" name="appearance" value="Light" checked><span class="appearance-thumb light-thumb" aria-hidden="true"><i></i><i></i></span><span>Light</span></label><label><input type="radio" name="appearance" value="Dark"><span class="appearance-thumb dark-thumb" aria-hidden="true"><i></i><i></i></span><span>Dark</span></label><label><input type="radio" name="appearance" value="System"><span class="appearance-thumb system-thumb" aria-hidden="true"><i></i><i></i></span><span>System</span></label></div></fieldset><div class="selection-divider"></div><label class="selection-switch"><span><strong>Quiet hours</strong><small>Keep notifications out of your focus time.</small></span><input id="quiet-switch" type="checkbox" role="switch" checked><span class="switch-track" aria-hidden="true"></span></label><label class="selection-checkbox"><input id="digest-check" type="checkbox" checked><span>Send a weekly summary</span></label><div class="selection-select"><label for="selection-language">Workspace language</label><select id="selection-language"><option>English</option><option>Bahasa Indonesia</option><option>日本語</option></select></div><p class="selection-result muted" role="status" id="selection-result">Light · Quiet hours on · Weekly summary on · English</p><button type="reset" class="btn btn-small selection-reset">Reset preferences</button></form>`,
    css: `.selection-demo{max-width:430px;margin:auto;gap:18px}.selection-demo h2{font-size:25px;margin:7px 0;letter-spacing:-.7px}.selection-fieldset{border:0;margin:0;padding:0;min-width:0}.selection-fieldset legend{font-size:12px;font-weight:600;margin-bottom:12px}.selection-radio-row{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.selection-radio-row label{position:relative;display:grid;gap:8px;text-align:center;font-size:11px;cursor:pointer}.selection-radio-row input{position:absolute;opacity:0;width:1px;height:1px}.appearance-thumb{height:68px;border:1px solid var(--line);border-radius:9px;display:flex;flex-direction:column;justify-content:center;padding:13px;gap:7px;background:#f7f8f4;outline-offset:3px}.appearance-thumb i{display:block;height:7px;width:80%;background:#d9ddd4;border-radius:3px}.appearance-thumb i:last-child{width:55%}.dark-thumb{background:#252b28;border-color:#404840}.dark-thumb i{background:#58635b}.system-thumb{background:linear-gradient(90deg,#f7f8f4 50%,#252b28 50%)}.selection-radio-row input:checked+.appearance-thumb{outline:2px solid var(--accent)}.selection-radio-row input:focus-visible+.appearance-thumb{outline:3px solid var(--accent);outline-offset:5px}.selection-divider{height:1px;background:var(--line)}.selection-switch{display:flex;gap:15px;align-items:center;cursor:pointer;position:relative;min-height:44px}.selection-switch>span:first-child{flex:1}.selection-switch strong{font-size:12px;display:block}.selection-switch small{font-size:10px;color:var(--muted);display:block;margin-top:5px;line-height:1.5}.selection-switch input{position:absolute;right:0;opacity:0;width:42px;height:44px}.switch-track{width:42px;height:25px;background:var(--line);border-radius:20px;padding:3px;display:block}.switch-track:before{content:'';display:block;width:19px;height:19px;background:white;border-radius:50%;box-shadow:0 1px 3px #0002;transform:translateX(0)}.selection-switch input:checked+.switch-track{background:var(--accent)}.selection-switch input:checked+.switch-track:before{transform:translateX(17px)}.selection-switch input:focus-visible+.switch-track{outline:2px solid var(--accent);outline-offset:4px}.selection-checkbox{display:flex;align-items:center;gap:9px;min-height:44px;font-size:12px;cursor:pointer}.selection-checkbox input{accent-color:var(--accent);width:17px;height:17px;min-height:0}.selection-select{display:grid;gap:8px}.selection-select label{font-size:12px;font-weight:600}.selection-select select{min-height:44px;width:100%;background:var(--surface);border:1px solid var(--line);border-radius:9px;padding:10px;color:var(--ink)}.selection-result{font-size:10px;line-height:1.6;margin:0}.selection-reset{justify-self:start}html[data-compact="true"] .selection-select,html[data-compact="true"] .selection-result,html[data-compact="true"] .selection-reset,html[data-compact="true"] .selection-checkbox{display:none}html[data-compact="true"] .selection-demo{gap:14px}html[data-compact="true"] .selection-demo h2{font-size:21px}html[data-compact="true"] .appearance-thumb{height:50px}`,
    setup: function () {
      const form = $('#selection-form');
      const describe = () => {
        const appearance = form.querySelector('input[name="appearance"]:checked').value;
        $('#selection-result').textContent = appearance + ' · Quiet hours ' + ($('#quiet-switch').checked ? 'on' : 'off') + ' · Weekly summary ' + ($('#digest-check').checked ? 'on' : 'off') + ' · ' + $('#selection-language').value;
      };
      form.addEventListener('change', describe);
      form.addEventListener('submit', event => event.preventDefault());
      form.addEventListener('reset', () => setTimeout(describe, 0));
    },
    usage: 'Radio memilih satu dari kelompok, checkbox menyatakan pilihan independen, switch menyampaikan kondisi on/off, dan select merangkum pilihan dalam ruang kecil. Appearance di sini menunjukkan pola pemilihan; tema situs dikontrol terpisah oleh toolbar.',
    steps: ['Ganti Appearance memakai klik atau tombol panah pada radio.', 'Aktifkan atau matikan Quiet hours dan Weekly summary.', 'Pilih bahasa lalu Reset preferences.'],
    accessibility: ['Radio berada dalam fieldset dengan legend.', 'Kontrol visual tetap memakai input native; switch memiliki role=switch.', 'Focus ring tetap terlihat ketika input radio/switch disembunyikan secara visual.', 'Summary teks menunjukkan seluruh pilihan tanpa bergantung pada warna.'],
    performance: ['State berasal dari kontrol native; tidak membutuhkan framework.', 'Tidak ada animasi atau timer berulang.', 'Tidak mengirim preferensi atau data ke server.'],
    principles: [{ title: 'Match the mental model', body: 'Bentuk kontrol harus menjelaskan apakah pengguna memilih satu, banyak, atau menyalakan fitur.' }, { title: 'State stays visible', body: 'Pilihan tetap terbaca melalui label dan ringkasan.' }],
    related: ['settings-layout', 'theme-system'], sources: [...componentSources, 'https://www.w3.org/WAI/ARIA/apg/patterns/switch/'],
  },
  {
    id: 'tabs-segments', category: 'components', title: 'One space, related views',
    summary: 'Tab dengan navigasi keyboard, fokus yang benar, dan indikator berpindah.',
    tags: ['tabs', 'segmented control', 'keyboard', 'roving tabindex'],
    html: `<div class="tabs-demo stack"><div><p class="eyebrow">PROJECT OVERVIEW</p><h2>Everything in its place.</h2></div><div class="example-tablist" role="tablist" aria-label="Project information"><span class="tab-indicator" aria-hidden="true"></span><button id="tab-summary" type="button" role="tab" aria-controls="panel-summary" aria-selected="true" tabindex="0">Summary</button><button id="tab-files" type="button" role="tab" aria-controls="panel-files" aria-selected="false" tabindex="-1">Files <span>3</span></button><button id="tab-activity" type="button" role="tab" aria-controls="panel-activity" aria-selected="false" tabindex="-1">Activity</button></div><section id="panel-summary" class="example-tabpanel" role="tabpanel" aria-labelledby="tab-summary" tabindex="0"><div class="tab-project-icon" aria-hidden="true">r.</div><h3>Retouch Design System</h3><p class="muted">A shared language for thoughtful interfaces. Built from the foundations up.</p><div class="tab-metadata"><div><small>STATUS</small><span><i aria-hidden="true"></i> In progress</span></div><div><small>UPDATED</small><span>Today</span></div></div></section><section id="panel-files" class="example-tabpanel" role="tabpanel" aria-labelledby="tab-files" tabindex="0" hidden><h3>A few useful starting points.</h3><ul class="tab-files"><li><span aria-hidden="true">↳</span><div><strong>foundations.css</strong><small>Semantic tokens · 4 KB</small></div><span>CSS</span></li><li><span aria-hidden="true">↳</span><div><strong>motion.js</strong><small>Purposeful interactions · 8 KB</small></div><span>JS</span></li><li><span aria-hidden="true">↳</span><div><strong>guidelines.md</strong><small>Design decisions · 3 KB</small></div><span>MD</span></li></ul><p class="muted tab-footnote">Illustrative project files in this example.</p></section><section id="panel-activity" class="example-tabpanel" role="tabpanel" aria-labelledby="tab-activity" tabindex="0" hidden><h3>Small steps forward.</h3><ol class="tab-activity"><li><strong>Refined the type scale</strong><span>Today, 10:24</span></li><li><strong>Added reduced-motion alternatives</strong><span>Yesterday, 16:10</span></li><li><strong>Defined semantic color roles</strong><span>Monday, 09:15</span></li></ol></section><p class="muted tabs-tip">Tip: use ← →, Home, and End when a tab is focused.</p></div>`,
    css: `.tabs-demo{max-width:530px;margin:auto;gap:20px}.tabs-demo h2{font-size:25px;margin:7px 0;letter-spacing:-.7px}.example-tablist{display:flex;position:relative;padding:4px;gap:3px;background:var(--surface-2);border-radius:11px;border:1px solid var(--line)}.example-tablist button{flex:1;min-width:0;min-height:40px;padding:8px 10px;background:none;border:0;border-radius:8px;position:relative;color:var(--muted);font-size:12px;cursor:pointer;z-index:1}.example-tablist button[aria-selected="true"]{color:var(--ink);font-weight:600}.example-tablist button span{font-size:9px;padding:2px 5px;border-radius:4px;background:var(--line);margin-left:4px}.tab-indicator{position:absolute;top:4px;left:0;height:40px;background:var(--surface);border-radius:8px;box-shadow:0 2px 5px #00000008}.example-tabpanel{padding:20px;border:1px solid var(--line);border-radius:12px;min-height:245px;background:var(--surface)}.example-tabpanel[hidden]{display:none}.tab-project-icon{width:45px;height:45px;background:var(--accent-soft);color:var(--accent);border-radius:12px;display:grid;place-items:center;font-size:22px;letter-spacing:-2px;font-weight:650}.example-tabpanel h3{font-size:18px;letter-spacing:-.4px;margin:16px 0 8px}.example-tabpanel p{font-size:12px;line-height:1.65;margin:0}.tab-metadata{display:flex;gap:38px;margin-top:22px}.tab-metadata>div{display:grid;gap:8px}.tab-metadata small{font-size:8px;color:var(--muted);letter-spacing:1px}.tab-metadata span{font-size:11px;display:flex;align-items:center;gap:6px}.tab-metadata i{width:6px;height:6px;background:var(--accent);border-radius:50%}.tab-files{padding:0;list-style:none;margin:18px 0}.tab-files li{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)}.tab-files li>div{flex:1}.tab-files strong{display:block;font-size:11px}.tab-files small{display:block;font-size:9px;color:var(--muted);margin-top:4px}.tab-files li>span:last-child{font-size:9px;color:var(--muted)}.tab-footnote{font-size:10px!important}.tab-activity{padding-left:18px;display:grid;gap:22px;font-size:11px;margin-top:23px}.tab-activity span{display:block;font-size:10px;color:var(--muted);margin-top:5px}.tabs-tip{font-size:10px;margin:0}html[data-compact="true"] .tabs-tip,html[data-compact="true"] .tab-metadata{display:none}html[data-compact="true"] .tabs-demo{gap:12px}html[data-compact="true"] .tabs-demo h2{font-size:20px}html[data-compact="true"] .example-tabpanel{min-height:0;padding:14px}html[data-compact="true"] .example-tabpanel h3{margin-top:0;font-size:15px}html[data-compact="true"] .tab-project-icon{display:none}`,
    setup: function () {
      const tabs = $$('.example-tablist [role="tab"]');
      const indicator = $('.tab-indicator');
      let active = 0;
      let movement;
      const positionIndicator = (useMotion = false) => {
        const tab = tabs[active];
        const previous = { transform: indicator.style.transform || 'translateX(4px)', width: indicator.style.width || tab.offsetWidth + 'px' };
        const next = { transform: `translateX(${tab.offsetLeft}px)`, width: tab.offsetWidth + 'px' };
        movement?.cancel();
        Object.assign(indicator.style, next);
        if (useMotion) movement = animate(indicator, [previous, next], { duration: 220, easing: 'cubic-bezier(.2,.8,.2,1)' });
      };
      const select = (index, focus = false) => {
        active = index;
        tabs.forEach((tab, i) => {
          tab.tabIndex = i === index ? 0 : -1;
          tab.setAttribute('aria-selected', String(i === index));
          $('#' + tab.getAttribute('aria-controls')).hidden = i !== index;
        });
        positionIndicator(true);
        if (focus) tabs[index].focus();
      };
      tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => select(index));
        tab.addEventListener('keydown', event => {
          let next = index;
          if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
          else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
          else if (event.key === 'Home') next = 0;
          else if (event.key === 'End') next = tabs.length - 1;
          else return;
          event.preventDefault(); select(next, true);
        });
      });
      positionIndicator();
      if (typeof ResizeObserver === 'function') {
        const observer = new ResizeObserver(() => positionIndicator());
        observer.observe($('.example-tablist'));
        window.addEventListener('pagehide', () => observer.disconnect(), { once: true });
      }
    },
    usage: 'Tab mengganti beberapa panel terkait dalam konteks yang sama. Gunakan segmented control biasa untuk pilihan nilai, bukan otomatis menambahkan role tab pada semua kelompok tombol. Di sini tab langsung aktif karena isi lokal tersedia tanpa latensi.',
    steps: ['Pilih Summary, Files, dan Activity.', 'Fokuskan satu tab lalu gunakan panah kiri/kanan, Home, dan End.', 'Tekan Tab untuk masuk ke panel aktif.'],
    accessibility: ['Menerapkan tablist, tab, tabpanel, aria-controls, dan aria-labelledby.', 'Roving tabindex hanya memasukkan satu tab ke urutan Tab.', 'Panel tersembunyi keluar dari urutan fokus.', 'Ring fokus terpisah dari indikator pilihan.'],
    performance: ['Konten lokal tersedia sehingga aktivasi otomatis tidak menunggu jaringan.', 'Indikator kecil memakai transform; perubahan width terbatas pada satu elemen.', 'ResizeObserver dibersihkan saat halaman dilepas.'],
    principles: [{ title: 'Related, not nested', body: 'Tab membantu beralih antarview sejajar tanpa menambah hierarki navigasi.' }, { title: 'Selection is not focus', body: 'Pengguna harus bisa melihat panel aktif sekaligus posisi keyboard.' }],
    related: ['selection-controls', 'page-transition'], sources: [...componentSources, 'https://www.w3.org/WAI/ARIA/apg/patterns/tabs/'],
  },
  {
    id: 'disclosure', category: 'components', title: 'More, when you need it',
    summary: 'Progressive disclosure dengan elemen details native dan hierarki yang tenang.',
    tags: ['accordion', 'details', 'disclosure', 'progressive'],
    html: `<div class="disclosure-demo"><p class="eyebrow">A FEW GOOD QUESTIONS</p><h2>Clarity, without the clutter.</h2><div class="disclosure-list"><details open><summary><span><small>01</small>What belongs in a design system?</span><span class="disclosure-plus" aria-hidden="true">+</span></summary><div class="disclosure-body"><p>Shared decisions: tokens, reusable components, interaction patterns, and the reasoning behind them. Start with what repeats, then grow with the product.</p><span class="tag">Consistency over uniformity</span></div></details><details><summary><span><small>02</small>When should we add motion?</span><span class="disclosure-plus" aria-hidden="true">+</span></summary><div class="disclosure-body"><p>When it explains a change, connects two views, or confirms an action. Keep duration short and provide a reduced-motion alternative.</p></div></details><details><summary><span><small>03</small>How do we know it is ready?</span><span class="disclosure-plus" aria-hidden="true">+</span></summary><div class="disclosure-body"><p>Test the whole flow: keyboard, touch, narrow screens, loading, empty, error, and success states. A polished default screen is only the beginning.</p></div></details></div><p class="muted disclosure-note">Open one or several. Your context stays in place.</p></div>`,
    css: `.disclosure-demo{max-width:580px;margin:auto}.disclosure-demo h2{font-size:26px;letter-spacing:-.8px;margin:9px 0 24px}.disclosure-list{border-top:1px solid var(--line)}.disclosure-list details{border-bottom:1px solid var(--line)}.disclosure-list summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:64px;padding:15px 0;cursor:pointer;font-size:13px;font-weight:550}.disclosure-list summary::-webkit-details-marker{display:none}.disclosure-list summary>span:first-child{display:flex;align-items:baseline;gap:17px}.disclosure-list summary small{font-size:10px;color:var(--muted);font-weight:400;flex-shrink:0}.disclosure-plus{font-size:21px;font-weight:350;color:var(--muted);flex-shrink:0}.disclosure-list details[open] .disclosure-plus{transform:rotate(45deg)}.disclosure-body{padding:0 28px 20px 32px;font-size:12px;line-height:1.8;color:var(--muted)}.disclosure-body p{margin:0 0 13px}.disclosure-body p:last-child{margin-bottom:0}.disclosure-body .tag{font-size:10px}.disclosure-note{font-size:11px;margin-top:18px}@media(max-width:360px){.disclosure-list summary{font-size:12px}.disclosure-list summary>span:first-child{gap:12px}.disclosure-demo h2{font-size:21px}.disclosure-body{padding-left:24px;padding-right:12px}}html[data-compact="true"] .disclosure-demo h2{font-size:21px;margin-bottom:12px}html[data-compact="true"] .disclosure-body{font-size:10px;padding-bottom:12px}html[data-compact="true"] .disclosure-body .tag,html[data-compact="true"] .disclosure-note{display:none}html[data-compact="true"] .disclosure-list summary{min-height:46px;font-size:11px;padding:9px 0}`,
    setup: function () {
      $$('.disclosure-list details').forEach(detail => {
        let movement;
        detail.addEventListener('toggle', () => {
          movement?.cancel();
          if (detail.open) movement = animate(detail.querySelector('.disclosure-body'), [{ opacity: 0, transform: 'translateY(-5px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 180, easing: 'ease-out' });
        });
      });
    },
    usage: 'Pakai disclosure untuk detail pendukung yang tidak selalu dibutuhkan, seperti FAQ, pengaturan lanjutan, atau penjelasan tambahan. Informasi yang wajib dibaca sebelum tindakan utama sebaiknya tetap terlihat. Contoh memungkinkan beberapa bagian terbuka sekaligus.',
    steps: ['Buka pertanyaan kedua dan ketiga tanpa menutup yang pertama.', 'Fokuskan judul dengan Tab lalu gunakan Enter atau Space.', 'Tutup lagi dan perhatikan halaman tetap mengikuti ukuran konten.'],
    accessibility: ['Memakai details/summary native untuk semantik dan keyboard.', 'Tidak menimpa peran native dengan ARIA yang tidak perlu.', 'Judul pertanyaan tetap deskriptif walau panel tertutup.', 'Reduced motion menghilangkan entrance pada isi.'],
    performance: ['Browser menangani tinggi konten secara native.', 'Animasi hanya opacity/transform saat membuka, tanpa mengukur tinggi terus-menerus.', 'Tidak menahan konten sampai animasi selesai.'],
    principles: [{ title: 'Reveal with purpose', body: 'Sembunyikan detail sekunder, bukan informasi yang dibutuhkan untuk mengambil keputusan.' }, { title: 'Native is a strong baseline', body: 'Elemen bawaan mengurangi kompleksitas fokus dan keyboard.' }],
    related: ['settings-layout', 'reduced-motion'], sources: [...componentSources, 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details'],
  },
  {
    id: 'dialog-sheet', category: 'components', title: 'A focused moment',
    summary: 'Dialog dan bottom sheet dengan fokus terkurung, Escape, dan pemulihan fokus.',
    tags: ['dialog', 'modal', 'sheet', 'focus', 'overlay'], featured: true,
    html: `<div class="dialog-demo"><div class="dialog-workspace"><div class="workspace-monogram" aria-hidden="true">r.</div><p class="eyebrow">YOUR WORKSPACE</p><h2 id="workspace-title">A quieter place to work.</h2><p class="muted">One focused decision, without losing your place.</p><div class="dialog-openers"><button type="button" class="btn btn-primary" id="open-dialog">Edit workspace</button><button type="button" class="btn" id="open-sheet">Open as sheet</button></div><p class="dialog-result muted" id="dialog-result" role="status">Your changes stay in this example.</p></div><dialog class="workspace-dialog" id="workspace-dialog" aria-labelledby="workspace-dialog-title" aria-describedby="workspace-dialog-description"><form id="workspace-dialog-form"><div class="dialog-heading"><div><p class="eyebrow">A LITTLE ADJUSTMENT</p><h3 id="workspace-dialog-title">Make it yours.</h3></div><button type="button" class="dialog-close" id="close-dialog" aria-label="Close workspace editor">×</button></div><p class="muted" id="workspace-dialog-description">Choose a name for this example workspace.</p><label for="workspace-name">Workspace name</label><input id="workspace-name" type="text" required maxlength="60" value="A quieter place to work." autocomplete="off"><p class="dialog-hint muted">Maximum 60 characters.</p><div class="dialog-footer"><button type="button" class="btn" id="cancel-dialog">Cancel</button><button type="submit" class="btn btn-primary">Save changes</button></div></form></dialog></div>`,
    css: `.dialog-demo{max-width:570px;margin:auto}.dialog-workspace{text-align:center;padding:30px 12px}.workspace-monogram{display:grid;place-items:center;width:70px;height:70px;border-radius:20px;background:var(--accent-soft);color:var(--accent);font-size:35px;font-weight:650;letter-spacing:-4px;margin:0 auto 23px}.dialog-workspace h2{font-size:28px;letter-spacing:-.9px;line-height:1.18;margin:12px auto;max-width:340px}.dialog-workspace>p.muted{font-size:12px;line-height:1.7}.dialog-openers{display:flex;justify-content:center;gap:9px;flex-wrap:wrap;margin-top:23px}.dialog-result{font-size:10px!important;margin:18px 0 0;min-height:18px}.workspace-dialog{background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:18px;padding:27px;width:min(440px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;box-shadow:0 30px 80px #0002}.workspace-dialog::backdrop{background:#10201755;backdrop-filter:blur(3px)}.workspace-dialog.sheet{margin:auto 0 0;width:100%;max-width:none;max-height:calc(100dvh - 20px);border-radius:20px 20px 0 0;padding:27px 24px 30px}.workspace-dialog.sheet form{max-width:480px;margin:auto}.dialog-heading{display:flex;align-items:start;justify-content:space-between;gap:16px}.dialog-heading h3{font-size:24px;letter-spacing:-.6px;margin:8px 0}.dialog-close{border:1px solid var(--line);border-radius:50%;width:38px;min-height:38px;background:var(--surface-2);color:var(--muted);font-size:22px;cursor:pointer}.workspace-dialog #workspace-dialog-description{font-size:12px;line-height:1.6;margin:10px 0 22px}.workspace-dialog label{display:block;font-size:12px;font-weight:550;margin-bottom:8px}.workspace-dialog input{width:100%;min-height:44px;background:var(--bg);border:1px solid var(--line);border-radius:9px;color:var(--ink);padding:11px;font-size:13px}.dialog-hint{font-size:10px}.dialog-footer{display:flex;justify-content:end;gap:8px;margin-top:24px}html[data-compact="true"] .dialog-workspace{padding:10px 0}html[data-compact="true"] .workspace-monogram{width:50px;height:50px;font-size:27px;margin-bottom:14px}html[data-compact="true"] .dialog-workspace h2{font-size:22px}html[data-compact="true"] .dialog-workspace>p.muted,html[data-compact="true"] .dialog-result{display:none}html[data-compact="true"] .dialog-openers{margin-top:14px}html[data-compact="true"] .dialog-openers .btn{font-size:10px;padding:8px 10px}`,
    setup: function () {
      const dialog = $('#workspace-dialog');
      let opener;
      let entrance;
      const open = (button, sheet) => {
        if (typeof dialog.showModal !== 'function') {
          $('#dialog-result').textContent = 'This browser does not support native dialog. Use a current browser for this example.';
          return;
        }
        opener = button;
        dialog.classList.toggle('sheet', sheet);
        $('#workspace-name').setCustomValidity('');
        $('#workspace-name').value = $('#workspace-title').textContent;
        dialog.showModal();
        $('#workspace-name').focus();
        entrance?.cancel();
        entrance = animate(dialog, [{ opacity: 0, transform: sheet ? 'translateY(30px)' : 'translateY(8px) scale(.98)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'cubic-bezier(.2,.8,.2,1)' });
      };
      $('#open-dialog').addEventListener('click', event => open(event.currentTarget, false));
      $('#open-sheet').addEventListener('click', event => open(event.currentTarget, true));
      $('#close-dialog').addEventListener('click', () => dialog.close('cancel'));
      $('#cancel-dialog').addEventListener('click', () => dialog.close('cancel'));
      $('#workspace-dialog-form').addEventListener('submit', event => {
        event.preventDefault();
        const input = $('#workspace-name');
        if (!input.value.trim()) { input.setCustomValidity('Enter a workspace name.'); input.reportValidity(); return; }
        input.setCustomValidity('');
        $('#workspace-title').textContent = input.value.trim();
        $('#dialog-result').textContent = 'Workspace name updated in this example.';
        dialog.close('save');
      });
      $('#workspace-name').addEventListener('input', event => event.target.setCustomValidity(''));
      dialog.addEventListener('close', () => { entrance?.cancel(); opener?.focus({ preventScroll: true }); });
    },
    usage: 'Gunakan modal untuk keputusan singkat yang membutuhkan perhatian penuh. Bottom sheet cocok untuk konteks sentuh saat konten dan tindakan tetap pendek. Jangan memasukkan alur panjang, dialog berlapis, atau informasi yang bisa ditampilkan inline tanpa alasan.',
    steps: ['Buka Edit workspace dan ubah namanya.', 'Gunakan Tab/Shift+Tab, lalu Escape untuk membatalkan.', 'Buka Open as sheet dan simpan; fokus kembali ke tombol pembuka.'],
    accessibility: ['Dialog native showModal membuat latar inert dan membatasi navigasi fokus.', 'aria-labelledby dan aria-describedby memberikan nama serta konteks.', 'Escape dan tombol Close/Cancel menutup; fokus dipulihkan ke pembuka.', 'Perlu verifikasi pembaca layar pada platform target sebelum produksi.'],
    performance: ['Overlay hanya dibuka saat diminta.', 'Animasi entrance menggunakan transform dan opacity.', 'Backdrop blur terbatas pada overlay; bisa dihapus untuk perangkat berdaya rendah.'],
    principles: [{ title: 'A contained decision', body: 'Modal mengurangi ruang perhatian agar satu tugas singkat terasa jelas.' }, { title: 'Return the user safely', body: 'Saat ditutup, posisi dan fokus sebelumnya tetap dapat ditemukan.' }],
    related: ['keyboard-focus', 'onboarding-flow'], sources: [...componentSources, 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/', 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog'],
  },
  {
    id: 'data-table', category: 'components', title: 'Useful data, less noise',
    summary: 'Tabel yang bisa dicari, diurutkan, dipilih, diarsipkan, dan dipulihkan.',
    tags: ['table', 'sort', 'filter', 'selection', 'bulk action', 'undo'],
    html: `<div class="table-demo stack"><div class="table-heading"><div><p class="eyebrow">A SHARED WORKSPACE</p><h2>Projects</h2></div><span class="tag" id="table-count">4 projects</span></div><div class="table-toolbar"><label class="table-search"><span class="sr-only">Filter projects by name</span><input id="table-query" type="search" placeholder="Find a project…" autocomplete="off"></label><button class="btn btn-small" type="button" id="table-archive" disabled>Archive selected</button><button class="btn btn-small" type="button" id="table-undo" hidden>Undo</button></div><div class="table-scroll" tabindex="0" role="region" aria-label="Project table, scroll horizontally on narrow screens"><table><caption class="sr-only">Example projects with sortable name and progress columns</caption><thead><tr><th class="table-checkbox-head"><input type="checkbox" id="table-select-all" aria-label="Select all visible projects"></th><th scope="col" aria-sort="ascending" id="table-name-heading"><button type="button" data-sort="name">Project <span aria-hidden="true">↑</span></button></th><th scope="col">Status</th><th scope="col" id="table-progress-heading" aria-sort="none"><button type="button" data-sort="progress">Progress <span aria-hidden="true">↕</span></button></th></tr></thead><tbody id="table-body"></tbody></table><p class="table-empty muted" id="table-empty" hidden>No projects match this search. Try another name.</p></div><p class="table-note muted" id="table-result" role="status">Select projects to enable the archive action.</p></div>`,
    css: `.table-demo{max-width:720px;margin:auto;gap:18px}.table-heading{display:flex;align-items:center;justify-content:space-between}.table-heading h2{font-size:27px;letter-spacing:-.7px;margin:7px 0}.table-toolbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.table-search{flex:1;min-width:160px}.table-search input{min-height:40px;width:100%;padding:10px 12px;font-size:12px;border:1px solid var(--line);border-radius:9px;background:var(--surface);color:var(--ink)}.table-toolbar .btn{white-space:nowrap}.table-toolbar button:disabled{opacity:.4}.table-scroll{max-width:100%;overflow:auto;border:1px solid var(--line);border-radius:12px;background:var(--surface)}.table-scroll table{width:100%;min-width:430px;border-collapse:collapse;text-align:left;font-size:12px}.table-scroll th{font-weight:500;color:var(--muted);font-size:10px;border-bottom:1px solid var(--line);padding:4px 13px;background:var(--surface-2);height:43px;white-space:nowrap}.table-scroll th button{border:0;background:none;color:inherit;padding:8px 0;min-height:36px;font-size:10px;cursor:pointer;display:flex;gap:12px;align-items:center}.table-scroll td{padding:15px 13px;border-bottom:1px solid var(--line);font-size:11px}.table-scroll tr:last-child td{border-bottom:0}.table-scroll tr.is-selected td{background:var(--accent-soft)}.table-scroll input[type=checkbox]{width:16px;height:16px;min-height:0;accent-color:var(--accent);cursor:pointer}.table-checkbox-head{width:35px}.project-name{font-weight:550;white-space:nowrap}.project-dot{display:inline-block;width:7px;height:7px;border-radius:2px;margin-right:8px;background:var(--accent)}.table-status{display:inline-flex;align-items:center;gap:5px;font-size:10px;white-space:nowrap}.table-status:before{content:'';height:5px;width:5px;border-radius:50%;background:var(--muted)}.table-status.status-active:before{background:var(--accent)}.table-progress{display:flex;gap:8px;align-items:center;min-width:90px}.table-progress progress{width:55px;height:4px;accent-color:var(--accent);border:0;border-radius:10px;overflow:hidden}.table-progress progress::-webkit-progress-bar{background:var(--line)}.table-progress progress::-webkit-progress-value{background:var(--accent)}.table-progress span{font-size:9px;color:var(--muted)}.table-note{font-size:10px;line-height:1.6;margin:0;min-height:18px}.table-empty{font-size:12px;padding:23px;margin:0}html[data-compact="true"] .table-toolbar,html[data-compact="true"] .table-note{display:none}html[data-compact="true"] .table-scroll table{min-width:350px}html[data-compact="true"] .table-scroll td{padding:11px 9px}html[data-compact="true"] .table-scroll th{padding-left:9px;padding-right:9px}html[data-compact="true"] .table-heading h2{font-size:21px}html[data-compact="true"] .table-demo{gap:10px}`,
    setup: function () {
      let projects = [
        { id: 'atlas', name: 'Atlas Workspace', status: 'In progress', progress: 68 },
        { id: 'moneta', name: 'Moneta Wallet', status: 'Review', progress: 92 },
        { id: 'retouch', name: 'Retouch UI', status: 'In progress', progress: 46 },
        { id: 'studio', name: 'Unwritten Studio', status: 'Planning', progress: 24 },
      ];
      const selected = new Set();
      let undo = null;
      let sort = { field: 'name', direction: 1 };
      const visible = () => projects.filter(project => project.name.toLowerCase().includes($('#table-query').value.toLowerCase().trim())).sort((a, b) => (sort.field === 'name' ? a.name.localeCompare(b.name) : a.progress - b.progress) * sort.direction);
      const updateSelection = () => {
        const items = visible();
        const count = items.filter(project => selected.has(project.id)).length;
        const all = $('#table-select-all');
        all.checked = items.length > 0 && count === items.length;
        all.indeterminate = count > 0 && count < items.length;
        all.disabled = items.length === 0;
        $('#table-archive').disabled = selected.size === 0;
        $('#table-archive').textContent = selected.size ? `Archive ${selected.size} selected` : 'Archive selected';
      };
      const render = () => {
        const body = $('#table-body');
        body.replaceChildren();
        const items = visible();
        items.forEach(project => {
          const row = document.createElement('tr');
          row.classList.toggle('is-selected', selected.has(project.id));
          const selectCell = document.createElement('td');
          const check = document.createElement('input');
          check.type = 'checkbox'; check.checked = selected.has(project.id);
          check.setAttribute('aria-label', 'Select ' + project.name);
          check.addEventListener('change', () => {
            if (check.checked) selected.add(project.id); else selected.delete(project.id);
            row.classList.toggle('is-selected', check.checked);
            updateSelection();
            $('#table-result').textContent = selected.size + ' projects selected.';
          });
          selectCell.append(check);
          const nameCell = document.createElement('td');
          nameCell.className = 'project-name';
          const dot = document.createElement('span'); dot.className = 'project-dot'; dot.setAttribute('aria-hidden', 'true');
          nameCell.append(dot, document.createTextNode(project.name));
          const statusCell = document.createElement('td');
          const status = document.createElement('span'); status.className = 'table-status' + (project.status === 'In progress' ? ' status-active' : ''); status.textContent = project.status; statusCell.append(status);
          const progressCell = document.createElement('td');
          const meter = document.createElement('div'); meter.className = 'table-progress';
          const progress = document.createElement('progress'); progress.max = 100; progress.value = project.progress; progress.setAttribute('aria-label', project.name + ' progress');
          const value = document.createElement('span'); value.textContent = project.progress + '%'; meter.append(progress, value); progressCell.append(meter);
          row.append(selectCell, nameCell, statusCell, progressCell); body.append(row);
        });
        $('#table-empty').hidden = items.length > 0;
        $('#table-count').textContent = items.length + ' projects';
        updateSelection();
      };
      $('#table-query').addEventListener('input', () => { render(); $('#table-result').textContent = visible().length + ' matching projects.'; });
      $('#table-select-all').addEventListener('change', event => {
        visible().forEach(project => event.target.checked ? selected.add(project.id) : selected.delete(project.id)); render();
        $('#table-result').textContent = selected.size + ' projects selected.';
      });
      $$('[data-sort]').forEach(button => button.addEventListener('click', () => {
        sort = { field: button.dataset.sort, direction: sort.field === button.dataset.sort ? -sort.direction : 1 };
        $$('[data-sort]').forEach(control => {
          const active = control.dataset.sort === sort.field;
          control.parentElement.setAttribute('aria-sort', active ? (sort.direction === 1 ? 'ascending' : 'descending') : 'none');
          control.querySelector('span').textContent = active ? (sort.direction === 1 ? '↑' : '↓') : '↕';
        });
        render(); $('#table-result').textContent = 'Sorted by ' + sort.field + ', ' + (sort.direction === 1 ? 'ascending.' : 'descending.');
      }));
      $('#table-archive').addEventListener('click', () => {
        if (!selected.size) return;
        undo = projects.filter(project => selected.has(project.id));
        projects = projects.filter(project => !selected.has(project.id));
        selected.clear(); render(); $('#table-undo').hidden = false;
        $('#table-result').textContent = undo.length + ' projects archived in this example. Undo is available.';
        $('#table-undo').focus();
      });
      $('#table-undo').addEventListener('click', () => {
        if (!undo) return;
        projects.push(...undo); undo = null; render(); $('#table-undo').hidden = true;
        $('#table-result').textContent = 'Archived projects restored.'; $('#table-query').focus();
      });
      render();
    },
    usage: 'Tabel cocok untuk membandingkan atribut berulang. Jaga label kolom, format angka, status tekstual, dan tindakan massal tetap jelas. Contoh memakai data lokal ilustratif; arsip dapat dibatalkan dan tidak mengubah proyek sebenarnya.',
    steps: ['Cari “Moneta” lalu kosongkan pencarian.', 'Tekan Project atau Progress untuk mengubah arah urutan.', 'Pilih beberapa baris, Archive selected, lalu Undo.'],
    accessibility: ['Tabel native memiliki caption, scope=col, dan aria-sort pada kolom aktif.', 'Checkbox punya label per baris dan select-all mendukung state campuran.', 'Status memakai teks serta penanda warna.', 'Area tabel yang overflow dapat difokuskan dan digulir pada layar sempit.'],
    performance: ['Data sedikit dirender secara langsung; dataset besar perlu pagination atau pendekatan lain sesuai pengukuran.', 'Filter dan sort tidak memakai jaringan.', 'DOM dibuat dengan textContent untuk konten dinamis.'],
    principles: [{ title: 'Scan, compare, act', body: 'Urutan kolom dan penekanan visual mengikuti pekerjaan pengguna terhadap data.' }, { title: 'Bulk needs recovery', body: 'Aksi pada banyak item perlu jumlah yang jelas dan kesempatan memulihkan hasil.' }],
    related: ['search-states', 'optimistic-undo'], sources: [...componentSources, 'https://www.w3.org/WAI/tutorials/tables/'],
  },
  {
    id: 'command-search', category: 'components', title: 'Find your next action',
    summary: 'Command palette lokal dengan pencarian, tombol panah, dan aksi yang benar-benar dijalankan.',
    tags: ['command palette', 'search', 'keyboard', 'dialog', 'actions'],
    html: `<div class="command-demo"><div class="command-top"><span class="command-logo">r.</span><span class="muted">Your workspace, within reach.</span></div><button class="command-launcher" type="button" id="command-launcher"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><span>What would you like to do?</span><kbd>⌘ K</kbd></button><div class="command-card" id="command-card"><p class="eyebrow">CURRENT VIEW</p><h2 id="command-current-title">Project overview</h2><p class="muted" id="command-current-copy">Use search to jump to a view or change this example.</p><div class="command-palette" aria-hidden="true"><span></span><span></span><span></span><span></span></div></div><p class="command-status muted" id="command-status" role="status">Try “files”, “contrast”, or “reset”.</p><dialog id="command-dialog" class="command-dialog" aria-label="Search workspace actions"><div class="command-input-row"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><label class="sr-only" for="command-query">Search actions</label><input id="command-query" type="search" placeholder="Search actions…" autocomplete="off" aria-describedby="command-instructions"><button type="button" class="command-escape" id="command-close" aria-label="Close action search">Esc</button></div><p class="command-group-title">WORKSPACE ACTIONS</p><p id="command-count" class="sr-only" role="status"></p><ul class="command-results" id="command-results" aria-label="Matching actions"></ul><p id="command-empty" class="muted command-empty" hidden>No actions match. Try “files” or clear your search.</p><p id="command-instructions" class="command-instructions muted">↑ ↓ move focus · Enter select · Esc close</p></dialog></div>`,
    css: `.command-demo{max-width:540px;margin:auto}.command-top{display:flex;align-items:center;gap:12px;margin-bottom:22px;font-size:11px}.command-logo{font-size:27px;font-weight:650;letter-spacing:-3px;color:var(--accent)}.command-launcher{display:flex;align-items:center;gap:11px;min-height:52px;padding:12px 15px;width:100%;border:1px solid var(--line);border-radius:11px;background:var(--surface);color:var(--muted);cursor:pointer;text-align:left;box-shadow:0 3px 9px #00000003}.command-launcher>span{flex:1;font-size:12px}.command-launcher kbd{font-family:inherit;font-size:10px;background:var(--surface-2);border:1px solid var(--line);padding:4px 6px;border-radius:5px;white-space:nowrap}.command-card{padding:25px;margin-top:19px;border:1px solid var(--line);border-radius:14px;background:var(--surface)}.command-card h2{font-size:25px;margin:9px 0;letter-spacing:-.6px}.command-card p.muted{font-size:12px;line-height:1.6}.command-palette{display:flex;gap:8px;margin-top:25px}.command-palette span{height:32px;width:32px;border-radius:10px;background:#dce8dc}.command-palette span:nth-child(2){background:#e8ddce}.command-palette span:nth-child(3){background:#dbe3e7}.command-palette span:nth-child(4){background:#c5c7bd}.command-card.high-contrast{border:2px solid var(--ink)}.command-card.high-contrast .muted{color:var(--ink)}.command-status{font-size:10px;margin:15px 0 0;min-height:30px;line-height:1.6}.command-dialog{background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:14px;padding:0;width:min(500px,calc(100vw - 28px));max-height:calc(100dvh - 28px);overflow:auto;box-shadow:0 28px 80px #0002}.command-dialog::backdrop{background:#10201755;backdrop-filter:blur(3px)}.command-input-row{display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid var(--line)}.command-input-row svg{color:var(--muted);flex-shrink:0}#command-query{flex:1;min-width:0;width:100%;border:0;background:transparent;color:var(--ink);font-size:13px;padding:7px 0;min-height:35px}.command-escape{font-size:10px;border:1px solid var(--line);background:var(--surface-2);color:var(--muted);border-radius:5px;padding:4px 7px;min-height:30px;cursor:pointer}.command-group-title{font-size:8px;letter-spacing:1.2px;color:var(--muted);margin:17px 18px 8px}.command-results{list-style:none;margin:0;padding:0 8px 10px}.command-results button{width:100%;display:flex;align-items:center;gap:11px;padding:12px 10px;border:0;border-radius:7px;background:none;color:var(--ink);font-size:12px;text-align:left;cursor:pointer;min-height:44px}.command-results button:hover,.command-results button:focus{background:var(--accent-soft);outline-offset:-2px}.command-results button>span:first-child{width:22px;color:var(--muted);font-size:14px}.command-results button>span:nth-child(2){flex:1}.command-results small{font-size:9px;color:var(--muted)}.command-instructions{font-size:10px;padding:13px 16px;border-top:1px solid var(--line);margin:0}.command-empty{font-size:12px;padding:12px 18px 22px;margin:0;line-height:1.6}html[data-compact="true"] .command-top,html[data-compact="true"] .command-status{display:none}html[data-compact="true"] .command-card{padding:18px;margin-top:13px}html[data-compact="true"] .command-card h2{font-size:21px}html[data-compact="true"] .command-palette{margin-top:17px}`,
    setup: function () {
      const dialog = $('#command-dialog');
      const input = $('#command-query');
      let highContrast = false;
      const setView = (title, copy) => { $('#command-current-title').textContent = title; $('#command-current-copy').textContent = copy; };
      const commands = [
        { label: 'Open project overview', keywords: 'home summary dashboard', symbol: '⌂', type: 'Navigate', run: () => setView('Project overview', 'Your starting point for a calmer, more focused workspace.') },
        { label: 'Show project files', keywords: 'files documents assets', symbol: '▤', type: 'Navigate', run: () => setView('Project files', '3 example files: foundations.css, motion.js, and guidelines.md.') },
        { label: 'Show recent activity', keywords: 'activity history timeline', symbol: '↗', type: 'Navigate', run: () => setView('Recent activity', 'Today: refined typography. Yesterday: added keyboard navigation.') },
        { label: 'Toggle stronger contrast', keywords: 'contrast accessibility border', symbol: '◐', type: 'Preference', run: () => { highContrast = !highContrast; $('#command-card').classList.toggle('high-contrast', highContrast); } },
        { label: 'Reset example workspace', keywords: 'reset restore clear', symbol: '↺', type: 'Action', run: () => { highContrast = false; $('#command-card').classList.remove('high-contrast'); setView('Project overview', 'Use search to jump to a view or change this example.'); } },
      ];
      const render = () => {
        const query = input.value.trim().toLowerCase();
        const items = commands.filter(command => (command.label + ' ' + command.keywords).toLowerCase().includes(query));
        const results = $('#command-results'); results.replaceChildren();
        items.forEach(command => {
          const item = document.createElement('li');
          const button = document.createElement('button'); button.type = 'button';
          const symbol = document.createElement('span'); symbol.textContent = command.symbol; symbol.setAttribute('aria-hidden', 'true');
          const label = document.createElement('span'); label.textContent = command.label;
          const type = document.createElement('small'); type.textContent = command.type;
          button.append(symbol, label, type);
          button.addEventListener('click', () => { command.run(); dialog.close(); $('#command-status').textContent = command.label + ' completed in this example.'; });
          item.append(button); results.append(item);
        });
        $('#command-empty').hidden = items.length > 0;
        $('#command-count').textContent = items.length + ' matching actions.';
      };
      const open = () => {
        if (typeof dialog.showModal !== 'function') { $('#command-status').textContent = 'Native dialog is unavailable in this browser.'; return; }
        if (dialog.open) return;
        input.value = ''; render(); dialog.showModal(); input.focus();
      };
      $('#command-launcher').addEventListener('click', open);
      $('#command-close').addEventListener('click', () => dialog.close());
      input.addEventListener('input', render);
      dialog.addEventListener('close', () => $('#command-launcher').focus({ preventScroll: true }));
      dialog.addEventListener('keydown', event => {
        const buttons = [...$('#command-results').querySelectorAll('button')];
        if (!buttons.length) return;
        const index = buttons.indexOf(document.activeElement);
        if (event.key === 'ArrowDown') { event.preventDefault(); buttons[(index + 1) % buttons.length].focus(); }
        else if (event.key === 'ArrowUp') { event.preventDefault(); if (index <= 0) input.focus(); else buttons[index - 1].focus(); }
        else if (event.key === 'Enter' && document.activeElement === input) { event.preventDefault(); buttons[0].click(); }
      });
      document.addEventListener('keydown', event => {
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); open(); }
      });
      render();
    },
    usage: 'Command palette berguna untuk pengguna yang sudah mengenal aplikasi dan ingin mencapai tindakan cepat. Tetap sediakan navigasi biasa. Contoh ini memakai search input dan daftar tombol native di dalam dialog; bukan combobox dengan ARIA yang setengah diterapkan.',
    steps: ['Buka pencarian dari tombol, atau Ctrl/⌘ K saat fokus berada di preview.', 'Ketik “files”, gunakan panah bawah, lalu Enter.', 'Cari “contrast” untuk mengubah kartu, atau “reset” untuk memulihkan contoh.'],
    accessibility: ['Tombol pembuka tetap tersedia tanpa shortcut.', 'Search punya label, hasil berupa tombol, dan navigasi panah adalah tambahan.', 'Dialog mendukung Escape, focus containment, dan fokus kembali ke pembuka.', 'Shortcut berlaku di dokumen preview yang sedang mendapat fokus.'],
    performance: ['Pencarian lokal pada lima aksi tidak memerlukan debounce atau jaringan.', 'Daftar hasil dibuat dari data statis; input pengguna tidak disisipkan ke innerHTML.', 'Tidak memuat pustaka fuzzy search untuk dataset kecil.'],
    principles: [{ title: 'A shortcut, not a dependency', body: 'Palette mempercepat pekerjaan tanpa menjadi satu-satunya jalan menuju fitur.' }, { title: 'Results should do something', body: 'Setiap hasil melakukan aksi nyata dalam konteks contoh.' }],
    related: ['search-states', 'keyboard-focus'], sources: [...componentSources, 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/'],
  },
];
