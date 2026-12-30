// Movement for every page: GSAP (animation), SplitText (headline lines), Lenis (smooth scrolling). Files are in vendor/.
// Nothing here hides content by itself: if a library is missing, or the visitor asks for less motion, the page is simply still.
(() => {
  const root = document.documentElement, ready = () => root.classList.remove("intro");
  if (!window.gsap || matchMedia("(prefers-reduced-motion: reduce)").matches) return ready();
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], out = "expo.out";

  // smooth scrolling, on one clock with the animations
  const lenis = new Lenis({ autoRaf: false, lerp: 0.11, anchors: true });
  root.classList.add("smooth");
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);

  // header steps aside on the way down, comes back on the way up
  const bar = $(".top");
  ScrollTrigger.create({ start: 300, end: "max", onUpdate: s => bar.classList.toggle("away", s.direction > 0), onLeaveBack: () => bar.classList.remove("away") });
  bar.addEventListener("focusin", () => bar.classList.remove("away"));

  const lines = (el, vars) => SplitText.create(el, { type: "lines", mask: "lines", linesClass: "ln", autoSplit: true, onSplit: s => gsap.from(s.lines, { yPercent: 145, duration: 1.2, stagger: 0.1, ease: out, ...vars }) });

  // hero: the two screens slide in, then lean gently with the pointer
  const pic = $("#hero-pic");
  if (pic) {
    const web = pic.querySelector(".browser"), phone = pic.querySelector(".phone"), side = AR ? -1 : 1;
    gsap.from(web, { xPercent: side * 60, duration: 1.6, delay: 0.15, ease: out });
    gsap.from(phone, { yPercent: 130, duration: 1.5, delay: 0.5, ease: out });
    const lean = [[web, -14], [phone, 26]].map(([el, d]) => [gsap.quickTo(el, "x", { duration: 0.9, ease: "power3" }), gsap.quickTo(el, "y", { duration: 0.9, ease: "power3" }), d]);
    if (matchMedia("(hover: hover)").matches) $(".hero").addEventListener("pointermove", e => { const u = e.clientX / innerWidth - 0.5, v = e.clientY / innerHeight - 0.5; lean.forEach(([x, y, d]) => { x(u * d); y(v * d); }); });
  }

  // work: the page moves sideways while the section holds still (large screens)
  const track = $(".track");
  if (track) gsap.matchMedia().add("(min-width: 1000px)", () => {
    const panels = $$(".panel"), dir = AR ? 1 : -1, far = () => track.scrollWidth - innerWidth;
    root.classList.add("sideways");
    const move = gsap.to(track, { x: () => dir * far(), ease: "none",
      scrollTrigger: { trigger: "#work", start: "top top", end: () => `+=${far()}`, pin: true, scrub: true, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: s => gsap.set(".track-bar i", { scaleX: s.progress }) } });
    panels.forEach((p, i) => {
      const pic = p.querySelector(".panel-pic"), text = p.querySelectorAll(".panel-text > *");
      if (!i) return;
      gsap.from(pic, { x: -dir * innerWidth * 0.22, ease: "none", scrollTrigger: { trigger: p, containerAnimation: move, start: AR ? "right left" : "left right", end: AR ? "left left" : "right right", scrub: true } });
      gsap.from(text, { y: 60, autoAlpha: 0, duration: 0.9, stagger: 0.07, ease: out, scrollTrigger: { trigger: p, containerAnimation: move, start: AR ? "right 45%" : "left 55%", toggleActions: "play none none reverse" } });
    });
    // each join: the next colour seeps into the panel before it as it crosses the screen
    $$(".seam").forEach(s => gsap.from(s.children, { scaleX: 0.08, transformOrigin: "100% 50%", ease: "none",
      scrollTrigger: { trigger: s, containerAnimation: move, start: AR ? "left 0%" : "left 100%", end: AR ? "left 60%" : "left 40%", scrub: true } }));
    // keyboard users: bring the panel that has focus into view
    const focus = e => { const i = panels.indexOf(e.target.closest(".panel")), st = move.scrollTrigger; if (i >= 0) lenis.scrollTo(st.start + (st.end - st.start) * i / (panels.length - 1), { immediate: true }); };
    const keys = e => e.target.matches(":focus-visible") && focus(e);
    track.addEventListener("focusin", keys);
    return () => { root.classList.remove("sideways"); track.removeEventListener("focusin", keys); };
  });

  // small screens: panels rise as they arrive, and each colour seeps into the one above
  gsap.matchMedia().add("(max-width: 999px)", () => { $$(".seam").forEach(s => gsap.from(s.children, { scaleY: 0.08, transformOrigin: "50% 100%", ease: "none", scrollTrigger: { trigger: s, start: "top 100%", end: "top 50%", scrub: true } }));
    $$(".panel-pic").forEach(p => gsap.from(p, { y: 70, autoAlpha: 0, duration: 1, ease: out, scrollTrigger: { trigger: p, start: "top 88%" } })); });

  // services: a preview follows the pointer
  const peek = $(".peek");
  if (peek) gsap.matchMedia().add("(min-width: 1000px) and (hover: hover)", () => {
    const x = gsap.quickTo(peek, "x", { duration: 0.6, ease: "power3" }), y = gsap.quickTo(peek, "y", { duration: 0.6, ease: "power3" }), list = $(".services");
    list.addEventListener("pointermove", e => {
      const i = $$(".services li").indexOf(e.target.closest("li")), pic = peek.children[i];
      x(e.clientX + (AR ? -peek.offsetWidth - 36 : 36)); y(e.clientY - peek.offsetHeight / 2);
      [...peek.children].forEach(c => c.classList.toggle("on", c === pic)); peek.classList.toggle("on", !!pic?.childElementCount);
    });
    list.addEventListener("pointerleave", () => peek.classList.remove("on"));
  });

  // the "how we work" line is drawn by scrolling
  if ($(".route ol")) gsap.timeline({ scrollTrigger: { trigger: ".route ol", start: "top 85%", end: "top 48%", scrub: 0.6 } })
    .fromTo(".route ol", { "--drawn": 0 }, { "--drawn": 1, ease: "none", duration: 4 }, 0)
    .from(".route li > *", { autoAlpha: 0, y: 30, stagger: 0.45, duration: 0.8 }, 0.1);

  // zigzag edges grow as their section arrives
  $$(".edge").forEach(e => gsap.fromTo(e, { "--grow": 0.08 }, { "--grow": 1, ease: "none", scrollTrigger: { trigger: e, start: "top bottom", end: e.matches("footer") ? "top 80%" : "top 55%", scrub: true } }));
  if ($(".case-pic.phones")) gsap.from(".case-pic.phones > *", { y: 260, duration: 1.4, stagger: 0.12, delay: 0.3, ease: out });
  if ($("#try-phone")) gsap.from("#try-phone", { y: 160, rotate: AR ? -7 : 7, ease: "none", scrollTrigger: { trigger: "#try", start: "top 90%", end: "top 20%", scrub: 0.5 } });
  $$(".case-pic .browser").forEach(b => gsap.from(b, { scale: 0.86, transformOrigin: "50% 0%", ease: "none", scrollTrigger: { trigger: b, start: "top 95%", end: "top 35%", scrub: 0.4 } }));
  $$(".gallery .browser").forEach(b => gsap.from(b, { y: 90, autoAlpha: 0, duration: 1.1, ease: out, scrollTrigger: { trigger: b, start: "top 88%" } }));
  ScrollTrigger.batch(".features li, .services li, .story > *", { start: "top 92%", once: true, onEnter: b => gsap.from(b, { y: 50, autoAlpha: 0, duration: 0.9, stagger: 0.07, ease: out, clearProps: "all" }) });

  // text needs the real font before it is cut into lines
  Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]).then(() => {
    ready();
    lines("h1", { delay: 0.1 });
    gsap.from(".after-title > *", { y: 34, autoAlpha: 0, duration: 1, stagger: 0.09, delay: 0.45, ease: out });
    $$(".rise").forEach(h => lines(h, { scrollTrigger: { trigger: h, start: "top 88%" } }));
    ScrollTrigger.refresh();
  });
  addEventListener("load", () => ScrollTrigger.refresh());
})();
