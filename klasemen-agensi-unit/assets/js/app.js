import { db, collection, query, orderBy, onSnapshot } from "./firebase.js";

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const GRID = "grid grid-cols-[3rem_1fr_repeat(4,3.25rem)] sm:grid-cols-[4rem_1fr_repeat(4,5rem)]";

// Query diurutkan berdasarkan waktu input (createdAt); sort() bersifat stabil,
// jadi nilai yang sama otomatis mengikuti siapa yang diinput lebih dulu.
onSnapshot(query(collection(db, "agensi-unit"), orderBy("createdAt", "asc")), (snap) => {
  const rows = snap.docs
    .map((d) => ({ ...d.data(), total: d.data().bf + d.data().dp + d.data().lunas }))
    .sort((a, b) => b.total - a.total || b.lunas - a.lunas || b.dp - a.dp || b.bf - a.bf);

  document.getElementById("empty").classList.toggle("hidden", rows.length > 0);
  document.getElementById("list").innerHTML = rows.map((r, i) => `
    <li class="${GRID} h-12 items-stretch gap-px text-lg font-bold sm:h-14">
      <span class="grid place-items-center rounded-l-lg bg-cell [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]">${i + 1}</span>
      <span class="flex items-center gap-3 truncate bg-white px-3 text-sm text-slate-900 sm:text-base">
        ${r.logo
          ? `<img src="${esc(r.logo)}" alt="" class="size-8 shrink-0 rounded-full object-contain" onerror="this.style.display='none'">`
          : `<span class="grid size-8 shrink-0 place-items-center rounded-full bg-cell text-sm text-white">${esc(r.nama[0].toUpperCase())}</span>`}
        <span class="truncate uppercase">${esc(r.nama)}</span>
      </span>
      <span class="grid place-items-center bg-cell">${r.bf}</span>
      <span class="grid place-items-center bg-cell">${r.dp}</span>
      <span class="grid place-items-center bg-cell">${r.lunas}</span>
      <span class="grid place-items-center rounded-r-lg bg-white text-xl text-slate-900">${r.total}</span>
    </li>`).join("");
});
