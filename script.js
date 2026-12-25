/*
 * WEDDING CONFIGURATION
 * Replace media paths here only. Add your photographs to the matching folders;
 * the galleries intentionally contain exactly six slots each.
 */
const weddingConfig = {
  couple: { bride: "Sreya", groom: "Souvik" },
  media: {
    // Replace these six files with the Registry Ceremony photographs.
    registry: [
      "assets/images/registry/registry-1.jpg",
      "assets/images/registry/registry-2.jpg",
      "assets/images/registry/registry-3.jpg",
      "assets/images/registry/registry-4.jpg",
      "assets/images/registry/registry-5.jpg",
      "assets/images/registry/registry-6.jpg"
    ],
    // Replace this portrait video with the Ring Ceremony film (9:16 MP4).
    ringVideo: "assets/videos/ring-ceremony.mp4",
    // Replace these six files with the Ring Ceremony photographs.
    ringGallery: [
      "assets/images/ring/ring-1.jpg",
      "assets/images/ring/ring-2.jpg",
      "assets/images/ring/ring-3.jpg",
      "assets/images/ring/ring-4.jpg",
      "assets/images/ring/ring-5.jpg",
      "assets/images/ring/ring-6.jpg"
    ],
    // Optional. Music stays unavailable/hidden if this file is not present.
    music: "assets/music/wedding-theme.mp3"
  },
  events: [
    {
      id: "registry", chapter: "01 / THE FIRST PROMISE", theme: "registry",
      title: "THE BEGINNING OF FOREVER", bengali: "শুভ সূচনা", date: "26 October 2026",
      dateDisplay: "26 OCTOBER 2026", description: "Every beautiful journey begins with a promise. On 26 October 2026, Sreya and Souvik began their journey together with their Registry Ceremony.",
      story: "A promise becomes the first page: two lives, one beginning, and a story ready to unfold.",
      gallery: "registry", galleryTitle: "A DAY TO REMEMBER", galleryBengali: "শুভ সূচনার কিছু মুহূর্ত"
    },
    {
      id: "ring", chapter: "02 / A PROMISE IN GOLD", theme: "ring",
      title: "A PROMISE SEALED IN GOLD", bengali: "আংটি বদলের মুহূর্ত", date: "18 November 2026",
      dateDisplay: "18 NOVEMBER 2026", venue: "Bonobithi Resort, Ghatakpukur",
      description: "An evening of promises, smiles, celebrations, and beautiful memories. The Ring Ceremony of Sreya and Souvik was celebrated at Bonobithi Resort, Ghatakpukur.",
      story: "The promise catches the light. An evening of smiles and celebration gives this story its next golden chapter.",
      video: true, gallery: "ringGallery", galleryTitle: "MOMENTS FROM THAT DAY", galleryBengali: "সেই দিনের কিছু সুন্দর মুহূর্ত"
    },
    {
      id: "aiburobhaat", chapter: "03 / A TASTE OF HOME", theme: "aiburobhaat",
      title: "THE FLAVOURS OF TRADITION", bengali: "আইবুড়োভাত", date: "28 January 2027", dateDisplay: "28 JANUARY 2027", time: "12:00 PM onwards",
      description: "A celebration of cherished traditions, delicious Bengali delicacies, laughter, and the warmth of family.",
      story: "The next page is shared around familiar flavours, treasured traditions, and the warmth of family."
    },
    {
      id: "mehendi", chapter: "04 / COLOUR ME LOVE", theme: "mehendi",
      title: "PAINTED IN THE HUES OF LOVE", bengali: "মেহেন্দি", date: "28 January 2027", dateDisplay: "28 JANUARY 2027", time: "4:00 PM onwards",
      description: "An afternoon filled with beautiful henna designs, music, colours, laughter, and endless celebrations.", announcement: "MEHENDI ARTISTS WILL BE AVAILABLE.",
      story: "Colour finds its way into the celebration: patterns, music, laughter, and hands adorned in henna."
    },
    {
      id: "bridehi", chapter: "05 / BLESSINGS BEFORE THE BEGINNING", theme: "bridehi",
      title: "BLESSINGS BEFORE THE BEGINNING", bengali: "বৃদ্ধি", date: "29 January 2027", dateDisplay: "29 JANUARY 2027", time: "8:00 PM onwards",
      description: "A beautiful traditional Bengali wedding ritual filled with blessings, family traditions, and heartfelt wishes for the journey ahead.",
      story: "Before the wedding, a moment for blessings—tradition holding space for all that lies ahead."
    },
    {
      id: "haldi", chapter: "06 / WRAPPED IN SUNSHINE", theme: "haldi",
      title: "WRAPPED IN SUNSHINE", bengali: "গায়ে হলুদ", date: "29 January 2027", dateDisplay: "29 JANUARY 2027", time: "10:00 AM onwards",
      description: "A joyful celebration of sunshine, turmeric, laughter, blessings, and the vibrant colours of Bengali wedding traditions.",
      story: "Sunshine, turmeric, and blessings brighten the way toward the most-awaited promise."
    },
    {
      id: "wedding", chapter: "07 / THE GRAND CELEBRATION", theme: "wedding",
      title: "THE BEGINNING OF FOREVER", bengali: "শুভ বিবাহ", date: "29 January 2027", dateDisplay: "29 JANUARY 2027", time: "6:30 PM onwards",
      venue: "Satyajit Ray Park", address: "Baishnabghata Patuli Township", maps: "https://www.google.com/maps/search/?api=1&query=Satyajit+Ray+Park+Baishnabghata+Patuli+Township+Kolkata+West+Bengal",
      description: "Two hearts, two families, and one beautiful promise for a lifetime.",
      story: "Here the chapters meet: two hearts, two families, and one beautiful promise for a lifetime."
    },
    {
      id: "reception", chapter: "08 / AN EVENING OF ELEGANCE", theme: "reception",
      title: "AN EVENING OF ELEGANCE", bengali: "শুভ বিবাহোত্তর সংবর্ধনা", date: "31 January 2027", dateDisplay: "31 JANUARY 2027", time: "7:00 PM onwards",
      venue: "Bali Deshbandhu Club", address: "368 GT Road, Bali, Howrah, West Bengal 711201.", maps: "https://www.google.com/maps/search/?api=1&query=Bali+Deshbandhu+Club+368+GT+Road+Bali+Howrah+West+Bengal+711201",
      description: "A beautiful evening of celebration, togetherness, heartfelt wishes, and unforgettable memories as family and friends come together to celebrate Sreya and Souvik.",
      story: "The vows become a celebration—one evening to gather, share heartfelt wishes, and carry these memories forward."
    }
  ]
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
const mediaUrl = (path) => encodeURI(path);

function renderEvent(event) {
  const isGalleryEvent = Boolean(event.gallery);
  const infoLines = [event.venue, event.address].filter(Boolean).map(escapeHTML).join("<br>");
  const timeLine = event.time ? `<p class="card-time">${escapeHTML(event.time.toUpperCase())}</p>` : "";
  const infoCard = `<div class="info-card reveal"><div class="card-date">${escapeHTML(event.dateDisplay)}</div>${timeLine}${infoLines ? `<p class="card-venue">${infoLines}</p>` : ""}${event.announcement ? `<p class="card-time">${escapeHTML(event.announcement)}</p>` : ""}${event.maps ? `<a class="maps-link" href="${escapeHTML(event.maps)}" target="_blank" rel="noopener noreferrer">${event.id === "wedding" ? "VIEW WEDDING VENUE" : "VIEW RECEPTION VENUE"}</a>` : ""}</div>`;
  const gallery = isGalleryEvent ? `<div class="event-gallery-wrap reveal"><div class="gallery-heading"><h3>${escapeHTML(event.galleryTitle)}</h3><p class="bengali" lang="bn">${escapeHTML(event.galleryBengali)}</p></div><div class="photo-gallery" data-gallery="${escapeHTML(event.gallery)}" aria-label="${escapeHTML(event.galleryTitle)} photographs"></div></div>` : "";
  const video = event.video ? `<div class="video-feature reveal"><div class="video-frame"><video class="ring-video" playsinline muted loop preload="metadata" aria-label="Ring ceremony portrait film"></video><button class="video-controls" type="button" aria-label="Play ring ceremony video">▶</button></div><p class="video-caption">A LITTLE FILM OF A VERY BIG PROMISE</p></div>` : "";
  const copy = `<div class="event-copy"><header class="event-head reveal"><p class="event-kicker">${escapeHTML(event.chapter)}</p><h2 id="${event.id}-heading">${escapeHTML(event.title)}</h2><p class="bengali" lang="bn">${escapeHTML(event.bengali)}</p><p class="event-date-line">${escapeHTML(event.dateDisplay)}${event.time ? ` &nbsp;·&nbsp; ${escapeHTML(event.time.toUpperCase())}` : ""}</p><p class="event-description">${escapeHTML(event.description)}</p></header>${infoCard}</div>`;
  let content;
  if (event.id === "registry") content = `<div class="event-layout">${copy}${gallery}</div>`;
  else if (event.id === "ring") content = `<div class="event-layout">${copy}${video}</div>${gallery}`;
  else content = `<div class="section-inner">${copy}</div>`;
  return `<section class="event-section event-section--${event.theme}" id="${event.id}" aria-labelledby="${event.id}-heading"><div class="chapter-seal" aria-hidden="true"><span>${event.chapter.slice(0, 2)}</span><i>✺</i></div><div class="section-inner">${content}</div></section><aside class="story-bridge" aria-label="Chapter transition"><span class="story-bridge-index">${escapeHTML(event.chapter.split(" / ")[0])}</span><span class="story-bridge-ornament" aria-hidden="true">❋</span><p class="story-bridge-copy">${escapeHTML(event.story)}</p><span class="story-bridge-tail" aria-hidden="true"></span></aside>`;
}

function mountEvents() {
  const root = $("#events-root");
  root.innerHTML = weddingConfig.events.map(renderEvent).join("");
  $$("[data-gallery]").forEach((galleryEl) => {
    const paths = weddingConfig.media[galleryEl.dataset.gallery] || [];
    const buttons = paths.slice(0, 6).map((path, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "gallery-item";
      button.setAttribute("aria-label", `Open ${galleryEl.getAttribute("aria-label")} photograph ${index + 1}`);
      button.dataset.src = path;
      button.dataset.caption = `${galleryEl.getAttribute("aria-label")} · ${String(index + 1).padStart(2, "0")}`;
      const image = document.createElement("img");
      image.src = mediaUrl(path);
      image.alt = `${galleryEl.getAttribute("aria-label")} photograph ${index + 1}`;
      image.loading = "lazy";
      image.decoding = "async";
      image.addEventListener("error", () => button.classList.add("is-missing"), { once: true });
      const placeholder = document.createElement("span");
      placeholder.className = "gallery-placeholder";
      placeholder.innerHTML = `<span>PHOTOGRAPH ${String(index + 1).padStart(2, "0")}</span>`;
      button.append(image, placeholder);
      return button;
    });
    galleryEl.replaceChildren(...buttons);
  });
  const ringVideo = $(".ring-video");
  if (ringVideo) {
    ringVideo.setAttribute("playsinline", "");
    ringVideo.setAttribute("webkit-playsinline", "");
    ringVideo.muted = true;
    ringVideo.loop = true;
    ringVideo.preload = "metadata";
    ringVideo.controls = false;
    ringVideo.src = mediaUrl(weddingConfig.media.ringVideo);
    ringVideo.load();
    ringVideo.addEventListener("loadedmetadata", () => {
      ringVideo.closest(".video-frame")?.classList.add("is-ready");
    }, { once: true });
    ringVideo.addEventListener("loadeddata", () => {
      ringVideo.closest(".video-frame")?.classList.add("has-frame");
    }, { once: true });
    ringVideo.addEventListener("error", () => {
      const frame = ringVideo.closest(".video-frame");
      if (frame && ringVideo.error?.code !== MediaError.MEDIA_ERR_ABORTED) {
        frame.classList.remove("is-ready", "has-frame");
        frame.classList.add("has-error");
        let fallback = frame.querySelector(".video-fallback");
        if (!fallback) {
          fallback = document.createElement("div");
          fallback.className = "video-fallback";
          fallback.setAttribute("role", "status");
          fallback.innerHTML = '<b>✧</b><span>THE RING CEREMONY FILM</span><span>OPEN THIS PAGE WITH A LOCAL WEB SERVER TO PLAY VIDEO</span><button class="video-retry" type="button">TRY AGAIN</button>';
          frame.append(fallback);
          fallback.querySelector(".video-retry").addEventListener("click", () => {
            ringVideo.pause();
            ringVideo.load();
            fallback.remove();
            frame.classList.remove("has-error");
            frame.querySelector(".video-controls").hidden = false;
          });
        }
        frame.querySelector(".video-controls").hidden = true;
      }
    });
    ringVideo.addEventListener("stalled", () => ringVideo.load(), { once: true });
  }
}

function setupLoaderAndHero() {
  const loader = $(".loader");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reducedMotion && window.gsap) {
    gsap.fromTo(".loader-names b", { y: 28, opacity: 0, rotateX: -45 }, { y: 0, opacity: 1, rotateX: 0, duration: .75, stagger: .18, ease: "back.out(1.6)", delay: .08 });
    gsap.fromTo(".loader-seal", { scale: .3, rotation: -75, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 1, ease: "back.out(2)", delay: .2 });
    gsap.fromTo(".loader-note", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .45, delay: .55 });
  }
  const finish = () => {
    document.body.classList.remove("is-loading");
    loader?.classList.add("is-done");
    if (window.gsap && !reducedMotion) {
      gsap.fromTo(".hero-door", { scaleX: 1 }, { scaleX: 0, duration: 1.2, stagger: .08, ease: "power4.inOut", delay: .1, transformOrigin: (index) => index ? "right center" : "left center" });
      gsap.fromTo(".hero-letter", { yPercent: 125, opacity: 0, rotateX: 48 }, { yPercent: 0, opacity: 1, rotateX: 0, duration: .9, stagger: { each: .045, from: "center" }, ease: "power4.out", delay: .32 });
      gsap.fromTo(".hero-ornament", { scaleX: .25, opacity: 0 }, { scaleX: 1, opacity: 1, duration: .8, ease: "power3.out", delay: .45 });
      gsap.fromTo(".hero-alpana", { rotation: -18, scale: .82, opacity: 0 }, { rotation: 0, scale: 1, opacity: 1, duration: 1.7, ease: "power3.out", delay: .28 });
      gsap.fromTo(".hero-eyebrow, .hero-bengali, .hero-subtitle, .scroll-cue", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .75, stagger: .12, ease: "power2.out", delay: .65 });
    }
    window.setTimeout(() => loader?.remove(), 650);
  };
  if (document.readyState === "complete") window.setTimeout(finish, 100);
  else window.addEventListener("load", () => window.setTimeout(finish, 120), { once: true });
  window.setTimeout(finish, 1800);
}

