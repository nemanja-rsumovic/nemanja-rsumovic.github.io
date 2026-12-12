/* ==========================================================================
   PISMO - prebacivanje igrica izmedju cirilice i latinice

   Igrica se pise SAMO na cirilici, a ova skripta je po potrebi prikazuje
   na latinici (preslovljava tekst na strani, i sav tekst koji igrica
   kasnije doda). Nema dve kopije igrice koje treba odrzavati.

   Upotreba u igrici - dovoljna je jedna linija na kraju <body>:
     <script src="../assets/js/pismo.js"></script>
   Skripta sama doda izbor pisma (Ћир | Lat) u donji levi ugao stranice.
   data-no-translit na elementu - taj deo teksta se nikad ne menja.

   Koje pismo se prikazuje:
     1. ?pismo=lat ili ?pismo=cir u adresi (linkovi sa sajta salju lat)
     2. poslednji izbor ucenika (pamti se u pregledacu, vazi za sve igrice)
     3. inace cirilica
   ========================================================================== */
(function () {
  "use strict";
  const KEY = "pismo";
  const MAP = {
    "а":"a","б":"b","в":"v","г":"g","д":"d","ђ":"đ","е":"e","ж":"ž","з":"z","и":"i","ј":"j","к":"k",
    "л":"l","љ":"lj","м":"m","н":"n","њ":"nj","о":"o","п":"p","р":"r","с":"s","т":"t","ћ":"ć","у":"u",
    "ф":"f","х":"h","ц":"c","ч":"č","џ":"dž","ш":"š",
  };
  const CYR = /[Ѐ-ӿ]/;
  const ATTRS = ["title", "placeholder", "aria-label", "alt"];

  function toLat(str) {
    let out = "";
    for (let i = 0; i < str.length; i++) {
      const ch = str[i], low = ch.toLowerCase(), m = MAP[low];
      if (m === undefined) { out += ch; continue; }
      if (ch === low) { out += m; continue; }
      // veliko slovo: Љ -> Lj, osim kad je i susedno slovo veliko (ЉУБАВ -> LJUBAV)
      const next = str[i + 1] || "", prev = str[i - 1] || "";
      const allCaps = (next && next !== next.toLowerCase()) || (!next.trim() && prev && prev !== prev.toLowerCase());
      out += m.length > 1 && !allCaps ? m[0].toUpperCase() + m.slice(1) : m.toUpperCase();
    }
    return out;
  }

  function read() {
    const q = new URLSearchParams(location.search).get("pismo");
    if (q === "lat" || q === "cir") { save(q); return q; }
    try { return localStorage.getItem(KEY) === "lat" ? "lat" : "cir"; } catch (e) { return "cir"; }
  }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  let mode = read();
  const origText = new WeakMap();   // cvor -> originalni cirilicni tekst
  const origAttr = new WeakMap();   // element -> {atribut: original}
  let origTitle = document.title;

  function skip(node) {
    const el = node.nodeType === 1 ? node : node.parentElement;
    return !el || !!el.closest("script,style,[data-no-translit]");
  }

  function convertText(node) {
    if (skip(node)) return;
    const t = node.data;
    if (!CYR.test(t)) return;
    origText.set(node, t);
    node.data = toLat(t);
  }
  function convertAttrs(el) {
    if (el.closest("[data-no-translit]")) return;
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (v && CYR.test(v)) {
        const o = origAttr.get(el) || {};
        o[a] = v; origAttr.set(el, o);
        el.setAttribute(a, toLat(v));
      }
    }
  }
  function convertTree(root) {
    if (root.nodeType === 3) { convertText(root); return; }
    if (root.nodeType !== 1) return;
    if (skip(root)) return;
    convertAttrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = w.nextNode())) n.nodeType === 3 ? convertText(n) : convertAttrs(n);
  }
  function restoreTree(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) {
        const o = origText.get(n);
        if (o !== undefined && n.data === toLat(o)) n.data = o;
        origText.delete(n);
      } else {
        const o = origAttr.get(n);
        if (o) { for (const a in o) n.setAttribute(a, o[a]); origAttr.delete(n); }
      }
    }
  }

  const obs = new MutationObserver((list) => {
    if (mode !== "lat") return;
    for (const m of list) {
      if (m.type === "characterData") convertText(m.target);
      else if (m.type === "attributes") convertAttrs(m.target);
      else m.addedNodes.forEach(convertTree);
    }
    if (CYR.test(document.title)) { origTitle = document.title; document.title = toLat(document.title); }
  });

  const CSS = `
.pismo-corner{position:fixed;left:12px;bottom:12px;z-index:2147483000;display:flex;gap:2px;padding:3px;
  border-radius:11px;background:rgba(15,20,18,.78);border:1px solid rgba(255,255,255,.18);
  backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);box-shadow:0 6px 18px rgba(0,0,0,.3);
  font:600 12px/1 system-ui,-apple-system,"Segoe UI",sans-serif;opacity:.85;transition:opacity .2s}
.pismo-corner:hover{opacity:1}
.pismo-corner button{border:0;background:transparent;color:rgba(255,255,255,.7);font:inherit;padding:7px 10px;border-radius:8px;cursor:pointer}
.pismo-corner button:hover{color:#fff}
.pismo-corner button.on{background:#fff;color:#14201b}
@media print{.pismo-corner{display:none}}`;

  function buildCorner() {
    const st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);
    const box = document.createElement("div");
    box.className = "pismo-corner";
    box.setAttribute("data-no-translit", "");
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Pismo / Писмо");
    box.innerHTML = '<button type="button" data-pismo="cir" title="Ћирилица">Ћир</button><button type="button" data-pismo="lat" title="Latinica">Lat</button>';
    document.body.appendChild(box);
  }

  function updateButtons() {
    document.querySelectorAll("[data-pismo]").forEach((b) => {
      const on = b.getAttribute("data-pismo") === mode;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function apply(next) {
    mode = next;
    document.documentElement.lang = mode === "lat" ? "sr-Latn" : "sr-Cyrl";
    if (mode === "lat") {
      if (CYR.test(document.title)) { origTitle = document.title; document.title = toLat(origTitle); }
      convertTree(document.body);
    } else {
      document.title = origTitle;
      restoreTree(document.body);
    }
    updateButtons();
  }

  function init() {
    buildCorner();
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-pismo]");
      if (!b) return;
      e.preventDefault();
      const next = b.getAttribute("data-pismo");
      if (next === mode) return;
      save(next);
      apply(next);
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    apply(mode);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.Pismo = { toLat, get: () => mode, set: (v) => { save(v); apply(v); } };
})();
