/* MEDIA: replace files here. */
// SONG PLACEHOLDER: put your track at this path.
const SONG = "assets/music/song.mp3";
// Background photos (Wikimedia Commons). Swap any value for your own path, e.g. "assets/bg/haldi.webp"
const BACKGROUNDS = {
  registry: "Wedding and Engagement Rings 2151px.jpg",
  ring: "Wedding ring with heart shadow.jpg",
  aiburobhaat: "Bengali Aiburo Bhaat Thali, Own Home, Kolkata, West Bengal.jpg",
  mehendi: "Front and back hand mehendi design.jpg",
  briddhi: "Fruits of a wedding ceremony by ROY.jpg",
  haldi: "Gaye Halud Decoration.JPG",
  wedding: "Bengali Hindu wedding DSCN1106 08.jpg",
  reception: "Chandelier about 1700 - Getty collection 88.DH.17.jpg"
};
const commons = "https://commons.wikimedia.org/wiki/";
const src = f => f.includes("/") ? f : `${commons}Special:FilePath/${encodeURIComponent(f)}?width=500`;
const photos = (folder, name) => [1,2,3,4,5,6].map(n => `assets/images/${folder}/${name}-${n}.jpg`);
const video = name => `assets/videos/${name}.mp4`;
const maps = q => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