function setupNavigation() {
  const toggle = $(".menu-toggle");
  const nav = $(".site-nav");
  const closeMenu = () => { toggle?.setAttribute("aria-expanded", "false"); toggle?.setAttribute("aria-label", "Open navigation"); nav?.classList.remove("is-open"); };
  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.classList.toggle("is-open", open);
  });
  $$(".site-nav a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });
  const sections = weddingConfig.events.map(({ id }) => document.getElementById(id)).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      $$(".site-nav a").forEach((link) => link.classList.toggle("active", link.hash === `#${entry.target.id}`));
    }), { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => observer.observe(section));
  }
}

function setupScrollFeatures() {
  const progress = $(".scroll-progress span");
  const topButton = $(".to-top");
  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
    topButton.classList.toggle("is-visible", window.scrollY > window.innerHeight * .7);
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
  update();
}

function setupRevealAnimations() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("js-motion");
  const reveals = $$(".reveal");
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    const intro = gsap.timeline({ scrollTrigger: { trigger: ".chapter-intro", start: "top 78%", once: true } });
    intro.fromTo(".chapter-intro .eyebrow", { y: 16, opacity: 0, letterSpacing: ".42em" }, { y: 0, opacity: 1, letterSpacing: ".22em", duration: .65, ease: "power2.out" })
      .fromTo(".chapter-intro h2", { y: 46, opacity: 0, clipPath: "inset(0 0 42% 0)" }, { y: 0, opacity: 1, clipPath: "inset(0 0 0% 0)", duration: .9, ease: "power3.out" }, "-=.22")
      .fromTo(".chapter-intro .bengali, .intro-copy, .chapter-rule", { y: 14, opacity: 0, scale: .96 }, { y: 0, opacity: 1, scale: 1, duration: .55, stagger: .12, ease: "power2.out" }, "-=.35");
    gsap.utils.toArray(".reveal:not(.event-head):not(.info-card)").forEach((element) => {
      gsap.fromTo(element, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: "power2.out", scrollTrigger: { trigger: element, start: "top 88%", once: true } });
    });
    gsap.utils.toArray(".event-section").forEach((section) => {
      const heading = section.querySelector(".event-head");
      if (!heading) return;
      const chapter = gsap.timeline({ scrollTrigger: { trigger: heading, start: "top 84%", once: true } });
      chapter.fromTo(heading, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: "power2.out" })
        .fromTo(heading.querySelector("h2"), { y: 24, clipPath: "inset(0 0 65% 0)" }, { y: 0, clipPath: "inset(0 0 0% 0)", duration: .8, ease: "power3.out" }, "-=.25")
        .fromTo(heading.querySelectorAll(".bengali, .event-date-line, .event-description"), { y: 13, opacity: 0 }, { y: 0, opacity: 1, duration: .55, stagger: .09, ease: "power2.out" }, "-=.3")
        .fromTo(section.querySelector(".chapter-seal"), { rotation: -45, scale: .55, opacity: 0 }, { rotation: 0, scale: 1, opacity: 1, duration: .85, ease: "back.out(1.6)" }, "-=.75");
    });
    gsap.utils.toArray(".info-card").forEach((card) => gsap.fromTo(card, { y: 25, rotateX: -8, opacity: 0, transformPerspective: 800 }, { y: 0, rotateX: 0, opacity: 1, duration: .8, ease: "back.out(1.25)", scrollTrigger: { trigger: card, start: "top 90%", once: true } }));
    gsap.utils.toArray(".gallery-item").forEach((item, index) => {
      const image = item.querySelector("img");
      const photo = gsap.timeline({ scrollTrigger: { trigger: item, start: "top 92%", once: true } });
      photo.fromTo(item, { y: 24, opacity: 0, rotateZ: index % 2 ? 1 : -1 }, { y: 0, opacity: 1, rotateZ: 0, duration: .7, delay: (index % 3) * .06, ease: "power3.out" })
        .fromTo(image, { scale: 1.13, clipPath: "inset(12% 8% 12% 8%)" }, { scale: 1, clipPath: "inset(0% 0% 0% 0%)", duration: .85, ease: "power3.out" }, "<");
    });
    gsap.utils.toArray(".story-bridge").forEach((element, index) => {
      const story = gsap.timeline({ scrollTrigger: { trigger: element, start: "top 86%", once: true } });
      story.fromTo(element.querySelector(".story-bridge-index"), { x: index % 2 ? 20 : -20, opacity: 0 }, { x: 0, opacity: 1, duration: .55, ease: "power2.out" })
        .fromTo(element.querySelector(".story-bridge-ornament"), { rotation: -90, scale: .55 }, { rotation: 0, scale: 1, duration: .7, ease: "back.out(1.5)" }, "-=.35")
        .fromTo(element.querySelector(".story-bridge-copy"), { y: 30, opacity: 0, clipPath: "inset(0 0 35% 0)" }, { y: 0, opacity: 1, clipPath: "inset(0 0 0% 0)", duration: .9, ease: "power3.out" }, "-=.3");
    });
    gsap.utils.toArray(".event-section--wedding").forEach((element) => gsap.fromTo(element, { backgroundPosition: "50% 8%" }, { backgroundPosition: "50% 42%", ease: "none", scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: .6 } }));
  } else if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-revealed"); observer.unobserve(entry.target); }
    }), { threshold: .12, rootMargin: "0px 0px -30px 0px" });
    reveals.forEach((element) => observer.observe(element));
  } else reveals.forEach((element) => element.classList.add("is-revealed"));
}

