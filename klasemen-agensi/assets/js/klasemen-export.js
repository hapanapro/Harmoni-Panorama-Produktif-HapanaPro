// Library dimuat hanya saat tombol diklik (versi dipatok, dari cdnjs)
const CDN = {
  img: "https://cdnjs.cloudflare.com/ajax/libs/html-to-image/1.11.11/html-to-image.min.js",
  pdf: "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
};
const loaded = {};
const load = (src) => (loaded[src] ??= new Promise((ok, fail) => {
  const s = document.createElement("script");
  s.src = src;
  s.onload = ok;
  s.onerror = () => { delete loaded[src]; fail(new Error("Gagal memuat " + src)); };
  document.head.append(s);
}));

const $ = (id) => document.getElementById(id);
const fileName = () => `klasemen-agensi-${new Date().toISOString().slice(0, 10)}`;

async function capture() {
  await load(CDN.img);
  await document.fonts.ready;
  return window.htmlToImage.toJpeg($("capture"), {
    quality: 0.95,
    pixelRatio: 2,
    backgroundColor: "#04222a", // deepteal-950
    cacheBust: true,
  });
}

async function run(btn, task) {
  const label = btn.textContent;
  btn.disabled = true;
  btn.textContent = "Memproses…";
  try { await task(); }
  catch (err) {
    console.error(err);
    alert("Gagal membuat file. Jika logo agensi dari situs lain, pastikan situs itu mengizinkan akses (CORS), atau pakai logo di domain yang sama.");
  } finally {
    btn.disabled = false;
    btn.textContent = label;
  }
}

$("btn-jpg").onclick = (e) => run(e.currentTarget, async () => {
  const a = document.createElement("a");
  a.href = await capture();
  a.download = fileName() + ".jpg";
  a.click();
});

$("btn-pdf").onclick = (e) => run(e.currentTarget, async () => {
  const data = await capture();
  await load(CDN.pdf);
  const img = new Image();
  img.src = data;
  await img.decode();
  const w = img.width / 2, h = img.height / 2; // dibagi pixelRatio
  const pdf = new window.jspdf.jsPDF({ orientation: w > h ? "l" : "p", unit: "px", format: [w, h], compress: true });
  pdf.addImage(data, "JPEG", 0, 0, w, h);
  pdf.save(fileName() + ".pdf");
});
