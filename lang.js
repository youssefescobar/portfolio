// Runs first, in <head>. Order: ?lang= in the address, then the last choice, then the browser's language.
(() => {
  const root = document.documentElement;
  root.classList.add("intro");   // holds the headline until motion.js is ready
  let lang = new URLSearchParams(location.search).get("lang");
  try { if (lang) localStorage.lang = lang; else lang = localStorage.lang; } catch {}
  if ((lang || navigator.language || "").startsWith("ar")) { root.lang = "ar"; root.dir = "rtl"; root.classList.add("wait"); }
  addEventListener("load", () => { root.classList.remove("wait"); setTimeout(() => root.classList.remove("intro"), 1500); });   // never stay hidden if a script fails
})();
