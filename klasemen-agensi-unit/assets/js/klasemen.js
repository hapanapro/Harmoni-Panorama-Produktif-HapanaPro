import { db, collection, query, orderBy, onSnapshot } from "./firebase.js";

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const BADGE = [
  "bg-mustard-400 text-deepteal-950",
  "bg-slate-200 text-deepteal-950",
  "bg-mustard-700 text-white",
];
const stat = (label, val) => `<span class="rounded-lg bg-deepteal-800/80 py-1.5 text-center md:bg-transparent md:py-4">
  <small class="block text-[10px] text-deepteal-200 md:hidden">${label}</small><b class="text-base md:text-lg">${val}</b></span>`;

// Diurutkan menurut waktu input; sort() stabil, jadi nilai sama mengikuti yang diinput lebih dulu.
onSnapshot(query(collection(db, "agensi-unit"), orderBy("createdAt", "asc")), (snap) => {
  const rows = snap.docs
    .map((d) => ({ ...d.data(), total: d.data().bf + d.data().dp + d.data().lunas }))
    .sort((a, b) => b.total - a.total || b.lunas - a.lunas || b.dp - a.dp || b.bf - a.bf);

  const empty = document.getElementById("empty");
  empty.textContent = "Belum ada data agensi.";
  empty.hidden = rows.length > 0;

  const sum = (k) => rows.reduce((n, r) => n + r[k], 0);
  document.getElementById("stats").innerHTML = [["Agensi", rows.length], ["Total unit", sum("total")], ["Total Lunas", sum("lunas")]]
    .map(([l, v]) => `<div class="rounded-xl bg-white/5 p-3 text-center ring-1 ring-white/10">
      <div class="text-xl font-bold text-mustard-300 sm:text-2xl">${v}</div>
      <div class="mt-0.5 text-[11px] text-deepteal-200 sm:text-xs">${l}</div></div>`).join("");

  document.getElementById("list").innerHTML = rows.map((r, i) => `
    <li class="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-3 rounded-2xl p-3 ring-1 md:grid-cols-[4rem_1fr_6rem_6rem_6rem_7rem] md:gap-0 md:p-0 ${i === 0 ? "bg-mustard-400/10 ring-mustard-400/60" : "bg-white/5 ring-white/10"}">
      <span class="grid size-9 place-items-center rounded-full text-sm font-bold md:mx-auto md:my-3 md:size-10 ${BADGE[i] || "bg-white/10 text-white"}">${i + 1}</span>
      <span class="flex min-w-0 items-center gap-2 sm:gap-3 md:py-3">
        ${r.logo
          ? `<img src="${esc(r.logo)}" alt="Logo ${esc(r.nama)}" width="40" height="40" loading="lazy" decoding="async" class="size-8 shrink-0 object-contain sm:size-9 md:size-10" onerror="this.style.display='none'">`
          : `<span class="grid size-8 shrink-0 place-items-center rounded-full bg-deepteal-700 text-xs font-bold ring-2 ring-mustard-500/60 sm:size-9 sm:text-sm md:size-10">${esc(r.nama[0].toUpperCase())}</span>`}
        <span class="truncate text-sm font-bold sm:text-base">${esc(r.nama)}</span>
      </span>
      <span class="text-right md:order-last md:py-3 md:text-center"><b class="text-2xl text-mustard-300">${r.total} </b></span>
      <span class="col-span-3 grid grid-cols-3 gap-2 md:contents">${stat("BOOKING", r.bf)}${stat("DP", r.dp)}${stat("Lunas", r.lunas)}</span>
    </li>`).join("");
});