function splitHeroNames() {
  const names = $$("#hero-title > span");
  names.forEach((name) => {
    const text = name.textContent.trim();
    name.setAttribute("aria-hidden", "true");
    name.replaceChildren(...Array.from(text).map((letter) => {
      const span = document.createElement("span");
      span.className = "hero-letter";
      span.textContent = letter;
      return span;
    }));
  });
  $("#hero-title").setAttribute("aria-label", `${weddingConfig.couple.bride} weds ${weddingConfig.couple.groom}`);
}

function setupInteractionEffects() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.addEventListener("click", (event) => {
    const target = event.target.closest("a, button");
    if (!target || target.matches(":disabled")) return;
    const bounds = target.getBoundingClientRect();
    const pointX = event.detail ? event.clientX : bounds.left + bounds.width / 2;
    const pointY = event.detail ? event.clientY : bounds.top + bounds.height / 2;
    for (let index = 0; index < 7; index += 1) {
      const spark = document.createElement("i");
      const angle = (Math.PI * 2 * index) / 7 + Math.random() * .28;
      const distance = 20 + Math.random() * 28;
      spark.className = "click-spark";
      spark.style.left = `${pointX}px`;
      spark.style.top = `${pointY}px`;
      document.body.append(spark);
      const animation = spark.animate([
        { opacity: 0, transform: "translate(-50%, -50%) scale(.25) rotate(0deg)" },
        { opacity: 1, offset: .18 },
        { opacity: 0, transform: `translate(calc(-50% + ${Math.cos(angle) * distance}px), calc(-50% + ${Math.sin(angle) * distance}px)) scale(0) rotate(145deg)` }
      ], { duration: 620 + Math.random() * 180, easing: "cubic-bezier(.16,.7,.25,1)" });
      animation.onfinish = () => spark.remove();
    }
  }, { passive: true });

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let raf = 0;
    document.addEventListener("pointermove", (event) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
        document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
        raf = 0;
      });
    }, { passive: true });
  }
}

