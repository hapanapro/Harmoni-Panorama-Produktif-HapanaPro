(function () {
  if (!("modelContext" in navigator) || typeof navigator.modelContext.registerTool !== "function") return;

  const text = (t) => ({ content: [{ type: "text", text: t }] });

  const OVERVIEW =
    "HAPANAPRO (Harmoni Panorama Produktif) adalah Project ke-15 PT Harmoni Group Indonesia di Kampung Karang Mulya, Desa Selawangi, Kecamatan Tanjungsari, Kabupaten Bogor (Bogor Timur), Jawa Barat 16840. " +
    "Konsep: Kebun + Property + Investasi. Kawasan ±9 hektare, ±500 kavling (mulai ±100 m2), ±350 mdpl, ±90 menit dari Jakarta. " +
    "Status tanah AJB dan SHM, Zona Kuning / PP3. Lima blok: Diamond, Ruby, Zamrud, Sapphire, Ametis. " +
    "Tidak ada jaminan hasil panen, pendapatan, atau keuntungan.";

  const PRICES =
    "Harga Cash Keras per m2 (dapat berubah, gunakan price list resmi terbaru): " +
    "Diamond Rp890.000; Ruby Rp790.000; Zamrud Rp690.000; Sapphire Rp590.000; Ametis Rp490.000. " +
    "Skema: Cash Keras, cicilan 3 bulan, cicilan 6 bulan (brosur juga memuat tenor 1 sampai 4 tahun).";

  const BOOKING =
    "Booking fee Rp5.000.000, masa booking 7 hari. Refund dikenakan biaya administrasi Rp500.000 dan dana kembali dalam 14 hari kerja. " +
    "Langkah membeli: survei lokasi, booking fee, tentukan skema pembayaran, penandatanganan berkas pra jual beli, akta jual beli dan SHM, serah terima unit.";

  const CONTACT =
    "HAPANAPRO - PT Harmoni Group Indonesia. WhatsApp/telepon: 0821-1999-881 (+628211999881). Email: hapanapro@gmail.com. Lokasi proyek: Kampung Karang Mulya, Desa Selawangi, Kecamatan Tanjungsari, Kabupaten Bogor 16840. Halaman kontak: https://hapanapro.com/kontak/";

  async function fetchMarkdown(path) {
    const res = await fetch(path, { headers: { Accept: "text/markdown, text/plain" } });
    if (!res.ok) throw new Error("Gagal memuat " + path);
    return res.text();
  }

  const tools = [
    {
      name: "get_site_overview",
      description: "Ringkasan proyek HAPANAPRO: lokasi, konsep, luas, legalitas, dan pilihan blok kavling.",
      inputSchema: { type: "object", properties: {} },
      execute: async () => text(OVERVIEW),
    },
    {
      name: "get_price_list",
      description: "Harga per m2 tiap blok (Skema Cash Keras) dan skema pembayaran HAPANAPRO.",
      inputSchema: { type: "object", properties: {} },
      execute: async () => text(PRICES),
    },
    {
      name: "get_booking_terms",
      description: "Ketentuan booking, refund, dan langkah membeli kavling HAPANAPRO.",
      inputSchema: { type: "object", properties: {} },
      execute: async () => text(BOOKING),
    },
    {
      name: "get_contact_info",
      description: "Informasi kontak resmi HAPANAPRO.",
      inputSchema: { type: "object", properties: {} },
      execute: async () => text(CONTACT),
    },
    {
      name: "get_page_markdown",
      description: "Isi satu halaman HAPANAPRO dalam Markdown. Path contoh: /, /tentang/, /kontak/, /syarat-ketentuan/, /kebijakan-privasi/.",
      inputSchema: {
        type: "object",
        properties: { path: { type: "string", description: "Path berawalan dan berakhiran garis miring, contoh /tentang/" } },
        required: ["path"],
      },
      execute: async ({ path }) => {
        if (typeof path !== "string" || !/^\/[a-z0-9\-\/]*$/i.test(path) || path.includes("..")) return text("Path tidak valid.");
        const clean = path.endsWith("/") ? path : path + "/";
        return text(await fetchMarkdown(clean + "index.md"));
      },
    },
  ];

  for (const tool of tools) {
    try { navigator.modelContext.registerTool(tool); }
    catch (e) { console.warn("WebMCP: gagal mendaftarkan " + tool.name, e); }
  }
})();
