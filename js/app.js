/* Jelajah Lampung: ilustrasi, navigasi, rencana perjalanan, dan logika tiap halaman */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }};
const ALL = [...WISATA, ...KULINER], byId = id => ALL.find(i => i.id === id);
const trip = () => store.get('jl_trip', []);
const H = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const rnd = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/* Ilustrasi digambar lewat kode; isi field "foto" di data.js untuk memakai foto asli */
let sid = 0;
function scene(it, seed = 0) {
  if (it.foto) return `<img src="${it.foto}" alt="${it.nama}" loading="lazy">`;
  const [a, b, sun, far, near] = it.pal, r = rnd(H(it.id) + seed), g = 'g' + (++sid);
  const ridge = (y, col, amp) => { let d = `M0 300 L0 ${y}`; for (let x = 0; x < 400; x += 40) d += ` L${x + 20} ${y - r() * amp} L${x + 40} ${y + r() * amp * .4}`; return `<path d="${d} L400 300Z" fill="${col}"/>`; };
  let o = '';
  switch (it.scene) {
    case 'pantai': o = `<circle cx="${120 + r() * 160}" cy="120" r="34" fill="${sun}"/><rect y="170" width="400" height="130" fill="${far}"/>` +
      [0, 1, 2, 3].map(i => `<path d="M0 ${185 + i * 18} q50 -10 100 0 t100 0 t100 0 t100 0" fill="none" stroke="#fff" stroke-opacity="${.55 - i * .12}" stroke-width="3"/>`).join('') +
      `<path d="M0 300V${250 - r() * 10}q120-40 260-20t140-15V300Z" fill="${near}"/>`; break;
    case 'gunung': o = `<circle cx="${80 + r() * 240}" cy="90" r="28" fill="${sun}"/>` + ridge(190, far, 80) + ridge(245, near, 50); break;
    case 'danau': o = `<circle cx="${60 + r() * 100}" cy="80" r="26" fill="${sun}"/>` + ridge(150, far, 60) + `<rect y="175" width="400" height="125" fill="${near}"/>` +
      [0, 1, 2, 3, 4].map(i => `<rect x="${30 + r() * 220}" y="${190 + i * 20}" width="${60 + r() * 110}" height="3" fill="#fff" opacity=".4"/>`).join(''); break;
    case 'pulau': o = `<circle cx="${280 - r() * 60}" cy="90" r="30" fill="${sun}"/><rect y="150" width="400" height="150" fill="${far}"/>` +
      [0, 1, 2].map(i => { const x = 20 + i * 130 + r() * 40, w = 90 + r() * 60, h = 30 + r() * 40; return `<path d="M${x} 150 q${w / 2} -${h * 2} ${w} 0Z" fill="${near}"/>`; }).join('') +
      `<path d="M120 235l70 0-12 16h-46z" fill="#fff"/><path d="M155 235V205l22 30z" fill="${sun}"/>`; break;
    case 'hutan': o = `<circle cx="320" cy="80" r="30" fill="${sun}"/>` +
      [...Array(14)].map((_, i) => { const x = i * 30 - 6 + r() * 10, h = 70 + r() * 70; return `<path d="M${x} 300L${x + 16} ${300 - h}L${x + 32} 300Z" fill="${far}"/>`; }).join('') +
      `<g fill="${near}" transform="translate(${70 + r() * 150} 185)"><ellipse cx="40" cy="30" rx="44" ry="27"/><circle cx="90" cy="18" r="18"/><path d="M100 24q16 8 10 38" stroke="${near}" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="12" y="46" width="12" height="38"/><rect x="60" y="46" width="12" height="38"/></g>` +
      `<rect y="262" width="400" height="38" fill="${near}"/>`; break;
    case 'kuliner': o = `<circle cx="200" cy="165" r="112" fill="#fff" opacity=".92"/><circle cx="200" cy="165" r="86" fill="${far}"/>` +
      [...Array(16)].map(() => { const t = r() * 6.28, d = r() * 70; return `<circle cx="${200 + Math.cos(t) * d}" cy="${165 + Math.sin(t) * d}" r="${5 + r() * 9}" fill="${r() > .5 ? near : sun}" opacity=".9"/>`; }).join('') +
      `<path d="M150 62c-14-14 14-22 0-40M200 58c-14-14 14-22 0-40M250 62c-14-14 14-22 0-40" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>`; break;
  }
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustrasi ${it.nama}"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="300" fill="url(#${g})"/>${o}</svg>`;
}

/* rencana perjalanan */
const saveBtn = id => `<button type="button" class="save" data-save="${id}" aria-pressed="false">Simpan ke rencana</button>`;
function sync() { const t = trip(); $$('[data-save]').forEach(b => { const on = t.includes(b.dataset.save); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Tersimpan di rencana' : 'Simpan ke rencana'; });
  $$('.badge').forEach(b => { b.textContent = t.length; b.hidden = !t.length; }); document.dispatchEvent(new Event('tripchange')); }
function setTrip(t) { store.set('jl_trip', t); sync(); }
document.addEventListener('click', e => { const b = e.target.closest('[data-save]'); if (!b) return; const t = trip(), id = b.dataset.save;
  setTrip(t.includes(id) ? t.filter(x => x !== id) : [...t, id]); toast(trip().includes(id) ? `${byId(id).nama} masuk rencana` : `${byId(id).nama} dihapus dari rencana`); });
let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2400); }

const card = (it, big) => `<article class="story${big ? ' big' : ''}"><a class="art" href="detail.html?id=${it.id}" aria-label="Baca ${it.nama}">${scene(it)}<span class="stamp">${it.daerah}</span></a>
  <div class="txt"><p class="kat">${it.kategori}</p><h3><a href="detail.html?id=${it.id}">${it.nama}</a></h3><p>${it.ringkas}</p>${saveBtn(it.id)}</div></article>`;

const NAV = [['index.html', 'Beranda', 'home'], ['wisata.html', 'Wisata', 'wisata'], ['kuliner.html', 'Kuliner', 'kuliner'], ['peta.html', 'Peta & Rute', 'peta'], ['tentang.html', 'Tentang', 'tentang']];
function layout() {
  const cur = document.body.dataset.page;
  $('#top').innerHTML = `<div class="wrap"><a class="brand" href="index.html">Jelajah Lampung</a><nav id="nav" aria-label="Navigasi utama">${NAV.map(([h, t, k]) => `<a href="${h}" ${k === cur ? 'aria-current="page"' : ''}>${t}${k === 'peta' ? '<span class="badge" hidden>0</span>' : ''}</a>`).join('')}</nav><button id="burger" type="button" aria-expanded="false" aria-controls="nav">Menu</button></div>`;
  $('#foot').innerHTML = `<div class="wrap"><p>Jelajah Lampung &copy; 2026. Proyek Desain Web: konten dan gambar bersifat simulasi. Cek informasi terbaru ke pengelola sebelum berkunjung.</p></div>`;
  document.body.insertAdjacentHTML('beforeend', '<div id="toast" role="status" aria-live="polite"></div>');
  $('#burger').onclick = e => { const o = $('#nav').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); };
}