function setupLightbox() {
  const modal = $(".lightbox");
  const image = $(".lightbox img");
  const caption = $(".lightbox figcaption");
  const counter = $(".lightbox-count");
  let currentItems = [];
  let index = 0;
  let previousFocus = null;
  let touchStartX = 0;
  const render = () => {
    const item = currentItems[index];
    const figure = image.closest("figure");
    figure.classList.remove("has-missing");
    image.style.display = "block";
    image.src = mediaUrl(item.dataset.src);
    image.alt = item.querySelector("img")?.alt || item.dataset.caption;
    caption.textContent = item.dataset.caption;
    counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(currentItems.length).padStart(2, "0")}`;
  };
  image.addEventListener("error", () => {
    image.style.display = "none";
    image.closest("figure").classList.add("has-missing");
  });
  const open = (item) => {
    currentItems = $$(".gallery-item", item.closest(".photo-gallery"));
    index = currentItems.indexOf(item);
    previousFocus = item;
    render();
    modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open"); $(".modal-close", modal).focus();
  };
  const close = () => {
    modal.classList.remove("is-open"); modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open"); image.removeAttribute("src"); previousFocus?.focus();
  };
  const step = (direction) => { index = (index + direction + currentItems.length) % currentItems.length; render(); };
  $("#events-root").addEventListener("click", (event) => { const item = event.target.closest(".gallery-item"); if (item) open(item); });
  $(".modal-close").addEventListener("click", close);
  $(".lightbox-prev").addEventListener("click", () => step(-1));
  $(".lightbox-next").addEventListener("click", () => step(1));
  modal.addEventListener("click", (event) => { if (event.target === modal) close(); });
  modal.addEventListener("touchstart", (event) => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
  modal.addEventListener("touchend", (event) => { const delta = event.changedTouches[0].clientX - touchStartX; if (Math.abs(delta) > 48) step(delta < 0 ? 1 : -1); }, { passive: true });
  document.addEventListener("keydown", (event) => {
    if (!modal.classList.contains("is-open")) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  });
}

function setupVideo() {
  const inline = $(".ring-video");
  const playButton = $(".video-controls");
  const modal = $(".video-modal");
  if (!inline || !playButton) return;
  const modalVideo = $(".video-modal video");
  const syncButton = () => { playButton.textContent = inline.paused ? "▶" : "Ⅱ"; playButton.setAttribute("aria-label", inline.paused ? "Play ring ceremony video" : "Pause ring ceremony video"); };
  const playInline = () => {
    inline.muted = true;
    const promise = inline.play();
    if (promise?.catch) promise.catch(() => syncButton());
  };
  playButton.addEventListener("click", (event) => { event.stopPropagation(); if (inline.paused) playInline(); else inline.pause(); });
  inline.addEventListener("click", () => openModal());
  inline.addEventListener("play", syncButton); inline.addEventListener("pause", syncButton);
  const videoObserver = "IntersectionObserver" in window ? new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting && entry.intersectionRatio > .35 && !modal.classList.contains("is-open")) playInline();
    else inline.pause();
  }), { threshold: [.1, .35, .7] }) : null;
  videoObserver?.observe(inline);
  if (!videoObserver) playButton.hidden = false;
  document.addEventListener("visibilitychange", () => { if (document.hidden) inline.pause(); });
  function openModal() {
    modalVideo.src = inline.currentSrc || inline.src;
    modalVideo.load();
    modalVideo.muted = false;
    modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false"); document.body.classList.add("modal-open");
    inline.pause();
    const startPlayback = () => {
      if (inline.currentTime > 0) {
        try { modalVideo.currentTime = inline.currentTime; } catch { /* Wait for metadata if seek is not ready yet. */ }
      }
      const promise = modalVideo.play();
      if (promise?.catch) promise.catch(() => {});
    };
    if (modalVideo.readyState >= HTMLMediaElement.HAVE_METADATA) startPlayback();
    else modalVideo.addEventListener("loadedmetadata", startPlayback, { once: true });
    $(".video-modal-close").focus();
  }
  function closeModal() {
    modalVideo.pause(); modalVideo.removeAttribute("src"); modalVideo.load();
    modal.classList.remove("is-open"); modal.setAttribute("aria-hidden", "true"); document.body.classList.remove("modal-open");
    inline.play().catch(() => {}); playButton.focus();
  }
  $(".video-modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => { if (event.target === modal) closeModal(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && modal.classList.contains("is-open")) closeModal(); });
}

function setupMusic() {
  const audio = $("#wedding-audio");
  const button = $(".music-toggle");
  audio.preload = "metadata";
  audio.src = mediaUrl(weddingConfig.media.music);
  audio.addEventListener("canplay", () => { button.hidden = false; button.classList.add("is-available"); }, { once: true });
  audio.addEventListener("error", () => { button.hidden = true; }, { once: true });
  button.addEventListener("click", async () => {
    if (audio.paused) {
      try { await audio.play(); button.classList.add("is-playing"); button.setAttribute("aria-label", "Pause wedding music"); button.title = "Pause wedding music"; }
      catch { button.classList.remove("is-playing"); }
    } else { audio.pause(); button.classList.remove("is-playing"); button.setAttribute("aria-label", "Play wedding music"); button.title = "Play wedding music"; }
  });
}

function init() {
  const { bride, groom } = weddingConfig.couple;
  const heroNames = $$("#hero-title span");
  if (heroNames[0]) heroNames[0].textContent = bride;
  if (heroNames[1]) heroNames[1].textContent = groom;
  $(".closing h2").innerHTML = `${escapeHTML(bride)} <i>&amp;</i> ${escapeHTML(groom)}`;
  $(".closing small").textContent = `Made with love to celebrate ${bride} & ${groom}.`;
  $(".wordmark span").innerHTML = `${escapeHTML(bride.toUpperCase())} <i>&amp;</i> ${escapeHTML(groom.toUpperCase())}`;
  document.querySelector("meta[name='description']")?.setAttribute("content", `A cinematic Bengali wedding story celebrating ${bride} and ${groom}.`);
  document.title = `${bride} & ${groom} — A Wedding Story`;
  splitHeroNames();
  mountEvents();
  setupLoaderAndHero();
  setupNavigation();
  setupScrollFeatures();
  setupRevealAnimations();
  setupLightbox();
  setupVideo();
  setupMusic();
  setupInteractionEffects();
}

document.addEventListener("DOMContentLoaded", init, { once: true });
