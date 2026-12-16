(function () {
  const wadah = document.getElementById('detail-berita');
  if (!wadah) return;

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };

  const kembali = () => {
    const a = el('a', 'btn-dark mt-8', '← Kembali ke Info Terkini');
    a.href = './';
    return a;
  };

  const slug = new URLSearchParams(location.search).get('slug');

  fetch('../data/berita.json')
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((data) => {
      const b = data.find((x) => x.slug === slug);
      if (!b) {
        wadah.replaceChildren(el('p', 'text-deepteal-700', 'Berita tidak ditemukan.'), kembali());
        return;
      }

      document.title = b.judul + ' - Harmoni Panorama Produktif';
      const md = document.querySelector('meta[name="description"]');
      if (md) md.content = b.deskripsi;
      const can = document.querySelector('link[rel="canonical"]');
      if (can) can.href = 'https://hapanapro.com/info-terkini/detail.html?slug=' + encodeURIComponent(b.slug);

      const tgl = el('time', 'mt-3 block text-sm text-deepteal-700',
        new Date(b.tanggal + 'T00:00:00').toLocaleDateString('id-ID',
          { day: 'numeric', month: 'long', year: 'numeric' }));
      tgl.dateTime = b.tanggal;

      const img = el('img', 'mt-6 w-full rounded-2xl object-cover');
      img.src = '../' + b.gambar;
      img.alt = b.judul;
      img.width = 800;
      img.height = 600;

      const paragraf = (b.isi && b.isi.length ? b.isi : [b.deskripsi])
        .map((t) => el('p', 'mt-5 leading-relaxed text-deepteal-800', t));

      const wa = el('a', 'btn-primary mt-8', 'Tanya via WhatsApp');
      wa.href = 'https://wa.me/628211999881?text=' +
        encodeURIComponent('Halo, saya ingin bertanya tentang: ' + b.judul);
      wa.target = '_blank';
      wa.rel = 'noopener';

      const aksi = el('div', 'flex flex-wrap gap-3');
      aksi.append(wa, kembali());

      wadah.replaceChildren(
        el('p', 'text-xs font-bold uppercase tracking-[0.2em] text-mustard-600', b.kategori),
        el('h1', 'mt-2 text-3xl font-bold leading-tight sm:text-4xl', b.judul),
        tgl, img, ...paragraf, aksi
      );
    })
    .catch(() => {
      wadah.replaceChildren(el('p', 'text-deepteal-700', 'Gagal memuat berita.'), kembali());
    });
})();