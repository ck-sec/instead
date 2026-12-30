// The page works without this. It moves the slider's sea, and plays the clips. Nothing is counted or sent.
document.documentElement.classList.add("js");
addEventListener("DOMContentLoaded", () => {
  const $ = q => document.querySelector(q), all = q => [...document.querySelectorAll(q)];
  const bar = $(".bar"), get = $("#get"), end = $(".end"), hours = $("#hours"), day = $(".day"), sea = $(".fl"), posts = all(".post"), calm = matchMedia("(prefers-reduced-motion: reduce)");
  let asked = 0;
  /* hours a day, times 365, in full days of 24 hours */
  const count = () => { const h = +hours.value, d = Math.floor(h * 365 / 24), whole = Math.floor(h), text = h === .5 ? "Half an hour" : h === 1 ? "One hour" : `${whole}${h % 1 ? "½" : ""} hours`;
    hours.style.setProperty("--v", h); hours.setAttribute("aria-valuetext", `${text} a day`); $("#each").textContent = `${text} a day ${h <= 1 ? "is" : "are"}`; $("#days").textContent = `${d} days`;
    /* up to an hour the room stays dry, after that night falls and the water rises */ day.classList.toggle("night", h > 1); sea.style.setProperty("--y", (h > 1 ? 45 - (h - 1.5) * 1.15 : 54 - h * 3.4) + "cqw"); posts.forEach(e => e.classList.toggle("on", h >= +e.dataset.at)); };
  hours.addEventListener("input", count); count();
  const draw = () => { asked = 0; const h = innerHeight, seen = e => { const b = e.getBoundingClientRect(); return b.top < h * .8 && b.bottom > 0; }; bar.classList.toggle("on", scrollY > h * .8 && !seen(get) && !seen(end)); };
  $('a[href="#install"]').addEventListener("click", () => { $("#install").open = true; });
  /* on phones the room moves to the thing you picked */
  all(".goal").forEach((g, i) => g.addEventListener("toggle", e => { if (e.newState === "open") $(".goals").style.setProperty("--c", parseFloat(all(".spot")[i].style.getPropertyValue("--px")) / 100); }));
  /* The clips in the phones only play while you can see them. A tap stops one. Whoever wants less motion sees still pictures and can start them. */
  const clips = all(".scr"), play = b => { const v = b.firstElementChild; if (b.dataset.off || document.hidden || !b.dataset.seen) v.pause(); else v.play().catch(() => {}); b.classList.toggle("off", !!b.dataset.off); };
  const eye = new IntersectionObserver(l => l.forEach(e => { e.target.dataset.seen = e.isIntersecting ? "1" : ""; play(e.target); }), { threshold: .25 });
  clips.forEach(b => { b.dataset.off = calm.matches ? "1" : ""; b.onclick = () => { b.dataset.off = b.dataset.off ? "" : "1"; play(b); }; b.classList.toggle("off", calm.matches); eye.observe(b); });
  document.addEventListener("visibilitychange", () => clips.forEach(play));
  /* on phones the three screens stand in a row that you swipe: the dots say which one you see */
  const row = $(".three"), dots = all(".dots i"); row.addEventListener("scroll", () => { const n = Math.round(row.scrollLeft / Math.max(1, row.scrollWidth - row.clientWidth) * 2); dots.forEach((d, i) => d.classList.toggle("on", i === n)); }, { passive: true });
  /* the cards next to the first phone light up when their moment comes */
  const first = $(".stage video"), light = () => { const t = first.currentTime; $(".c1").classList.toggle("now", t > .4 && t < 2.9); $(".c2").classList.toggle("now", t >= 2.9 && t < 6.6); $(".c3").classList.toggle("now", t >= 7 && t < 11.2); $(".stage .phone").classList.toggle("hit", t > 3.25 && t < 4.4); };
  first.addEventListener("timeupdate", light);
  const ask = () => { asked = asked || requestAnimationFrame(draw); };
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); draw();
});
