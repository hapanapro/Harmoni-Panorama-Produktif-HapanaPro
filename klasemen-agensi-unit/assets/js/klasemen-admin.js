import * as F from "./firebase.js";

const { auth, db } = F;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
let editId = null, unsub = null, docs = [];

$("login").onsubmit = async (e) => {
  e.preventDefault();
  $("err").textContent = "";
  try {
    await F.setPersistence(auth, F.browserSessionPersistence); // logout saat tab ditutup
    await F.signInWithEmailAndPassword(auth, $("email").value, $("pass").value);
  } catch { $("err").textContent = "Email atau password salah."; }
};
$("out").onclick = () => F.signOut(auth);

F.onAuthStateChanged(auth, async (u) => {
  if (unsub) unsub();
  const isAdmin = u ? (await F.getDoc(F.doc(db, "admins", u.uid))).exists() : false;
  if (u && !isAdmin) { $("err").textContent = "Akun ini tidak punya akses admin."; F.signOut(auth); return; }
  $("login").hidden = isAdmin;
  $("panel").hidden = !isAdmin;
  if (isAdmin) unsub = F.onSnapshot(F.query(F.collection(db, "agensi-unit"), F.orderBy("createdAt", "asc")), (s) => { docs = s.docs; render(); });
});

function render() {
  $("rows").innerHTML = docs.map((d) => {
    const x = d.data();
    return `<li class="glass flex items-center gap-3 p-3 sm:p-3">
      <span class="flex-1 truncate font-bold">${esc(x.nama)}</span>
      <span class="text-xs text-white/70">BF ${x.bf} · DP ${x.dp} · Lunas ${x.lunas}</span>
      <button data-edit="${d.id}" class="btn-mini">Edit</button>
      <button data-del="${d.id}" class="rounded-full bg-red-500/80 px-4 py-2 text-xs font-bold text-white hover:bg-red-500">Hapus</button>
    </li>`;
  }).join("");
}

$("rows").onclick = async (e) => {
  const id = e.target.dataset.edit || e.target.dataset.del;
  if (!id) return;
  const d = docs.find((x) => x.id === id);
  if (e.target.dataset.del) {
    if (confirm(`Hapus ${d.data().nama}?`)) await F.deleteDoc(F.doc(db, "agensi", id));
    return;
  }
  const x = d.data();
  editId = id;
  ["nama", "logo", "bf", "dp", "lunas"].forEach((k) => ($(k).value = x[k] ?? ""));
  $("save").textContent = "Simpan perubahan";
  $("cancel").hidden = false;
};

function resetForm() {
  editId = null;
  $("f").reset();
  $("save").textContent = "Tambah agensi";
  $("cancel").hidden = true;
}
$("cancel").onclick = resetForm;

$("f").onsubmit = async (e) => {
  e.preventDefault();
  const data = {
    nama: $("nama").value.trim(),
    logo: $("logo").value.trim(),
    bf: parseInt($("bf").value, 10) || 0,
    dp: parseInt($("dp").value, 10) || 0,
    lunas: parseInt($("lunas").value, 10) || 0,
  };
  if (editId) await F.updateDoc(F.doc(db, "agensi-unit", editId), data); // createdAt tidak diubah
  else await F.addDoc(F.collection(db, "agensi-unit"), { ...data, createdAt: F.serverTimestamp() });
  resetForm();
};

// Logout otomatis setelah 30 menit tanpa aktivitas
let idle;
const resetIdle = () => { clearTimeout(idle); idle = setTimeout(() => F.signOut(auth), 30 * 60 * 1000); };
["click", "keydown", "mousemove", "touchstart"].forEach((ev) => addEventListener(ev, resetIdle));
resetIdle();
