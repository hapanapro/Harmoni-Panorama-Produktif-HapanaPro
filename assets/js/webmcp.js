
(function () {
  "use strict";

  // Prevent duplicate registration.
  if (window.__HAPANAPRO_WEBMCP_INITIALIZED__) return;
  window.__HAPANAPRO_WEBMCP_INITIALIZED__ = true;

  const OVERVIEW =
    "HAPANAPRO (Harmoni Panorama Produktif) adalah Project ke-15 PT Harmoni Group Indonesia di Kampung Karang Mulya, Desa Selawangi, Kecamatan Tanjungsari, Kabupaten Bogor (Bogor Timur), Jawa Barat 16840. " +
    "Konsep: Kebun + Property + Investasi. Kawasan ±9 hektare, ±404 kavling (mulai ±100 m2), ±350 mdpl, ±90 menit dari Jakarta. " +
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
    "HAPANAPRO - PT Harmoni Group Indonesia. WhatsApp/telepon: 0821-1999-881 (+628211999881). Email: hapanapro@gmail.com. " +
    "Lokasi proyek: Kampung Karang Mulya, Desa Selawangi, Kecamatan Tanjungsari, Kabupaten Bogor 16840. " +
    "Halaman kontak: https://hapanapro.com/kontak/";

  const ALLOWED_PAGES = [
    "/",
    "/tentang/",
    "/kontak/",
    "/hubungi-kami/",
    "/syarat-ketentuan/",
    "/kebijakan-privasi/"
  ];

  const tools = [
    {
      name: "get_site_overview",
      description:
        "Mendapatkan ringkasan informasi resmi proyek HAPANAPRO, termasuk developer, lokasi, konsep, luas kawasan, legalitas, dan pilihan blok kavling.",

      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false
      },

      annotations: {
        readOnlyHint: true
      },

      execute: async () => OVERVIEW
    },

    {
      name: "get_price_list",
      description:
        "Mendapatkan daftar harga per meter persegi untuk lima blok kavling HAPANAPRO berdasarkan skema Cash Keras serta informasi skema pembayaran.",

      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false
      },

      annotations: {
        readOnlyHint: true
      },

      execute: async () => PRICES
    },

    {
      name: "get_booking_terms",
      description:
        "Mendapatkan ketentuan booking fee, masa booking, biaya administrasi refund, estimasi pengembalian dana, dan tahapan pembelian kavling HAPANAPRO.",

      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false
      },

      annotations: {
        readOnlyHint: true
      },

      execute: async () => BOOKING
    },

    {
      name: "get_contact_info",
      description:
        "Mendapatkan informasi kontak resmi PT Harmoni Group Indonesia dan Harmoni Panorama Produktif, termasuk WhatsApp, email, dan lokasi proyek.",

      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false
      },

      annotations: {
        readOnlyHint: true
      },

      execute: async () => CONTACT
    },

    {
      name: "get_page_markdown",
      description:
        "Mengambil konten halaman publik HAPANAPRO dalam format Markdown. Mendukung homepage, tentang kami, kontak, syarat ketentuan, dan kebijakan privasi.",

      inputSchema: {
        type: "object",
        properties: {
          path: {
            type: "string",
            description:
              "Path halaman yang diizinkan. Contoh: /, /tentang/, /kontak/, /syarat-ketentuan/, /kebijakan-privasi/."
          }
        },
        required: ["path"],
        additionalProperties: false
      },

      annotations: {
        readOnlyHint: true
      },

      execute: async ({ path }, { signal } = {}) => {
        try {
          if (
            typeof path !== "string" ||
            !ALLOWED_PAGES.includes(path)
          ) {
            return "Error: Path tidak diizinkan. Gunakan path halaman publik yang tersedia.";
          }

          const markdownPath =
            path === "/"
              ? "/index.md"
              : path + "index.md";

          const response = await fetch(markdownPath, {
            method: "GET",
            headers: {
              Accept: "text/markdown, text/plain"
            },
            credentials: "same-origin",
            signal
          });

          if (!response.ok) {
            return `Error: Halaman Markdown tidak ditemukan (${response.status}).`;
          }

          const contentType =
            response.headers.get("content-type") || "";

          if (
            !contentType.includes("text/") &&
            !contentType.includes("markdown")
          ) {
            return "Error: Format halaman bukan teks atau Markdown.";
          }

          const markdown = await response.text();

          if (!markdown.trim()) {
            return "Error: Konten Markdown halaman kosong.";
          }

          return markdown;

        } catch (error) {
          if (error.name === "AbortError") {
            return "Pengambilan halaman dibatalkan.";
          }

          console.error("[HAPANAPRO WebMCP] Markdown error:", error);

          return "Error: Gagal mengambil konten halaman Markdown.";
        }
      }
    }
  ];

  async function initializeWebMCP() {
    const modelContext =
      document.modelContext || navigator.modelContext;

    if (
      !modelContext ||
      typeof modelContext.registerTool !== "function"
    ) {
      console.info(
        "[HAPANAPRO WebMCP] Browser belum mendukung WebMCP."
      );

      return;
    }

    console.info("[HAPANAPRO WebMCP] Starting registration...");

    const registration = Promise.all(
      tools.map(async (tool) => {
        try {
          await modelContext.registerTool(tool);

          console.info(
            "[HAPANAPRO WebMCP] Registered:",
            tool.name
          );

          return tool.name;

        } catch (error) {
          console.error(
            "[HAPANAPRO WebMCP] Registration failed:",
            tool.name,
            error
          );

          return null;
        }
      })
    );

    // Chrome 160+ can notify agents to wait for registration.
    if (typeof modelContext.waitForToolsUntil === "function") {
      modelContext.waitForToolsUntil(registration);
    }

    const results = await registration;
    const successful = results.filter(Boolean);

    console.info(
      `[HAPANAPRO WebMCP] ${successful.length}/${tools.length} tools registered.`
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initializeWebMCP,
      { once: true }
    );
  } else {
    initializeWebMCP();
  }

})();
