(function () {
  const grid = document.getElementById('daftar-berita');
  if (!grid) return;

  const tanggalID = (iso) =>
    new Date(iso + 'T00:00:00').toLocaleDateString('id-ID', {
      day: 'numeric', month: 'long', year: 'numeric'
    });

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };

  function kartu(b) {
    const a = el('article', 'card flex flex-col');

    const img = el('img', 'h-48 w-full object-cover');
    img.src = '../' + b.gambar;
    img.alt = b.judul;
    img.width = 800;
    img.height = 600;
    img.loading = 'lazy';
    img.decoding = 'async';

    const body = el('div', 'flex flex-1 flex-col p-5');

    const meta = el('div', 'flex items-center justify-between gap-3');
    meta.append(el('p', 'text-xs uppercase tracking-widest text-mustard-600', b.kategori));
    const t = el('time', 'shrink-0 text-xs text-deepteal-700', tanggalID(b.tanggal));
    t.dateTime = b.tanggal;
    meta.append(t);

    const foot = el('div', 'mt-auto pt-4');
    const link = el('a', 'btn-mini', 'Selengkapnya →');
    link.href = 'detail.html?slug=' + encodeURIComponent(b.slug);
    link.setAttribute('aria-label', 'Selengkapnya: ' + b.judul);
    foot.append(link);

    body.append(
      meta,
      el('h2', 'mt-1 text-lg font-bold', b.judul),
      el('p', 'mt-2 line-clamp-3 text-sm text-deepteal-700', b.deskripsi),
      foot
    );
    a.append(img, body);
    return a;
  }

  fetch('../data/berita.json')
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((data) => {
      data.sort((x, y) => y.tanggal.localeCompare(x.tanggal)); // terbaru di atas
      grid.replaceChildren(...data.map(kartu));
    })
    .catch((err) => console.error('Gagal memuat berita:', err));
})();