const pages = {
  home() {
    $('#lead').innerHTML = `<a class="art" href="detail.html?id=way-kambas" aria-label="Baca Way Kambas">${scene(byId('way-kambas'))}<span class="stamp">Cerita sampul</span></a>
      <div class="cap"><h2>Bertemu gajah di hutan Way Kambas</h2><p>Satu pagi di kawasan konservasi tempat gajah sumatera masih dirawat dan dijaga.</p><a class="btn" href="detail.html?id=way-kambas">Baca ceritanya</a></div>`;
    $('#side').innerHTML = ['pahawang', 'seruit', 'anak-krakatau', 'kopi-robusta'].map(id => { const i = byId(id); return `<article><p class="kat">${i.kategori}</p><h3><a href="detail.html?id=${id}">${i.nama}</a></h3><p>${i.ringkas}</p></article>`; }).join('');
    $('#wisata').innerHTML = ['tanjung-setia', 'kiluan', 'ranau'].map((id, n) => card(byId(id), n === 0)).join('');
    $('#kuliner').innerHTML = ['seruit', 'gulai-taboh', 'keripik-pisang'].map(id => card(byId(id))).join('');
    $('#tdate').textContent = new Date().toLocaleDateString('id-ID', {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'});
  },

  list() {
    const type = document.body.dataset.type, data = type === 'wisata' ? WISATA : KULINER;
    let kat = 'Semua', q = '', dae = '';
    const kats = ['Semua', ...new Set(data.map(i => i.kategori))], daes = [...new Set(data.map(i => i.daerah))].sort();
    $('#chips').innerHTML = kats.map(k => `<button type="button" class="chip" aria-pressed="${k === kat}" data-k="${k}">${k}</button>`).join('');
    $('#dae').innerHTML = '<option value="">Semua daerah</option>' + daes.map(d => `<option>${d}</option>`).join('');
    const render = () => { const l = data.filter(i => (kat === 'Semua' || i.kategori === kat) && (!dae || i.daerah === dae) && (i.nama + i.ringkas).toLowerCase().includes(q));
      $('#n').textContent = `${l.length} tulisan`; $('#out').innerHTML = l.length ? l.map((i, n) => card(i, n === 0 && l.length > 2)).join('') : '<div class="empty">Belum ada yang cocok. Coba hapus filter atau ganti kata kunci.</div>'; sync(); };
    $('#chips').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; kat = b.dataset.k; $$('.chip').forEach(c => c.setAttribute('aria-pressed', c === b)); render(); };
    $('#q').oninput = e => { q = e.target.value.trim().toLowerCase(); render(); };
    $('#dae').onchange = e => { dae = e.target.value; render(); };
    render();
  },

  detail() {
    const it = byId(new URLSearchParams(location.search).get('id')), box = $('#article');
    if (!it) { box.innerHTML = '<div class="empty" style="margin:3rem 0">Tulisan tidak ditemukan. <a href="index.html">Kembali ke beranda</a>.</div>'; return; }
    document.title = `${it.nama} | Jelajah Lampung`;
    const w = it.tipe === 'wisata';
    box.innerHTML = `<p class="crumb"><a href="${it.tipe}.html">${w ? 'Wisata' : 'Kuliner'}</a> / ${it.kategori}</p>
      <div class="art-h"><h1>${it.nama}</h1><p class="dek">${it.ringkas}</p></div>
      <div class="arthero">${scene(it)}<span class="stamp">${it.daerah}</span></div>
      <div class="article"><div class="body">${it.isi.map(p => `<p>${p}</p>`).join('')}<blockquote>${it.kutip}</blockquote>
        <h2>Catatan sebelum ${w ? 'berangkat' : 'mencicipi'}</h2><ul>${it.tips.map(t => `<li>${t}</li>`).join('')}</ul>
        <h2>Galeri</h2><div class="gal">${[1, 2, 3].map(n => `<button type="button" data-g="${n}" aria-label="Perbesar gambar ${n}"><span class="art">${scene(it, n)}</span></button>`).join('')}</div></div>
        <aside class="facts"><h2>Sekilas</h2><dl>${Object.entries(it.fakta).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl><p style="margin-top:1.2rem">${saveBtn(it.id)}</p>${w ? '<a class="btn alt" href="peta.html">Lihat di peta</a>' : ''}</aside></div>`;
    $$('[data-g]').forEach(b => b.onclick = () => { $('#lbimg').innerHTML = `<div class="art">${scene(it, +b.dataset.g)}</div>`; $('#lb').showModal(); });
    $('#more').innerHTML = ALL.filter(x => x.tipe === it.tipe && x.id !== it.id).slice(0, 3).map(x => card(x)).join('');
    sync();
  },

  peta() {
    let sel = null;
    const mapEl = $('#pins'), route = $('#route');
    mapEl.innerHTML = WISATA.map(i => `<button type="button" class="pin ${i.x > 50 ? 'l' : ''}" data-p="${i.id}" style="left:${i.x}%;top:${i.y / 1.1}%" aria-pressed="false" aria-label="${i.nama}"><span>${i.nama.replace('Taman Nasional ', '').replace('Pantai ', '').replace('Pulau ', '').replace('Teluk ', '').replace('Danau ', '')}</span></button>`).join('');
    const info = () => { const i = sel && byId(sel);
      $('#info').innerHTML = i ? `<div class="art" style="aspect-ratio:16/9;margin-bottom:.8rem">${scene(i)}</div><h2>${i.nama}</h2><p>${i.ringkas}</p><p>${saveBtn(i.id)} &nbsp; <a href="detail.html?id=${i.id}">Baca selengkapnya</a></p>` : '<h2>Pilih tempat</h2><p>Klik salah satu titik di peta untuk melihat ringkasannya. Peta ini skematis dan tidak sesuai skala.</p>'; sync(); };
    const plan = () => { const t = trip(), pts = t.map(byId).filter(i => i && i.tipe === 'wisata');
      $$('.pin').forEach(p => p.setAttribute('aria-pressed', t.includes(p.dataset.p)));
      route.innerHTML = pts.length > 1 ? `<polyline points="${pts.map(p => `${p.x},${p.y}`).join(' ')}" fill="none" stroke="#F4B942" stroke-width=".9" stroke-dasharray="2 1.6" stroke-linecap="round"/>` : '';
      $('#plan').innerHTML = t.length ? t.map(id => `<li><span>${byId(id).nama}</span><button class="save" type="button" data-save="${id}" aria-pressed="true">Hapus</button></li>`).join('') : '<li>Belum ada tempat. Pilih titik di peta atau pakai salah satu rute di bawah.</li>';
      $$('#plan [data-save]').forEach(b => b.textContent = 'Hapus'); };
    mapEl.onclick = e => { const b = e.target.closest('[data-p]'); if (!b) return; sel = b.dataset.p; info(); };
    document.addEventListener('tripchange', () => { plan(); $$('#info [data-save]').forEach(b => { const on = trip().includes(b.dataset.save); b.textContent = on ? 'Tersimpan di rencana' : 'Simpan ke rencana'; }); });
    $('#rutes').innerHTML = RUTE.map(r => `<article class="rute"><p class="kat">${r.durasi}</p><h3>${r.judul}</h3><ol>${r.langkah.map(([h, t]) => `<li><b>${h}</b>${t}</li>`).join('')}</ol><button type="button" class="btn" data-use="${r.id}">Pakai rute ini</button></article>`).join('');
    $('#rutes').onclick = e => { const b = e.target.closest('[data-use]'); if (!b) return; const r = RUTE.find(x => x.id === b.dataset.use); setTrip(r.ids); toast(`Rute "${r.judul}" dipakai`); window.scrollTo({top: $('#map-top').offsetTop - 70, behavior: 'smooth'}); };
    $('#clear').onclick = () => { setTrip([]); toast('Rencana dikosongkan'); };
    info(); plan();
  },

  tentang() {
    const f = $('#form');
    f.onsubmit = e => { e.preventDefault(); const er = {};
      if (f.nama.value.trim().length < 3) er.nama = 'Isi nama minimal 3 huruf.';
      if (!/^\S+@\S+\.\S+$/.test(f.email.value.trim())) er.email = 'Tulis alamat email yang valid, contoh: nama@email.com.';
      if (f.pesan.value.trim().length < 15) er.pesan = 'Ceritakan sedikit lebih panjang, minimal 15 karakter.';
      ['nama', 'email', 'pesan'].forEach(k => $('#e-' + k).textContent = er[k] || '');
      if (Object.keys(er).length) return; f.reset(); toast('Terima kasih, usulanmu sudah kami catat.'); };
  }
};
layout(); sync();
pages[document.body.dataset.page]?.() || (document.body.dataset.page === 'wisata' || document.body.dataset.page === 'kuliner') && pages.list();
