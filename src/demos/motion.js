const motionSources = [
  'https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API',
  'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion',
  'https://web.dev/articles/animations-guide',
];

export const motionDemos = [
  {
    id: 'easing-lab', category: 'motion', title: 'Easing, with intention',
    summary: 'Bandingkan tiga kurva gerak dengan jarak dan durasi yang sama.',
    tags: ['easing', 'timing', 'animation', 'bezier'], featured: true,
    html: `<div class="easing-demo stack"><div class="row easing-heading"><div><p class="eyebrow">MOTION STUDY / 01</p><h2>A little more natural.</h2></div><span class="tag">Timing</span></div><div class="easing-lanes"><div class="easing-lane"><div class="lane-label"><span>Linear</span><code>constant speed</code></div><div class="easing-track"><span class="easing-dot linear-dot"></span></div></div><div class="easing-lane"><div class="lane-label"><span>Ease out</span><code>quick, then settle</code></div><div class="easing-track"><span class="easing-dot out-dot"></span></div></div><div class="easing-lane"><div class="lane-label"><span>Ease in-out</span><code>balanced travel</code></div><div class="easing-track"><span class="easing-dot inout-dot"></span></div></div></div><div class="easing-controls"><label for="easing-duration">Duration <output id="easing-ms">640 ms</output><input id="easing-duration" type="range" min="200" max="1600" step="20" value="640"></label><button class="btn btn-primary" id="easing-play" type="button">Replay motion <span aria-hidden="true">↗</span></button></div><p class="muted easing-note" id="easing-note">The same distance. A different feeling.</p></div>`,
    css: `.easing-demo{max-width:620px;margin:auto;gap:24px}.easing-heading{justify-content:space-between}.easing-heading h2{font-size:24px;margin:6px 0}.easing-lanes{display:grid;gap:18px}.lane-label{display:flex;justify-content:space-between;font-size:12px;margin-bottom:9px;gap:8px}.lane-label code{font-size:10px;color:var(--muted)}.easing-track{height:40px;background:var(--surface-2);border-radius:100px;position:relative;padding:4px}.easing-dot{display:block;width:32px;height:32px;border-radius:50%;background:var(--ink)}.out-dot{background:var(--accent)}.inout-dot{background:#b58d73}.easing-controls{display:flex;gap:24px;align-items:end;justify-content:space-between}.easing-controls label{font-size:12px;flex:1}.easing-controls output{float:right;color:var(--muted)}.easing-controls input{display:block;width:100%;margin-top:10px;accent-color:var(--accent);min-height:24px}.easing-note{font-size:11px;margin:0}.easing-controls .btn{white-space:nowrap}@media(max-width:400px){.easing-demo{gap:15px}.easing-heading h2{font-size:19px}.easing-heading .tag{display:none}.easing-controls{gap:12px}.lane-label code{font-size:9px}}html[data-compact="true"] .easing-note,html[data-compact="true"] .easing-controls{display:none}html[data-compact="true"] .easing-demo{gap:12px}html[data-compact="true"] .easing-lanes{gap:12px}`,
    setup: function () {
      const slider = $('#easing-duration');
      const dots = $$('.easing-dot');
      const curves = ['linear', 'cubic-bezier(.16,1,.3,1)', 'cubic-bezier(.65,0,.35,1)'];
      let running = [];
      slider.addEventListener('input', () => { $('#easing-ms').textContent = slider.value + ' ms'; });
      $('#easing-play').addEventListener('click', () => {
        running.forEach(a => a?.cancel());
        running = dots.map((dot, i) => {
          const distance = dot.parentElement.clientWidth - 40;
          dot.style.transform = `translateX(${distance}px)`;
          return animate(dot, [{ transform: 'translateX(0)' }, { transform: `translateX(${distance}px)` }], { duration: Number(slider.value), easing: curves[i] });
        });
        $('#easing-note').textContent = motionAllowed() ? 'Replay again to compare the arrival, not just the speed.' : 'Reduced motion: all three arrive instantly. The controls still work.';
        announce('Three timing curves replayed.');
      });
    },
    usage: 'Pakai ease-out untuk elemen yang merespons tindakan pengguna dan perlu cepat terasa hadir. Gunakan ease-in-out untuk perpindahan antarlokasi yang sama penting. Linear cocok untuk gerak berkecepatan tetap, bukan sebagai aturan untuk semua UI.',
    steps: ['Atur Duration, lalu tekan Replay motion.', 'Perhatikan kapan setiap lingkaran mulai melambat.', 'Aktifkan reduced motion pada toolbar dan ulangi.'],
    accessibility: ['Kontrol memakai label dan tombol native.', 'Reduced motion mempertahankan hasil akhir tanpa perjalanan animasi.', 'Tidak ada animasi otomatis atau loop yang perlu dikejar pengguna.'],
    performance: ['Gerak hanya mengubah transform.', 'Replay membatalkan animasi sebelumnya.', 'Jarak dihitung satu kali sebelum animasi dimulai.'],
    principles: [{ title: 'Timing communicates', body: 'Awal yang cepat memberi respons; akhir yang halus membuat perubahan mudah diikuti.' }, { title: 'One variable at a time', body: 'Semua lintasan memakai jarak dan durasi sama agar perbandingan kurva bermakna.' }],
    related: ['spring-lab', 'micro-feedback'], sources: motionSources,
  },
  {
    id: 'spring-lab', category: 'motion', title: 'The spring playground',
    summary: 'Ubah stiffness, damping, dan mass pada gerakan pegas yang benar-benar dihitung.',
    tags: ['spring', 'physics', 'stiffness', 'damping', 'mass'], featured: true,
    html: `<div class="spring-demo stack"><div class="row spring-top"><div><p class="eyebrow">PHYSICS / NOT A PRESET</p><h2>Give it a little spring.</h2></div><span class="spring-badge">ƒ</span></div><div class="spring-stage"><div class="spring-guide"></div><div class="spring-target"></div><div class="spring-ball" aria-hidden="true"><span>r.</span></div></div><div class="spring-parameters"><label for="spring-stiffness">Stiffness <output id="spring-k">260</output><input id="spring-stiffness" type="range" min="80" max="500" step="10" value="260"></label><label for="spring-damping">Damping <output id="spring-d">24</output><input id="spring-damping" type="range" min="6" max="45" step="1" value="24"></label><label for="spring-mass">Mass <output id="spring-m">1.0</output><input id="spring-mass" type="range" min="0.5" max="3" step="0.1" value="1"></label></div><div class="row spring-bottom"><p class="muted" id="spring-status">Ready when you are.</p><button type="button" class="btn btn-primary" id="spring-launch">Move the spring <span aria-hidden="true">↗</span></button></div></div>`,
    css: `.spring-demo{max-width:650px;margin:auto;gap:22px}.spring-top{justify-content:space-between}.spring-top h2{font-size:25px;margin:5px 0}.spring-badge{font-family:Georgia,serif;font-size:38px;color:var(--accent)}.spring-stage{position:relative;height:140px;margin:0 20px;display:flex;align-items:center}.spring-guide{position:absolute;left:24px;right:24px;height:1px;background:var(--line)}.spring-target{position:absolute;right:0;width:54px;height:54px;border:1px dashed var(--muted);border-radius:18px}.spring-ball{width:54px;height:54px;border-radius:18px;display:grid;place-items:center;background:var(--accent);color:white;position:relative;box-shadow:0 7px 18px #00000012}[data-theme="dark"] .spring-ball{color:#17301e}.spring-ball span{font-weight:650;font-size:24px;letter-spacing:-2px}.spring-parameters{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}.spring-parameters label{font-size:11px}.spring-parameters output{float:right;font-variant-numeric:tabular-nums;color:var(--muted)}.spring-parameters input{display:block;min-height:22px;width:100%;margin-top:10px;accent-color:var(--accent)}.spring-bottom{justify-content:space-between;gap:15px}.spring-bottom p{font-size:11px}.spring-bottom .btn{white-space:nowrap}@media(max-width:380px){.spring-top h2{font-size:20px}.spring-parameters{gap:12px}.spring-bottom{align-items:start;flex-direction:column}.spring-stage{height:100px;margin:0 8px}}html[data-compact="true"] .spring-parameters,html[data-compact="true"] .spring-bottom{display:none}html[data-compact="true"] .spring-stage{height:110px}`,
    setup: function () {
      let position = 0;
      let targetRight = false;
      let cancel = () => {};
      const ball = $('.spring-ball');
      [['stiffness', 'k', 0], ['damping', 'd', 0], ['mass', 'm', 1]].forEach(([name, output, decimals]) => {
        $('#spring-' + name).addEventListener('input', event => {
          $('#spring-' + output).textContent = Number(event.target.value).toFixed(decimals);
        });
      });
      $('#spring-launch').addEventListener('click', () => {
        cancel();
        targetRight = !targetRight;
        const destination = targetRight ? Math.max(0, $('.spring-stage').clientWidth - 54) : 0;
        $('#spring-status').textContent = motionAllowed() ? 'Settling into place…' : 'Arrived with reduced motion.';
        cancel = spring({
          from: position, to: destination,
          stiffness: Number($('#spring-stiffness').value),
          damping: Number($('#spring-damping').value),
          mass: Number($('#spring-mass').value),
          onUpdate: value => { position = value; ball.style.transform = `translateX(${value}px)`; },
          onComplete: () => { $('#spring-status').textContent = 'Settled. Tap again to return.'; announce('Spring arrived.'); },
        });
      });
      window.addEventListener('pagehide', () => cancel(), { once: true });
    },
    usage: 'Gunakan pegas untuk hubungan langsung dengan input: panel yang mengikuti drag, tombol yang kembali setelah ditekan, atau elemen yang berpindah tujuan. Stiffness menentukan kekuatan tarikan, damping meredam osilasi, dan mass memengaruhi respons. Angka ini parameter desain, bukan standar aksesibilitas.',
    steps: ['Tekan Move the spring untuk bergerak ke sisi lain.', 'Turunkan Damping menjadi 8 dan bandingkan pantulannya.', 'Naikkan Mass lalu tekan kembali sebelum gerak selesai untuk mencoba retargeting.'],
    accessibility: ['Setiap parameter dapat diubah dengan tombol panah pada range input.', 'Preferensi reduced motion langsung menempatkan objek di tujuan.', 'Umpan balik teks tidak bergantung pada melihat gerakan.'],
    performance: ['Solver requestAnimationFrame memakai transform.', 'Interaksi baru membatalkan solver lama.', 'Simulasi berhenti saat energi cukup kecil; tidak berjalan tanpa akhir.'],
    principles: [{ title: 'Physics with purpose', body: 'Pantulan kecil memberi bobot; terlalu banyak osilasi menunda kejelasan.' }, { title: 'Interruptible', body: 'Tindakan baru dapat mengganti tujuan tanpa menumpuk animasi.' }],
    related: ['easing-lab', 'drag-reorder'], sources: motionSources,
  },
  {
    id: 'shared-element', category: 'motion', title: 'Keep the connection',
    summary: 'Objek yang sama berpindah dari daftar ke detail dengan transisi FLIP.',
    tags: ['shared element', 'FLIP', 'continuity', 'expand'], featured: true,
    html: `<div class="shared-demo"><div id="shared-gallery"><p class="eyebrow">THE OBJECT COLLECTION</p><h2>A closer look.</h2><div class="shared-grid"><button class="shared-tile" data-title="Soft Geometry" data-note="A quiet exploration of form, balance, and negative space." type="button"><span class="shared-art art-mint"><span class="art-orbit"></span><span class="art-cube"></span></span><span class="shared-label">Soft Geometry <span aria-hidden="true">↗</span></span></button><button class="shared-tile" data-title="Warm Space" data-note="A small collection of warmer tones, held together by the same structure." type="button"><span class="shared-art art-sand"><span class="art-orbit"></span><span class="art-cube"></span></span><span class="shared-label">Warm Space <span aria-hidden="true">↗</span></span></button></div><p class="muted shared-help">Open an object. Follow what stays familiar.</p></div><section id="shared-detail" hidden aria-labelledby="shared-title"><button class="btn btn-small shared-back" id="shared-back" type="button">← Collection</button><div id="shared-hero"></div><h2 id="shared-title" tabindex="-1"></h2><p id="shared-description" class="muted"></p><span class="tag">The same element. A new context.</span></section></div>`,
    css: `.shared-demo{max-width:570px;margin:auto}.shared-demo h2{font-size:26px;margin:8px 0 20px;letter-spacing:-.7px}.shared-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}.shared-tile{padding:0!important;border:0!important;text-align:left;background:none!important;min-width:0;cursor:pointer;color:var(--ink)}.shared-art{display:block;height:175px;border-radius:12px;position:relative;overflow:hidden;isolation:isolate;transform-origin:top left}.art-mint{background:#dce9df}.art-sand{background:#eadfce}.art-orbit{position:absolute;width:105px;height:105px;border:1px solid #34563c55;border-radius:50%;left:50%;top:50%;transform:translate(-50%,-50%)}.art-cube{position:absolute;width:64px;height:64px;border-radius:18px;background:#376449;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-15deg);box-shadow:12px 16px 0 #54765b22}.art-sand .art-cube{background:#89674e;transform:translate(-50%,-50%) rotate(15deg)}.shared-label{display:flex;justify-content:space-between;font-size:12px;padding:12px 0 0;font-weight:600}.shared-help{font-size:11px;margin-top:22px}.shared-back{margin-bottom:15px}#shared-hero .shared-art{height:240px}#shared-detail h2{margin-bottom:8px}#shared-description{font-size:13px;line-height:1.6;margin:0 0 18px}#shared-detail[hidden],#shared-gallery[hidden]{display:none}@media(max-width:360px){.shared-art{height:145px}.shared-grid{gap:10px}.shared-label{font-size:10px}#shared-hero .shared-art{height:190px}}html[data-compact="true"] .shared-demo h2{font-size:21px;margin-bottom:12px}html[data-compact="true"] .shared-art{height:118px}html[data-compact="true"] .shared-help{display:none}`,
    setup: function () {
      let owner = null;
      let art = null;
      let movement = null;
      const gallery = $('#shared-gallery');
      const detail = $('#shared-detail');
      const hero = $('#shared-hero');
      const flip = first => {
        const last = art.getBoundingClientRect();
        if (!last.width || !last.height) return;
        movement = animate(art, [
          { transform: `translate(${first.left - last.left}px,${first.top - last.top}px) scale(${first.width / last.width},${first.height / last.height})` },
          { transform: 'none' },
        ], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
      };
      $$('.shared-tile').forEach(tile => tile.addEventListener('click', () => {
        movement?.cancel();
        owner = tile;
        art = tile.querySelector('.shared-art');
        const first = art.getBoundingClientRect();
        $('#shared-title').textContent = tile.dataset.title;
        $('#shared-description').textContent = tile.dataset.note;
        gallery.hidden = true;
        detail.hidden = false;
        hero.append(art);
        flip(first);
        $('#shared-back').focus({ preventScroll: true });
        announce(tile.dataset.title + ' details opened.');
      }));
      $('#shared-back').addEventListener('click', () => {
        if (!owner || !art) return;
        movement?.cancel();
        const first = art.getBoundingClientRect();
        detail.hidden = true;
        gallery.hidden = false;
        owner.prepend(art);
        flip(first);
        owner.focus({ preventScroll: true });
        announce('Returned to the collection.');
      });
    },
    usage: 'Pakai shared element ketika pengguna membuka objek yang punya identitas visual: gambar produk, album, dokumen, atau kartu. Contoh ini memindahkan node DOM yang sama dan menghitung posisi awal serta akhirnya (First, Last, Invert, Play), sehingga hubungan daftar-detail tetap jelas.',
    steps: ['Buka Soft Geometry atau Warm Space.', 'Perhatikan objek yang sama membesar ke area detail.', 'Tekan Collection; fokus kembali ke item yang tadi dibuka.'],
    accessibility: ['Item koleksi berupa tombol berlabel.', 'Fokus dipindahkan ke tombol kembali saat detail terbuka dan dipulihkan setelah menutup.', 'Tanpa gerak, navigasi dan detail tetap bekerja.'],
    performance: ['Layout dibaca sebelum dan sesudah perubahan, lalu animasi memakai transform.', 'Tidak ada dependensi pada View Transition API.', 'Membatalkan transisi aktif sebelum memulai yang berikutnya.'],
    principles: [{ title: 'Preserve identity', body: 'Konten yang sama menjadi penanda lokasi selama konteks berubah.' }, { title: 'Progressive motion', body: 'Perubahan tampilan selesai meskipun browser tidak menjalankan animasi.' }],
    related: ['page-transition', 'master-detail'], sources: motionSources,
  },
  {
    id: 'shape-morph', category: 'motion', title: 'A shape that responds',
    summary: 'Satu bentuk mengubah sudut dan orientasi untuk memperjelas state pilihan.',
    tags: ['morph', 'shape', 'border radius', 'state'],
    html: `<div class="morph-demo stack"><p class="eyebrow">SAME OBJECT / THREE EXPRESSIONS</p><div class="morph-stage"><div class="morph-grid" aria-hidden="true"></div><div class="morph-object" aria-hidden="true"><span>r.</span></div></div><div class="morph-options" role="group" aria-label="Shape"><button type="button" data-shape="soft" aria-pressed="true">Soft</button><button type="button" data-shape="round" aria-pressed="false">Round</button><button type="button" data-shape="sharp" aria-pressed="false">Sharp</button></div><p class="morph-caption muted" id="morph-caption">Soft corners. A welcoming default.</p></div>`,
    css: `.morph-demo{max-width:500px;margin:auto;gap:18px}.morph-demo>.eyebrow{text-align:center}.morph-stage{height:230px;display:grid;place-items:center;position:relative}.morph-grid{position:absolute;inset:0;background-image:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);background-size:30px 30px;mask-image:radial-gradient(ellipse at center,#000,transparent 65%);opacity:.65}.morph-object{width:126px;height:126px;border-radius:30px;background:var(--accent);color:white;display:grid;place-items:center;position:relative;box-shadow:0 12px 26px #00000010}[data-theme="dark"] .morph-object{color:#17301e}.morph-object span{font-size:45px;font-weight:650;letter-spacing:-4px}.morph-options{display:flex;width:fit-content;margin:auto;background:var(--surface-2);border:1px solid var(--line);padding:4px;gap:3px;border-radius:12px}.morph-options button{border:0;background:transparent;color:var(--muted);font-size:12px;min-width:76px;min-height:40px;border-radius:8px;cursor:pointer}.morph-options button[aria-pressed="true"]{background:var(--surface);color:var(--ink);box-shadow:0 2px 5px #00000008}.morph-caption{text-align:center;font-size:12px;min-height:20px}html[data-compact="true"] .morph-stage{height:150px}html[data-compact="true"] .morph-object{width:95px;height:95px}html[data-compact="true"] .morph-caption{display:none}html[data-compact="true"] .morph-options button{min-height:32px;min-width:65px}`,
    setup: function () {
      const object = $('.morph-object');
      const states = {
        soft: { borderRadius: '30px', transform: 'rotate(0deg)', text: 'Soft corners. A welcoming default.' },
        round: { borderRadius: '63px', transform: 'rotate(0deg)', text: 'A circle. Continuous and approachable.' },
        sharp: { borderRadius: '8px', transform: 'rotate(12deg)', text: 'Sharper edges. A more deliberate stance.' },
      };
      let movement;
      $$('.morph-options button').forEach(button => button.addEventListener('click', () => {
        const computed = getComputedStyle(object);
        const from = { borderRadius: computed.borderRadius, transform: computed.transform };
        movement?.cancel();
        const state = states[button.dataset.shape];
        object.style.borderRadius = state.borderRadius;
        object.style.transform = state.transform;
        movement = animate(object, [from, { borderRadius: state.borderRadius, transform: state.transform }], { duration: 360, easing: 'cubic-bezier(.2,.8,.2,1)' });
        $$('.morph-options button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        $('#morph-caption').textContent = state.text;
        announce(button.textContent + ' shape selected.');
      }));
    },
    usage: 'Morph berguna untuk menghubungkan beberapa bentuk dari objek yang sama, misalnya tombol yang berubah menjadi indikator atau perubahan mode. Demo ini menginterpolasi border-radius dan transform; ini bukan interpolasi path SVG arbitrer.',
    steps: ['Pilih Soft, Round, dan Sharp.', 'Ganti pilihan sebelum transisi selesai untuk melihat respons yang dapat diinterupsi.', 'Coba dengan reduced motion; bentuk akhir tetap jelas.'],
    accessibility: ['Pilihan memakai aria-pressed dan label teks.', 'Objek visual dekoratif disembunyikan dari pembaca layar.', 'Deskripsi state tersedia sebagai teks, bukan hanya bentuk.'],
    performance: ['Rotasi memakai transform.', 'Border-radius dapat memicu paint; batasi pada objek kecil seperti contoh ini.', 'Tidak menerapkan will-change permanen ke seluruh halaman.'],
    principles: [{ title: 'One object, many states', body: 'Perubahan bentuk terasa masuk akal saat identitas elemen tetap sama.' }, { title: 'Small, intentional change', body: 'Gunakan morph untuk menjelaskan state; hindari transformasi dekoratif yang mengalihkan tugas.' }],
    related: ['micro-feedback', 'shared-element'], sources: motionSources,
  },
  {
    id: 'stagger-reveal', category: 'motion', title: 'A gentle sequence',
    summary: 'Urutkan kemunculan isi dengan jeda kecil tanpa menunda akses ke konten.',
    tags: ['stagger', 'reveal', 'sequence', 'list'],
    html: `<div class="stagger-demo stack"><div class="row stagger-head"><div><p class="eyebrow">YOUR WORKSPACE</p><h2>Make room for good work.</h2></div><button type="button" class="btn btn-small" id="stagger-replay" aria-label="Replay list entrance">↻ Replay</button></div><div class="stagger-list"><div class="stagger-item"><span class="stagger-mark mark-one" aria-hidden="true">01</span><div><strong>A clear starting point</strong><p>Bring structure to a new idea.</p></div><span aria-hidden="true">↗</span></div><div class="stagger-item"><span class="stagger-mark mark-two" aria-hidden="true">02</span><div><strong>A little room to explore</strong><p>Try the direction that feels right.</p></div><span aria-hidden="true">↗</span></div><div class="stagger-item"><span class="stagger-mark mark-three" aria-hidden="true">03</span><div><strong>The details that matter</strong><p>Refine it, one decision at a time.</p></div><span aria-hidden="true">↗</span></div></div><label class="stagger-setting" for="stagger-gap">Stagger interval <output id="stagger-value">50 ms</output><input id="stagger-gap" type="range" min="0" max="100" step="10" value="50"></label></div>`,
    css: `.stagger-demo{max-width:600px;margin:auto;gap:22px}.stagger-head{justify-content:space-between;gap:14px}.stagger-head h2{font-size:24px;letter-spacing:-.6px;margin:6px 0}.stagger-head .btn{flex-shrink:0}.stagger-list{display:grid;gap:10px}.stagger-item{display:flex;align-items:center;gap:15px;border:1px solid var(--line);padding:17px;border-radius:12px;background:var(--surface)}.stagger-item>div{flex:1}.stagger-item strong{display:block;font-size:13px}.stagger-item p{font-size:11px;color:var(--muted);margin:5px 0 0}.stagger-item>span:last-child{color:var(--muted)}.stagger-mark{display:grid;place-items:center;flex-shrink:0;width:40px;height:40px;border-radius:12px;font-size:10px;font-variant-numeric:tabular-nums;color:#304b38}.mark-one{background:#e0eade}.mark-two{background:#ece5d9}.mark-three{background:#dce4e8}.stagger-setting{font-size:11px;display:block}.stagger-setting output{float:right;color:var(--muted)}.stagger-setting input{width:100%;min-height:25px;display:block;margin-top:8px;accent-color:var(--accent)}@media(max-width:380px){.stagger-head h2{font-size:19px}.stagger-head{align-items:start}.stagger-item{padding:12px;gap:10px}.stagger-item strong{font-size:12px}.stagger-item p{font-size:10px}}html[data-compact="true"] .stagger-setting{display:none}html[data-compact="true"] .stagger-head h2{font-size:18px}html[data-compact="true"] .stagger-head .btn{display:none}html[data-compact="true"] .stagger-item{padding:10px}html[data-compact="true"] .stagger-demo{gap:12px}`,
    setup: function () {
      const gap = $('#stagger-gap');
      let movements = [];
      gap.addEventListener('input', () => { $('#stagger-value').textContent = gap.value + ' ms'; });
      $('#stagger-replay').addEventListener('click', () => {
        movements.forEach(a => a?.cancel());
        movements = $$('.stagger-item').map((item, index) => animate(item,
          [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 280, delay: Number(gap.value) * index, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
        announce(motionAllowed() ? 'Sequence replayed.' : 'Reduced motion: all items remain visible.');
      });
    },
    usage: 'Pakai stagger untuk memberi urutan pada sekelompok kecil elemen yang baru muncul bersama. Jaga total waktu singkat. Jangan menyembunyikan daftar panjang sambil menunggu setiap baris selesai; contoh ini hanya bergerak saat Replay ditekan dan kontennya sudah tersedia sejak awal.',
    steps: ['Tekan Replay dan ikuti urutan tiga baris.', 'Bandingkan interval 0 ms, 50 ms, dan 100 ms.', 'Aktifkan reduced motion; seluruh isi langsung tersedia.'],
    accessibility: ['Konten sudah ada di DOM tanpa menunggu animasi.', 'Tidak ada autoplay, kedipan, atau urutan tanpa akhir.', 'Pengaturan gerak mengikuti preferensi reduced motion.'],
    performance: ['Hanya opacity dan transform yang berubah.', 'Jumlah elemen dan jeda total dibatasi.', 'Replay membatalkan animasi lama agar tidak menumpuk.'],
    principles: [{ title: 'A short rhythm', body: 'Jeda membantu membagi perhatian tanpa menjadi penghalang.' }, { title: 'Content first', body: 'Informasi harus tersedia sekalipun animasi tidak pernah dijalankan.' }],
    related: ['async-states', 'easing-lab'], sources: motionSources,
  },
  {
    id: 'micro-feedback', category: 'motion', title: 'Small actions, clear answers',
    summary: 'Simpan, sukai, dan salin dengan feedback yang sesuai hasil tindakan.',
    tags: ['microinteraction', 'feedback', 'copy', 'favorite', 'save'], featured: true,
    html: `<div class="micro-demo"><div class="micro-art" aria-hidden="true"><div class="micro-ring"></div><div class="micro-ring ring-two"></div><span>Less, but considered.</span></div><div class="micro-info"><div><p class="eyebrow">FIELD NOTES / VOL. 01</p><h2>The little details.</h2></div><button type="button" class="micro-like" id="micro-like" aria-label="Like this note" aria-pressed="false"><svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path d="M20.4 4.6a5.5 5.5 0 0 0-7.8 0l-.6.6-.6-.6a5.5 5.5 0 0 0-7.8 7.8L12 21l8.4-8.6a5.5 5.5 0 0 0 0-7.8Z"/></svg></button></div><p class="micro-description muted">A collection of small decisions that make an interface feel considered.</p><div class="micro-actions"><button type="button" class="btn btn-primary" id="micro-save" aria-pressed="false">Save to collection</button><button type="button" class="btn" id="micro-copy">Copy note</button></div><p class="micro-status muted" id="micro-status" role="status">Every action deserves a clear response.</p><textarea id="micro-fallback" class="micro-fallback" readonly hidden aria-label="Note text for manual copying"></textarea></div>`,
    css: `.micro-demo{max-width:450px;margin:auto}.micro-art{height:180px;border-radius:14px;background:#e6ebe3;position:relative;overflow:hidden;display:flex;align-items:end;padding:20px;color:#344d3c}.micro-art>span{font-family:Georgia,serif;font-size:23px;position:relative;z-index:1;letter-spacing:-.6px}.micro-ring{position:absolute;width:145px;height:145px;right:35px;top:-40px;border:20px solid #8b9e8655;border-radius:50%}.ring-two{right:-55px;top:40px;border-color:#b7c2ab99}.micro-info{display:flex;justify-content:space-between;align-items:center;margin-top:22px}.micro-info h2{margin:6px 0;font-size:24px;letter-spacing:-.6px}.micro-like{display:grid;place-items:center;width:44px;height:44px;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:50%;cursor:pointer}.micro-like svg{fill:transparent;stroke:currentColor;stroke-width:1.5}.micro-like[aria-pressed="true"]{color:var(--danger);border-color:#bd616944;background:#e3acb015}.micro-like[aria-pressed="true"] svg{fill:currentColor}.micro-description{font-size:12px;line-height:1.6;margin:10px 0 20px}.micro-actions{display:flex;gap:9px;flex-wrap:wrap}.micro-status{min-height:28px;font-size:11px;line-height:1.5;margin:16px 0 0}.micro-fallback{width:100%;margin-top:10px;font-size:12px;min-height:90px}html[data-compact="true"] .micro-art{height:110px}html[data-compact="true"] .micro-description,html[data-compact="true"] .micro-status,html[data-compact="true"] .micro-actions{display:none}html[data-compact="true"] .micro-info{margin-top:13px}html[data-compact="true"] .micro-info h2{font-size:20px}`,
    setup: function () {
      let saved = false;
      let liked = false;
      let bounce;
      const status = $('#micro-status');
      $('#micro-like').addEventListener('click', () => {
        liked = !liked;
        const button = $('#micro-like');
        button.setAttribute('aria-pressed', String(liked));
        button.setAttribute('aria-label', liked ? 'Unlike this note' : 'Like this note');
        bounce?.cancel();
        bounce = animate(button, [{ transform: 'scale(1)' }, { transform: 'scale(.88)', offset: .35 }, { transform: 'scale(1.1)', offset: .7 }, { transform: 'scale(1)' }], { duration: 280, easing: 'ease-out' });
        status.textContent = liked ? 'Liked. A small nod to a good idea.' : 'Like removed.';
      });
      $('#micro-save').addEventListener('click', () => {
        saved = !saved;
        $('#micro-save').textContent = saved ? '✓ Saved to collection' : 'Save to collection';
        $('#micro-save').setAttribute('aria-pressed', String(saved));
        status.textContent = saved ? 'Saved in this example. Select again to undo.' : 'Removed from this example collection.';
      });
      $('#micro-copy').addEventListener('click', async () => {
        const content = 'Less, but considered. A collection of small decisions that make an interface feel considered.';
        try {
          if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
          await navigator.clipboard.writeText(content);
          status.textContent = 'Copied to your clipboard.';
          $('#micro-copy').textContent = '✓ Copied';
        } catch {
          const fallback = $('#micro-fallback');
          fallback.hidden = false;
          fallback.value = content;
          fallback.focus();
          fallback.select();
          status.textContent = 'Clipboard access is unavailable. Copy the selected text below.';
        }
      });
    },
    usage: 'Microinteraction harus mengonfirmasi apa yang benar-benar terjadi: status tersimpan, pilihan aktif, atau clipboard berhasil ditulis. Contoh Save hanya menyimpan state sesi demo; tidak ada akun atau layanan server di belakangnya.',
    steps: ['Tekan ikon hati, lalu tekan kembali untuk membatalkan.', 'Pilih Save to collection dan perhatikan perubahan label.', 'Pilih Copy note. Jika izin clipboard ditolak, gunakan teks yang diseleksi sebagai alternatif.'],
    accessibility: ['Tombol hati memiliki nama yang berubah sesuai tindakan berikutnya.', 'aria-pressed menyampaikan state toggle.', 'Status diumumkan lewat role=status; pesan salin hanya sukses setelah operasi clipboard berhasil.'],
    performance: ['Animasi feedback singkat memakai transform.', 'Tidak ada timer kosmetik yang menahan interaksi.', 'Clipboard baru diakses setelah tindakan eksplisit pengguna.'],
    principles: [{ title: 'Honest feedback', body: 'Tampilkan sukses hanya ketika aksi sudah berhasil, lalu sediakan pemulihan jika gagal.' }, { title: 'Keep the label useful', body: 'Teks tombol membantu pengguna memahami hasil dan tindakan yang masih tersedia.' }],
    related: ['button-family', 'optimistic-undo'], sources: [...motionSources, 'https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText'],
  },
  {
    id: 'drag-reorder', category: 'motion', title: 'A list you can move',
    summary: 'Atur prioritas dengan drag handle atau tombol pindah yang setara.',
    tags: ['drag', 'reorder', 'gesture', 'pointer', 'keyboard'],
    html: `<div class="reorder-demo stack"><div><p class="eyebrow">TODAY'S PRIORITIES</p><h2>Put first things first.</h2></div><ol class="reorder-list" id="reorder-list"><li data-key="brief"><button class="reorder-handle" type="button" aria-label="Drag Review the brief" title="Drag to reorder">⠿</button><span class="reorder-copy"><strong>Review the brief</strong><small>Start with the right question.</small></span><span class="reorder-arrows"><button type="button" data-move="-1" aria-label="Move Review the brief up">↑</button><button type="button" data-move="1" aria-label="Move Review the brief down">↓</button></span></li><li data-key="explore"><button class="reorder-handle" type="button" aria-label="Drag Explore directions" title="Drag to reorder">⠿</button><span class="reorder-copy"><strong>Explore directions</strong><small>Leave some space for discovery.</small></span><span class="reorder-arrows"><button type="button" data-move="-1" aria-label="Move Explore directions up">↑</button><button type="button" data-move="1" aria-label="Move Explore directions down">↓</button></span></li><li data-key="refine"><button class="reorder-handle" type="button" aria-label="Drag Refine the details" title="Drag to reorder">⠿</button><span class="reorder-copy"><strong>Refine the details</strong><small>Make the useful feel effortless.</small></span><span class="reorder-arrows"><button type="button" data-move="-1" aria-label="Move Refine the details up">↑</button><button type="button" data-move="1" aria-label="Move Refine the details down">↓</button></span></li></ol><p class="muted reorder-note" id="reorder-status" role="status">Drag a handle, or use the up and down buttons.</p><button class="btn btn-small" id="reorder-reset" type="button">Reset order</button></div>`,
    css: `.reorder-demo{max-width:570px;margin:auto;gap:18px}.reorder-demo h2{font-size:25px;letter-spacing:-.7px;margin:8px 0}.reorder-list{display:grid;gap:9px;margin:0;padding:0;list-style:none}.reorder-list li{display:flex;align-items:center;gap:10px;padding:10px 12px 10px 6px;background:var(--surface);border:1px solid var(--line);border-radius:12px;position:relative;user-select:none}.reorder-list li.is-dragging{z-index:2;border-color:var(--accent);box-shadow:0 8px 18px #00000015;background:var(--accent-soft)}.reorder-handle{width:36px;min-width:36px;height:44px;display:grid;place-items:center;font-size:22px;background:none;border:0;color:var(--muted);cursor:grab;touch-action:none}.reorder-handle:active{cursor:grabbing}.reorder-copy{flex:1;min-width:0}.reorder-copy strong{display:block;font-size:13px}.reorder-copy small{display:block;margin-top:5px;color:var(--muted);font-size:10px}.reorder-arrows{display:flex;gap:4px}.reorder-arrows button{width:36px;min-height:44px;background:var(--surface-2);color:var(--ink);border:1px solid var(--line);border-radius:8px;cursor:pointer}.reorder-arrows button:disabled{opacity:.3;cursor:default}.reorder-note{font-size:11px;line-height:1.5;min-height:17px;margin:0}.reorder-demo>#reorder-reset{justify-self:start}@media(max-width:370px){.reorder-copy strong{font-size:11px}.reorder-copy small{display:none}.reorder-list li{gap:5px;padding-right:8px}.reorder-arrows button{width:32px}.reorder-demo h2{font-size:21px}}html[data-compact="true"] .reorder-note,html[data-compact="true"] #reorder-reset{display:none}html[data-compact="true"] .reorder-list li{padding-top:6px;padding-bottom:6px}html[data-compact="true"] .reorder-copy small{display:none}html[data-compact="true"] .reorder-demo{gap:11px}`,
    setup: function () {
      const list = $('#reorder-list');
      const initial = [...list.children];
      const status = $('#reorder-status');
      let drag = null;
      const update = moved => {
        const items = [...list.children];
        items.forEach((item, index) => {
          item.querySelector('[data-move="-1"]').disabled = index === 0;
          item.querySelector('[data-move="1"]').disabled = index === items.length - 1;
        });
        if (moved) status.textContent = moved.querySelector('strong').textContent + ': position ' + (items.indexOf(moved) + 1) + ' of ' + items.length + '.';
      };
      const shift = (item, direction) => {
        const sibling = direction < 0 ? item.previousElementSibling : item.nextElementSibling;
        if (!sibling) return;
        const before = new Map([...list.children].map(node => [node, node.getBoundingClientRect().top]));
        if (direction < 0) list.insertBefore(item, sibling); else list.insertBefore(sibling, item);
        [...list.children].forEach(node => animate(node, [{ transform: `translateY(${before.get(node) - node.getBoundingClientRect().top}px)` }, { transform: 'translateY(0)' }], { duration: 190, easing: 'ease-out' }));
        update(item);
      };
      list.addEventListener('click', event => {
        const button = event.target.closest('[data-move]');
        if (button) {
          const item = button.closest('li');
          shift(item, Number(button.dataset.move));
          if (button.disabled) item.querySelector('.reorder-handle').focus();
        }
      });
      list.addEventListener('pointerdown', event => {
        const handle = event.target.closest('.reorder-handle');
        if (!handle || event.button !== 0) return;
        const item = handle.closest('li');
        drag = { item, handle, pointer: event.pointerId, startY: event.clientY, original: [...list.children] };
        handle.setPointerCapture(event.pointerId);
        item.classList.add('is-dragging');
      });
      document.addEventListener('pointermove', event => {
        if (!drag || event.pointerId !== drag.pointer) return;
        const siblings = [...list.children].filter(item => item !== drag.item);
        const before = siblings.find(item => event.clientY < item.getBoundingClientRect().top + item.getBoundingClientRect().height / 2);
        if (before) list.insertBefore(drag.item, before); else list.append(drag.item);
        try { drag.handle.setPointerCapture(event.pointerId); } catch {}
      });
      const finish = (cancelled = false) => {
        if (!drag) return;
        const { item, handle, pointer, original } = drag;
        if (cancelled) original.forEach(node => list.append(node));
        item.classList.remove('is-dragging');
        try { if (handle.hasPointerCapture(pointer)) handle.releasePointerCapture(pointer); } catch {}
        drag = null;
        update(item);
        if (cancelled) status.textContent = 'Reorder cancelled. Original order restored.';
      };
      document.addEventListener('pointerup', () => finish());
      document.addEventListener('pointercancel', () => finish(true));
      document.addEventListener('keydown', event => { if (event.key === 'Escape' && drag) { event.preventDefault(); finish(true); } });
      $('#reorder-reset').addEventListener('click', () => { finish(true); initial.forEach(item => list.append(item)); update(); status.textContent = 'Original order restored.'; });
      update();
    },
    usage: 'Gunakan reorder untuk urutan prioritas, antrean, atau susunan konten. Drag hanyalah salah satu cara: tombol Move up dan Move down menyediakan alternatif klik, tap, dan keyboard dengan hasil yang sama. Urutan ini hanya berlaku di sesi contoh.',
    steps: ['Seret handle titik ke atas atau bawah.', 'Coba memindahkan item memakai tombol panah.', 'Tekan Escape saat menyeret untuk membatalkan, atau Reset order untuk mengulang.'],
    accessibility: ['Semua tombol punya label yang menyebut item dan arah.', 'Alternatif non-drag dapat digunakan dengan pointer maupun keyboard.', 'State urutan diumumkan melalui role=status; tombol batas dinonaktifkan.', 'Pembaca layar perlu diuji pada platform target sebelum dipakai di produk.'],
    performance: ['Animasi perubahan lewat tombol memakai FLIP dan transform.', 'touch-action:none hanya pada handle, sehingga area lainnya tetap bisa di-scroll.', 'Pointer capture memastikan drag tetap diikuti saat pointer keluar handle.'],
    principles: [{ title: 'Equivalent actions', body: 'Gestur yang menarik tetap harus punya alternatif yang mudah ditemukan.' }, { title: 'Recoverable movement', body: 'Pembatalan mengembalikan urutan; posisi baru diberi feedback teks.' }],
    related: ['spring-lab', 'keyboard-focus'], sources: [...motionSources, 'https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html'],
  },
  {
    id: 'page-transition', category: 'motion', title: 'Move between moments',
    summary: 'Navigasi lokal menjaga arah, identitas halaman, dan fokus pengguna.',
    tags: ['page transition', 'navigation', 'view transition', 'crossfade'],
    html: `<div class="pages-demo"><div class="pages-nav" role="group" aria-label="Example page"><span class="pages-wordmark">studio / notes</span><button type="button" data-page="overview" aria-pressed="true">Overview</button><button type="button" data-page="activity" aria-pressed="false">Activity</button></div><div class="pages-viewport"><section class="page-view" id="page-overview" aria-labelledby="overview-title"><p class="eyebrow">A QUIETER WORKSPACE</p><h2 id="overview-title" tabindex="-1">Good morning,<br>make something good.</h2><div class="pages-stats"><div><span>IN PROGRESS</span><strong>08</strong><small>Ideas taking shape</small></div><div><span>THIS WEEK</span><strong>12</strong><small>Small things finished</small></div></div><button class="btn btn-primary" id="page-see-activity" type="button">View activity <span aria-hidden="true">→</span></button></section><section class="page-view" id="page-activity" hidden aria-labelledby="activity-title"><p class="eyebrow">A LITTLE PROGRESS, EVERY DAY</p><h2 id="activity-title" tabindex="-1">Your recent work.</h2><div class="pages-activity"><div><span class="activity-dot"></span><p><strong>Refined the motion language</strong><small>Today · Design system</small></p></div><div><span class="activity-dot"></span><p><strong>Made room for empty states</strong><small>Yesterday · Product flows</small></p></div><div><span class="activity-dot"></span><p><strong>Started with the foundations</strong><small>Monday · Typography & spacing</small></p></div></div><button class="btn" id="page-back" type="button">← Back to overview</button></section></div><p class="pages-status muted" id="pages-status" role="status">Local preview · no server navigation</p></div>`,
    css: `.pages-demo{max-width:650px;margin:auto;border:1px solid var(--line);border-radius:16px;overflow:hidden;background:var(--surface)}.pages-nav{display:flex;align-items:center;gap:5px;border-bottom:1px solid var(--line);padding:12px 18px}.pages-wordmark{font-size:13px;font-weight:650;letter-spacing:-.4px;flex:1}.pages-nav button{border:0;background:transparent;color:var(--muted);border-radius:7px;min-height:36px;padding:7px 10px;font-size:11px;cursor:pointer}.pages-nav button[aria-pressed="true"]{background:var(--surface-2);color:var(--ink)}.pages-viewport{min-height:320px;padding:27px;position:relative;overflow:hidden}.page-view h2{font-size:30px;letter-spacing:-1px;line-height:1.12;margin:10px 0 24px;outline-offset:5px}.page-view[hidden]{display:none}.pages-stats{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin:0 0 22px}.pages-stats>div{display:grid;gap:6px}.pages-stats span{font-size:9px;letter-spacing:1px;color:var(--muted)}.pages-stats strong{font-size:39px;line-height:1.1;letter-spacing:-2px;font-weight:500}.pages-stats small{font-size:10px;color:var(--muted)}.pages-activity{display:grid;gap:17px;margin-bottom:22px}.pages-activity>div{display:flex;align-items:start;gap:12px}.pages-activity p{margin:0}.pages-activity strong{font-size:12px;display:block}.pages-activity small{font-size:10px;display:block;color:var(--muted);margin-top:4px}.activity-dot{width:7px;height:7px;background:var(--accent);border-radius:50%;margin-top:4px;flex-shrink:0}.pages-status{font-size:10px;margin:0;padding:12px 27px;border-top:1px solid var(--line)}@media(max-width:380px){.pages-nav{padding:10px}.pages-wordmark{font-size:11px}.pages-nav button{font-size:10px;padding:6px}.pages-viewport{padding:22px 18px}.page-view h2{font-size:25px}.pages-status{padding:12px 18px}}html[data-compact="true"] .pages-viewport{padding:17px;min-height:0}html[data-compact="true"] .page-view h2{font-size:22px;margin:8px 0 15px}html[data-compact="true"] .pages-stats strong{font-size:26px}html[data-compact="true"] .pages-stats{margin-bottom:0}html[data-compact="true"] .page-view>.btn,html[data-compact="true"] .pages-status{display:none}`,
    setup: function () {
      let current = 'overview';
      let movement;
      const navigate = page => {
        if (page === current) return;
        const forward = page === 'activity';
        current = page;
        movement?.cancel();
        $$('.page-view').forEach(view => { view.hidden = view.id !== 'page-' + page; });
        $$('.pages-nav button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.page === page)));
        const view = $('#page-' + page);
        movement = animate(view, [{ opacity: 0, transform: `translateX(${forward ? 16 : -16}px)` }, { opacity: 1, transform: 'translateX(0)' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
        view.querySelector('h2').focus({ preventScroll: true });
        $('#pages-status').textContent = (forward ? 'Activity' : 'Overview') + ' page · local preview';
      };
      $$('.pages-nav button').forEach(button => button.addEventListener('click', () => navigate(button.dataset.page)));
      $('#page-see-activity').addEventListener('click', () => navigate('activity'));
      $('#page-back').addEventListener('click', () => navigate('overview'));
    },
    usage: 'Pakai transisi halaman singkat untuk menghubungkan konteks saat pengguna berpindah. Demo ini memakai perpindahan lokal dengan fade dan sedikit pergeseran; navigasi aplikasi produksi tetap perlu URL, riwayat, dan pengelolaan fokus sesuai router yang digunakan.',
    steps: ['Pilih View activity atau tombol Activity di navigasi.', 'Pilih Back to overview dan perhatikan arah transisinya.', 'Navigasikan memakai Tab dan Enter; judul halaman menjadi tujuan fokus.'],
    accessibility: ['Halaman tidak aktif memakai hidden, sehingga tidak masuk urutan fokus.', 'Judul halaman baru menerima fokus tanpa menggulir secara mendadak.', 'Navigasi tetap berfungsi dengan reduced motion.'],
    performance: ['Satu animasi singkat pada konten aktif.', 'Animasi sebelumnya dibatalkan jika tujuan berubah.', 'Tidak menunda perubahan state atau menunggu animasi sebelum menerima input.'],
    principles: [{ title: 'Direction adds meaning', body: 'Perubahan arah membantu menjelaskan maju dan kembali.' }, { title: 'Navigation before decoration', body: 'Konten dan fokus berpindah lebih dulu; animasi memperjelas perubahan yang sudah terjadi.' }],
    related: ['shared-element', 'mobile-navigation'], sources: motionSources,
  },
];
