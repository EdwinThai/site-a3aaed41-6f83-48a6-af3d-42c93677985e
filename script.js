{
const $ = s => document.querySelector(s), alla = s => [...document.querySelectorAll(s)];
const stilla = matchMedia("(prefers-reduced-motion: reduce)").matches;

// filmen i toppen går av sig själv, men står still för den som valt mindre rörelse på sin mobil eller dator
const film = $("#film");
if (stilla) { film.removeAttribute("autoplay"); film.pause(); } else film.play().catch(() => {});

// Boka-knappen följer med mellan toppen och slutet, men inte över prislistan
const flyt = $("#flyt"), syns = new Set();
const vakt = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? syns.add(e.target) : syns.delete(e.target)); flyt.classList.toggle("syns", !syns.size); });
[$(".topp"), $(".menu-groups"), $(".kontakt"), $("footer")].forEach(x => vakt.observe(x));

// loggan längst ner skrivs in som i toppen, en gång, först när man har kommit ner till den
if (!stilla) {
  const signatur = $(".signatur"); signatur.classList.add("vantar");
  new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { signatur.classList.replace("vantar", "skrivs"); o.disconnect(); } }, { threshold: .7 }).observe(signatur);
}

// lugn intoning
if (!stilla) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("framme"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  alla("main h2, .menu-groups, .har figure, .tre figure, .om p, .om img, .inne>*, .kontakt>div, details").forEach(x => {
    if (x.closest(".kvall")) return;
    x.classList.add("in"); if (x.matches(".tre figure, .kontakt>div")) x.style.setProperty("--d", [...x.parentNode.children].indexOf(x) * .12 + "s"); io.observe(x);
  });
}
}
