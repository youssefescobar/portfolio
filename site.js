// Shared by every page: language, icons, company details, header and footer behaviour.
// lang.js has already set <html lang dir>. English sits in the HTML, Arabic next to it in data-ar.
const AR = document.documentElement.lang === "ar";
const t = (en, ar) => (AR ? ar : en);
if (AR) {
  document.querySelectorAll("[data-ar]").forEach(el => (el.textContent = el.dataset.ar));
  for (const a of ["placeholder", "value", "aria-label", "content"]) document.querySelectorAll(`[data-ar-${a}]`).forEach(el => el.setAttribute(a, el.getAttribute(`data-ar-${a}`)));
}
document.querySelectorAll(".lang").forEach(a => {
  const u = new URL(location.href); u.searchParams.set("lang", AR ? "en" : "ar");
  a.href = u.search; a.lang = AR ? "en" : "ar"; a.textContent = AR ? "English" : "العربية";
});

const ICONS = {
  chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',
  person: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  form: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h5"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 5 5"/>',
  bus: '<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 21v-3M16 21v-3M8 14.7h.01M16 14.7h.01"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
  paper: '<path d="M4 7h16v13H4zM8 7V4h8v3M4 12h16"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>',
  bed: '<path d="M3 18V6M3 15h18M21 18v-5a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11.5" r="1.8"/>',
  tag: '<path d="M3 12V4h8l10 10-7 7z"/><path d="M7.5 8h.01"/>',
  photo: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9.5" r="1.8"/><path d="m4 18 5-5 4 4 3-3 5 5"/>',
  alert: '<path d="M12 3 2.5 20h19z"/><path d="M12 10v4.5M12 17.2v.1"/>',
  map: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  call: '<path d="M5 4h4l2 5-2.5 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  scan: '<path d="M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5"/><path d="M8 8h3v3H8zM13 13h3v3h-3zM13 8h3M8 14v2"/>',
  moon: '<path d="M20 14.500A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.500z"/>',
  chart: '<path d="M3 20h18M6 20v-7M12 20V5M18 20v-10"/>',
  check: '<path d="m4 12.5 5 5L20 6.5"/>',
  cross: '<path d="M6 6l12 12M18 6 6 18"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  money: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/>',
  wrench: '<path d="M14.5 6.500a4.5 4.5 0 0 1 5.8-2.300L17 7.5 18 9l1.5.5 2-2.800a4.5 4.5 0 0 1-6 5.300L8 20a2.5 2.5 0 0 1-4-4l8-7.500a4.5 4.5 0 0 1 2.5-2z"/>',
  message: '<path d="M4 5h16v12H4z"/><path d="m4 6 8 6 8-6"/>',
  history: '<path d="M3.5 12a8.5 8.5 0 1 0 2.8-6.300L3.5 8"/><path d="M3.5 3.500V8H8M12 7.500V12l3 2"/>',
  play: '<path d="M7 4.500v15l12-7.500z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.5 12h2M19.5 12h2M5.3 5.300l1.4 1.400M17.3 17.300l1.4 1.400M5.3 18.700l1.4-1.400M17.3 6.700l1.4-1.4"/>',
  bolt: '<path d="M13 2.5 4.5 14H11l-1 7.500L18.5 10H12z"/>',
};
const icon = n => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
const waLink = text => `https://wa.me/${COMPANY.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

document.querySelectorAll("[data-company]").forEach(el => (el.textContent = COMPANY.name));
document.querySelectorAll("[data-year]").forEach(el => (el.textContent = new Date().getFullYear()));
document.querySelectorAll("[data-contact]").forEach(el => {
  const ways = [[t("WhatsApp", "واتساب"), waLink()]];
  if (COMPANY.email) ways.push([COMPANY.email, `mailto:${COMPANY.email}`]);
  if (COMPANY.linkedin) ways.push(["LinkedIn", COMPANY.linkedin]);
  el.innerHTML = ways.map(([t, u]) => `<a href="${u}"${u.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`).join("");
});

const browserFrame = (s, lazy = true) => `<div class="browser"><i></i><img src="${s.src}" alt="${s.alt}"${lazy ? ' loading="lazy"' : ""}></div>`;
const extLink = (p, cls = "link") => `<a class="${cls}" href="${p.link.url}" target="_blank" rel="noopener"><bdi>${p.link.label}</bdi></a>`;
const phoneFrame = s => `<div class="phone shot"><div class="screen"><img src="${s.src}" alt="${s.alt}" loading="lazy"></div></div>`;

// Fade blocks in the first time they scroll into view. Without JavaScript, everything is simply visible.
function revealOnScroll(selector) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  document.documentElement.classList.add("js");
  document.documentElement.classList.remove("wait");
  document.querySelectorAll(selector).forEach(el => { if (!el.matches(".route ol")) el.classList.add("reveal"); io.observe(el); });
}