// id, menu label, title, Bengali, when, text, colour 1, colour 2, petal, extras
const chapters = [
  ["us","Us","A little glimpse of us","আমরা","","Small moments, kept close.","#3d0a12","#3d0a12","#f4b6c2",{photos:photos("us","us")}],
  ["registry","Registry","The first signature","শুভ সূচনা","26 October 2026","One promise, written down. The story begins.","#4a2c0c","#4a2c0c","#b3172f",{photos:photos("registry","registry")}],
  ["ring","Ring","A promise in gold","আংটি বদল","18 November 2026<br>Bonobithi Resort, Ghatakpukur","An evening when the promise caught the light.","#2e0d22","#2e0d22","#e2bd72",{film:video("ring-ceremony"),heading:"Some Moments from That Day",photos:photos("ring","ring")}],
  ["aiburobhaat","Aiburobhaat","A taste of home","আইবুড়োভাত","28 January 2027<br>12:00 PM onwards","A feast of family favourites, sweets and laughter.","#40200a","#40200a","#a3202f",{}],
  ["mehendi","Mehendi","Hues of love","মেহেন্দি","28 January 2027<br>4:00 PM onwards","Patterns bloom on every palm. Mehendi artists will be available.","#0c2e20","#0c2e20","#9fce6a",{}],
  ["briddhi","Briddhi","Blessings first","বৃদ্ধি","29 January 2027<br>8:00 AM onwards","Lamps, alpana and the blessings of those who came before.","#4d0910","#4d0910","#fff4dc",{}],
  ["haldi","Haldi","Wrapped in sunshine","গায়ে হলুদ","29 January 2027<br>10:00 AM onwards","Turmeric, marigolds and a morning full of colour.","#5a2e00","#5a2e00","#fff1a8",{}],
  ["wedding","Wedding","The grand wedding","শুভ বিবাহ","29 January 2027<br>6:30 PM onwards<br>Satyajit Ray Park, Baishnabghata Patuli Township","Conch shells, the sacred fire and two lives become one.","#52050f","#52050f","#ffcf5c",{map:maps("Satyajit Ray Park, Baishnabghata Patuli Township, Kolkata")}],
  ["reception","Reception","An evening of elegance","বউভাত ও সংবর্ধনা","31 January 2027<br>7:00 PM onwards<br>Bally Deshbandhu Club, 368 GT Road, Bally, Howrah 711201","Come celebrate under soft lights and flowers.","#3f1c26","#3f1c26","#fff9ef",{map:maps("Bali Deshbandhu Club, 368 GT Road, Bally, Howrah 711201")}]
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

$("main").innerHTML = chapters.map(([id,, title, bn, when, text, a, b, petal, x]) => `
<section class="ch" id="${id}" data-petal="${petal}" style="--a:${a};--b:${b};${x.ink ? `--ink:${x.ink}` : ""}">
  <div class="bg">${BACKGROUNDS[id] ? `<img src="${src(BACKGROUNDS[id])}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : ""}</div>
  <p class="drift" lang="bn" aria-hidden="true">${bn}</p>
  <div class="copy"><h2>${title}</h2>${when ? `<p class="when">${when}</p>` : ""}<p>${text}</p>${x.map ? `<a class="btn" href="${x.map}" target="_blank" rel="noopener">Open in Google Maps</a>` : ""}</div>
  ${x.film ? `<video class="film" muted loop playsinline preload="none" data-src="${x.film}" aria-label="Ring ceremony film, tap to enlarge"></video>` : ""}
  ${x.heading ? `<h3>${x.heading}</h3>` : ""}
  ${x.photos ? `<div class="strip">${x.photos.map((p, i) => `<button type="button" data-full="${p}"><img src="${p}" alt="Photograph ${i + 1}" loading="lazy"></button>`).join("")}</div>` : ""}
</section>`).join("");
document.addEventListener("error", e => { if (e.target.matches?.(".strip img")) e.target.replaceWith("Your photo"); }, true);

/* Endless photo ribbons: each photo that leaves on the left rejoins on the right */
$$(".strip").forEach(strip => {
  const track = document.createElement("div");
  track.className = "track";
  [...strip.children].forEach((c, i) => c.classList.toggle("low", i % 2 === 1));
  track.append(...strip.children);
  [...track.children].forEach(c => track.append(c.cloneNode(true)));
  strip.append(track);
  let offset = 0, last = 0, frame = 0;
  let x = null, moved = 0, dragging = false;
  // move by any distance, either way, rotating photos so there is no end
  const move = distance => {
    offset += distance;
    let width;
    while ((width = track.firstElementChild.offsetWidth + 14) > 14 && offset >= width) { offset -= width; track.append(track.firstElementChild); }
    while (offset < 0) { track.prepend(track.lastElementChild); offset += track.firstElementChild.offsetWidth + 14; }
    track.style.transform = `translate3d(${-offset}px,0,0)`;
  };
  strip.addEventListener("pointerdown", e => { x = e.clientX; moved = 0; dragging = true; });
  addEventListener("pointermove", e => {
    if (!dragging) return;
    moved += Math.abs(e.clientX - x);
    move(x - e.clientX);
    x = e.clientX;
  });
  ["pointerup", "pointercancel"].forEach(type => addEventListener(type, () => dragging = false));
  // a swipe must not open the photo; a tap still does
  strip.addEventListener("click", e => { if (moved > 8) e.stopPropagation(); moved = 0; });
  strip.addEventListener("dragstart", e => e.preventDefault());
  const step = now => {
    if (!(dragging && moved > 8) && !$("dialog").open) move(Math.min(now - (last || now), 50) * .04);
    last = now;
    frame = requestAnimationFrame(step);
  };
  // load and move only when the ribbon is close to the screen
  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    last = 0;
    if (!entry.isIntersecting) return;
    $$("img", track).forEach(img => img.loading = "eager");
    if (!calm) frame = requestAnimationFrame(step);
  }, { rootMargin: "60% 0px" }).observe(strip);
});

/* Fullscreen photo and film */
const dialog = $("dialog"), view = $("div", dialog);
document.addEventListener("click", e => {
  const photo = e.target.closest("[data-full]"), film = e.target.closest(".film");
  if (photo) view.innerHTML = `<img src="${photo.dataset.full}" alt="Photograph">`;
  else if (film) view.innerHTML = `<video src="${film.dataset.src}" controls autoplay playsinline></video>`;
  else return;
  if (film) song.pause();
  dialog.showModal();
});
$("button", dialog).onclick = () => dialog.close();
dialog.onclose = () => { view.innerHTML = ""; play(); };

/* Lazy video */
const films = new IntersectionObserver(list => list.forEach(({ target: v, isIntersecting }) => {
  if (!isIntersecting) return v.pause();
  if (!v.src) v.src = v.dataset.src;
  if (!calm) v.play().catch(() => {});
}), { rootMargin: "150% 0px" });
$$(".film").forEach(v => { v.poster = "assets/images/ring/ring-poster.jpg"; v.preload = "auto"; });
$$("video[data-src]").forEach(v => { v.onloadeddata = () => v.classList.add("on"); films.observe(v); });

/* Chapter dock and petal colour */
const dock = $(".dock");
dock.innerHTML = chapters.map(([id, label]) => `<a href="#${id}">${label}</a>`).join("");
const spy = new IntersectionObserver(list => list.forEach(({ target, isIntersecting }) => {
  if (!isIntersecting) return;
  document.documentElement.style.setProperty("--petal", target.dataset.petal);
  $$("a", dock).forEach(a => {
    const on = a.hash === "#" + target.id;
    a.classList.toggle("on", on);
    if (on) dock.scrollTo({ left: a.offsetLeft - dock.clientWidth / 2 + a.offsetWidth / 2, behavior: "smooth" });
  });
}), { rootMargin: "-45% 0px -50% 0px" });
$$(".ch").forEach(s => spy.observe(s));

for (let i = 0; i < 16; i++) {
  const p = document.createElement("i");
  p.style.cssText = `left:${Math.random() * 100}%;animation-duration:${7 + Math.random() * 8}s;animation-delay:-${Math.random() * 12}s`;
  $(".petals").append(p);
}

/* Red thread draws with the journey */
const draw = () => document.documentElement.style.setProperty("--left", 1 - scrollY / (document.documentElement.scrollHeight - innerHeight));
addEventListener("scroll", draw, { passive: true }); draw();

/* Flowing motion */
if (!calm && window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis) {
    const lenis = new Lenis({ anchors: true, lerp: .08 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
  }
  gsap.set(".door", { transformPerspective: 1200 });
  gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom bottom", scrub: 1 } })
    .to(".door.l", { rotationY: 100 }, 0)
    .to(".door.r", { rotationY: -100 }, 0)
    .to(".cue", { opacity: 0, duration: .1 }, 0);
  $$(".ch").forEach((s, i) => {
    const side = i % 2 ? 1 : -1;
    const through = { trigger: s, start: "top bottom", end: "bottom top", scrub: 1 };
    gsap.fromTo($(".drift", s), { y: 50, scale: .85 }, { y: -30, scale: 1, ease: "none", scrollTrigger: through });
    gsap.from($(".copy", s).children, { y: 70, x: side * 30, opacity: 0, stagger: .12, scrollTrigger: { trigger: $(".copy", s), start: "top 95%", end: "top 45%", scrub: 1 } });
  });
}

/* Lettering always fits inside the phone screen */
const fit = () => $$(".drift").forEach(d => {
  d.style.fontSize = "80px";
  d.style.fontSize = Math.min(96, 80 * (d.parentElement.clientWidth - 40) / d.offsetWidth) + "px";
});
document.fonts.ready.then(fit);
addEventListener("resize", fit);

/* Song: tries at once; phones only allow sound after the first tap */
const song = new Audio(SONG);
song.loop = true;
const play = () => { if (!$("dialog video") && song.paused) song.play().catch(() => {}); };
addEventListener("load", play);
["pointerup", "touchend", "click", "keydown"].forEach(e => addEventListener(e, play, { passive: true }));
document.addEventListener("visibilitychange", () => document.hidden ? song.pause() : play());
/* The button opens the gate slowly and stops on the names */
$(".cue").onclick = () => {
  if (calm) return $("#us").scrollIntoView();
  const from = scrollY, to = $(".hero").offsetHeight - $(".stage").offsetHeight, start = performance.now();
  let stopped = false;
  ["touchstart", "wheel"].forEach(e => addEventListener(e, () => stopped = true, { once: true, passive: true }));
  requestAnimationFrame(function step(now) {
    if (stopped) return;
    const t = Math.min(1, Math.max(0, (now - start) / 3500));
    scrollTo(0, from + (to - from) * (.5 - Math.cos(Math.PI * t) / 2));
    if (t < 1) requestAnimationFrame(step);
  });
};


/* Flower garlands, drawn in code so they load instantly */
const garlands = (lengths, colours) => `<svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMin meet"><path d="M0 4H360" stroke="#e2bd72" stroke-width="5"/>${lengths.map((n, i) => {
  const x = 12 + i * (336 / (lengths.length - 1));
  return `<g class="sway" style="animation-delay:-${i * .7}s">${Array.from({ length: n }, (_, k) => `<circle cx="${x}" cy="${14 + k * 13}" r="6.5" fill="${colours[k % colours.length]}"/>`).join("")}<path d="M${x} ${14 + n * 13}q-9 12 0 24q9-12 0-24" fill="#2f7d3b"/></g>`;
}).join("")}</svg>`;
const diya = `<svg class="diya" viewBox="0 0 60 60"><path class="flame" d="M30 6q14 18 0 27q-14-9 0-27" fill="#ffc53d"/><path d="M4 34h52q-6 22-26 22T4 34" fill="#b5562a" stroke="#e2bd72" stroke-width="2"/></svg>`;
$(".names").insertAdjacentHTML("beforebegin", `<div class="deco arch" aria-hidden="true"></div>`);
$(".stage").insertAdjacentHTML("beforeend", `<div class="deco toran" aria-hidden="true">${garlands([14,9,6,4,3,4,6,9,14], ["#f59a0b","#ffc21c","#f59a0b","#fff4dc"])}${diya}${diya}</div>`);
$("#us .bg").innerHTML = garlands([19,13,17,8,6,8,17,13,19], ["#fff8e8","#fff8e8","#fff8e8","#c8102e"]);