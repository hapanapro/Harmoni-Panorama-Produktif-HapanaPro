(function () {
  'use strict';

  // Tahun footer
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Menu seluler
  var btn = document.getElementById('menu-btn');
  var menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var open = menu.classList.toggle('hidden') === false;
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
      btn.querySelector('[data-icon="open"]').classList.toggle('hidden', open);
      btn.querySelector('[data-icon="close"]').classList.toggle('hidden', !open);
    });
  }

  // Form survei -> WhatsApp
  document.querySelectorAll('form[data-wa-form]').forEach(function (form) {
    var today = new Date().toISOString().split('T')[0];
    var date = form.querySelector('input[type="date"]');
    if (date) date.min = today;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      var nama = f.nama.value.trim();
      var hp = f.hp.value.replace(/[^\d+]/g, '');
      var err = form.querySelector('.form-error');
      var valid = true;

      [[f.nama, nama.length >= 3], [f.hp, hp.replace(/\D/g, '').length >= 9]].forEach(function (c) {
        c[0].classList.toggle('is-invalid', !c[1]);
        if (!c[1]) valid = false;
      });
      if (err) err.classList.toggle('hidden', valid);
      if (!valid) return;

      var tgl = f.tanggal && f.tanggal.value
        ? new Date(f.tanggal.value + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
        : 'Belum ditentukan';

      var lines = [
        'Halo, saya ingin menjadwalkan survei ke Harmoni Panorama Produktif.',
        '',
        'Nama: ' + nama,
        'No. WhatsApp: ' + hp,
        'Blok diminati: ' + f.blok.value,
        'Rencana survei: ' + tgl,
        'Jumlah peserta: ' + f.peserta.value,
        'Tujuan kepemilikan: ' + f.tujuan.value
      ];
      if (f.pesan.value.trim()) lines.push('Pesan: ' + f.pesan.value.trim());

      var url = 'https://wa.me/' + form.dataset.wa + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener');
    });
  });

  // Lightbox galeri
  var box = document.getElementById('lightbox');
  if (box) {
    var big = document.getElementById('lightbox-img');
    document.querySelectorAll('[data-lightbox]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var im = a.querySelector('img');
        big.src = a.getAttribute('href');
        big.alt = im ? im.alt : '';
        box.showModal();
      });
    });
    box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
  }
})();
