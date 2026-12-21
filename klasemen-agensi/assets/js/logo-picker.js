const BASE_URL = "https://hapanapro.com/klasemen-agensi/assets/logo-agent/";

// Ganti dengan nama file logo kamu (tanpa "-icon.webp")
const LOGOS = [
    "berkahR",
    "bhinneka",
    "isnine",
    "jbr",
    "juaraR",
    "gps",
    "anugerah",
    "ashofa",
    "dimensi",
    "brilian",
    "jpp",
    "right",
    "wali",
    "zyan"
];

const input = document.getElementById("logo"); // sesuaikan dengan id input kamu
const urlOf = (name) => `${BASE_URL}${name}-icon.webp`;

// Pembungkus input
const wrap = document.createElement("div");
wrap.className = "relative";
input.before(wrap);
wrap.append(input);
input.autocomplete = "off";
input.classList.add("pr-16");

// Preview logo terpilih di dalam input
const preview = document.createElement("img");
preview.alt = "";
preview.className = "pointer-events-none absolute right-3 top-1/2 h-10 w-10 -translate-y-1/2 object-contain hidden";

// Daftar logo
const list = document.createElement("div");
list.className = "absolute left-0 right-0 top-full z-50 mt-2 hidden max-h-72 grid-cols-3 gap-2 overflow-y-auto rounded-xl border border-gray-200 bg-black p-3 shadow-xl sm:grid-cols-4";
wrap.append(preview, list);

function updatePreview() {
  preview.classList.toggle("hidden", !input.value);
  if (input.value) preview.src = input.value;
}

function render(keyword = "") {
  const found = LOGOS.filter((n) => n.toLowerCase().includes(keyword.toLowerCase()));
  list.replaceChildren(
    ...found.map((name) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "flex cursor-pointer flex-col items-center gap-1 rounded-lg border border-gray-200 p-2 text-white hover:bg-deepteal-600";
      if (input.value === urlOf(name)) btn.classList.add("ring-2", "ring-teal-600");

      const img = document.createElement("img");
      img.src = urlOf(name);
      img.alt = name;
      img.loading = "lazy";
      img.className = "h-16 w-16 object-contain";

      const label = document.createElement("span");
      label.textContent = name;
      label.className = "w-full truncate text-center text-xs";

      btn.append(img, label);
      btn.addEventListener("click", () => {
        input.value = urlOf(name);
        input.dispatchEvent(new Event("change", { bubbles: true }));
        updatePreview();
        close();
      });
      return btn;
    })
  );
  if (!found.length) {
    list.innerHTML = '<p class="col-span-full text-sm text-gray-500">Logo tidak ditemukan</p>';
  }
}

function open() {
  render(input.value.startsWith("http") ? "" : input.value);
  list.classList.remove("hidden");
  list.classList.add("grid");
}

function close() {
  list.classList.add("hidden");
  list.classList.remove("grid");
}

input.addEventListener("focus", open);
input.addEventListener("click", open);
input.addEventListener("input", () => { open(); updatePreview(); });
input.addEventListener("keydown", (e) => {
  if (e.key === "Escape" || e.key === "Tab") close();
});
document.addEventListener("click", (e) => {
  if (!e.composedPath().includes(wrap)) close();
});
input.form?.addEventListener("reset", () => setTimeout(updatePreview));
updatePreview();