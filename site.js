// The sea on the start page: how far somebody has scrolled decides how high it stands. Nothing is counted or sent.
document.documentElement.classList.add("js");
addEventListener("DOMContentLoaded", () => {
  const $ = q => document.querySelector(q), all = q => [...document.querySelectorAll(q)];
  const rise = $(".rise"), scene = $(".scene"), says = all(".say"), pens = all(".pen"), posts = all(".post"), min = $("#min"), what = $("#what"), bar = $(".bar"), get = $("#get"), end = $(".end");
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), mix = (p, a, b, from, to) => from + (to - from) * Math.min(1, Math.max(0, (p - a) / (b - a)));
  let asked = 0;
  const draw = () => {
    asked = 0; const h = innerHeight, r = rise.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - h)));
    const now = p < .18 ? 0 : p < .54 ? 1 : p < .79 ? 2 : 3, top = h < 620 ? .4 : .56, level = p < .51 ? mix(p, .03, .48, .24, top) : mix(p, .51, .62, top, .3), left = Math.ceil(mix(p, .05, .48, 30, 0)), sec = 300 - Math.round(mix(p, .82, 1, 0, 24));
    scene.style.setProperty("--l", calm.matches ? [.24, .5, .3, .3][now] : level); scene.style.setProperty("--x", calm.matches ? 0 : `${p * 240}px`);
    says.forEach((e, i) => e.classList.toggle("on", i === now)); pens.forEach((e, i) => e.classList.toggle("on", i === now));
    posts.forEach(e => e.classList.toggle("on", p > e.dataset.at && p < .51));
    min.textContent = now > 2 ? `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, 0)}` : left ? `${left} min left` : "Time\u2019s up"; what.textContent = now > 2 ? "Read ten pages" : "for the apps on your list";
    const seen = e => { const b = e.getBoundingClientRect(); return b.top < h * .8 && b.bottom > 0; };
    bar.classList.toggle("on", scrollY > h * .8 && !seen(get) && !seen(end));
  };
  /* The clips in the phones only play while you can see them. A tap stops one. Whoever wants less motion sees still pictures and can start them. */
  const clips = all(".scr"), play = b => { const v = b.firstElementChild; if (b.dataset.off || document.hidden || !b.dataset.seen) v.pause(); else v.play().catch(() => {}); b.classList.toggle("off", !!b.dataset.off); };
  const eye = new IntersectionObserver(l => l.forEach(e => { e.target.dataset.seen = e.isIntersecting ? "1" : ""; play(e.target); }), { threshold: .25 });
  clips.forEach(b => { b.dataset.off = calm.matches ? "1" : ""; b.onclick = () => { b.dataset.off = b.dataset.off ? "" : "1"; play(b); }; b.classList.toggle("off", calm.matches); eye.observe(b); });
  document.addEventListener("visibilitychange", () => clips.forEach(play));
  /* the cards next to the first phone light up when their moment comes */
  const first = $(".stage video"), light = () => { const t = first.currentTime; $(".c1").classList.toggle("now", t > .4 && t < 2.9); $(".c2").classList.toggle("now", t >= 2.9 && t < 6.6); $(".c3").classList.toggle("now", t >= 7 && t < 11.2); $(".stage .phone").classList.toggle("hit", t > 3.25 && t < 4.4); };
  first.addEventListener("timeupdate", light);
  const ask = () => { asked = asked || requestAnimationFrame(draw); };
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); draw();
});
