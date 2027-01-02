// Google Analytics 4 hapanapro.com
// Measurement ID: G-298TRB5M5Z
// Event: klik_whatsapp dengan parameter tipe_pengunjung (baru/lama),
// nomor_tujuan, dan halaman_asal.
(function () {
  var GA_ID = "G-298TRB5M5Z";

  // Tandai pengunjung baru / lama.
  // Kunjungan pertama di browser ini = baru, kunjungan berikutnya = lama.
  var KEY = "hapana_sudah_berkunjung";
  var tipePengunjung = "baru";
  try {
    if (localStorage.getItem(KEY)) {
      tipePengunjung = "lama";
    } else {
      localStorage.setItem(KEY, new Date().toISOString());
    }
  } catch (e) {
    // localStorage tidak tersedia, anggap pengunjung baru.
  }

  // Muat gtag.js
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", GA_ID, {
    user_properties: { tipe_pengunjung: tipePengunjung }
  });

  // Catat setiap klik tombol/tautan WhatsApp.
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest ? ev.target.closest("a") : null;
    if (!a || !a.href) return;
    if (a.href.indexOf("wa.me/") === -1 && a.href.indexOf("api.whatsapp.com") === -1) return;

    var nomor = "";
    var m = a.href.match(/wa\.me\/(\d+)/);
    if (m) nomor = m[1];

    gtag("event", "klik_whatsapp", {
      tipe_pengunjung: tipePengunjung,
      nomor_tujuan: nomor,
      halaman_asal: window.location.pathname,
      teks_tombol: (a.textContent || "").trim().slice(0, 80)
    });
  });
})();
