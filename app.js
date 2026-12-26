// Email setup: Web3Forms access key for poiemaworks.studio@gmail.com
const WEB3FORMS_ACCESS_KEY = "86ccfb6a-aced-497a-9c5b-af81b023f830";
const WHATSAPP_NUMBER = "919482145731";
const THEME_STORAGE_KEY = "poiemaworks-theme";
const REVIEWS_STORAGE_KEY = "poiemaworks-reviews";
const INTRO_SESSION_KEY = "poiemaworks-intro-seen";

const REDUCED_MOTION = Boolean(
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
);
const HAS_FINE_POINTER = Boolean(
  window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches
);
const HAS_GSAP = typeof window.gsap !== "undefined";

if (HAS_GSAP) {
  const plugins = [];
  if (typeof window.ScrollTrigger !== "undefined") plugins.push(window.ScrollTrigger);
  if (typeof window.Flip !== "undefined") plugins.push(window.Flip);
  if (typeof window.SplitText !== "undefined") plugins.push(window.SplitText);
  if (typeof window.DrawSVGPlugin !== "undefined") plugins.push(window.DrawSVGPlugin);
  if (plugins.length) gsap.registerPlugin(...plugins);
}

// =========================================
// DATA
// =========================================
const HERO_SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85",
    alt: "On-site camera setup for photography and videography shoots in Bangalore",
    spec: "01 / 03  •  4:3 On-site photo & video",
    caption: "Shot at your shop, cafe, clinic, or studio in Bangalore with no stock imagery needed."
  },
  {
    src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",
    alt: "Laptop displaying clean code for a custom business website",
    spec: "02 / 03  •  16:10 Custom web build",
    caption: "Fast, mobile-first websites with WhatsApp, Google Maps, domain setup, and SSL included."
  },
  {
    src: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=85",
    alt: "Video editing timeline and color grading workspace for reels and design",
    spec: "03 / 03  •  9:16 Reels, edits & print",
    caption: "Vertical reels with crisp captions and color grade, paired with menus, posters, and social graphics."
  }
];

const PORTFOLIO = [
  {
    id: "w1",
    group: "websites",
    title: "Filter & Roast Cafe",
    badge: "filterandroast.in",
    categoryLabel: "Website / Cafe",
    serviceOption: "Custom Business Website",
    summary: "Digital menu, warm on-site photography, and one-tap Google Maps.",
    details: "Cozy neighbourhood cafe site built for mobile visitors with an easy-to-browse menu, ambience photos shot on-site, and a WhatsApp table booking button.",
    features: "On-site Food Photos  •  Mobile Menu  •  Maps & WhatsApp Link",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80",
    fallback: "linear-gradient(135deg, #451a03, #78350f)"
  },
  {
    id: "w2",
    group: "websites",
    title: "Aura Dental & Skin Clinic",
    badge: "auraclinic.in",
    categoryLabel: "Website / Clinic",
    serviceOption: "Custom Business Website",
    summary: "Clean clinic website with doctor profile and WhatsApp booking.",
    details: "Gives patients instant confidence before visiting. Includes doctor credentials, treatment list, clinic walkthrough photos, and instant WhatsApp appointment requests.",
    features: "Clinic Walkthrough Video  •  Treatment Guide  •  Booking Form",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
    fallback: "linear-gradient(135deg, #0c4a6e, #0284c7)"
  },
  {
    id: "w3",
    group: "websites",
    title: "Velvet & Scissors Salon",
    badge: "velvetsalon.in",
    categoryLabel: "Website / Salon",
    serviceOption: "Custom Business Website",
    summary: "Lookbook gallery, service list, and direct slot booking.",
    details: "Minimalist salon showcase highlighting styling reels, interior photos, and service categories so clients can pick services and book via WhatsApp.",
    features: "Studio Reels  •  Service List  •  Direct Slot Booking",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
    fallback: "linear-gradient(135deg, #3b0764, #6d28d9)"
  },
  {
    id: "w4",
    group: "websites",
    title: "Kala Home Studio",
    badge: "kalahomestudio.in",
    categoryLabel: "Website / Retail",
    serviceOption: "Custom Business Website",
    summary: "Handcrafted furniture and decor catalogue with inquiry showcase.",
    details: "Editorial online catalogue for a local home decor showroom featuring close-up product photography and bulk inquiry forms.",
    features: "Product Shoot  •  Digital Catalogue  •  Inquiry Form",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80",
    fallback: "linear-gradient(135deg, #27272a, #52525b)"
  },
  {
    id: "m1",
    group: "media",
    title: "Cafe Pour-Over Reel",
    badge: "Reels Shoot",
    categoryLabel: "Videography & Reels",
    serviceOption: "Videography & Reels",
    isVideo: true,
    summary: "Vertical 9:16 shoot and beat-synced edit for social reach.",
    details: "Shot on-site in 2 hours using natural light and close-ups of espresso extraction and plating. Edited with smooth speed ramps.",
    features: "On-site Shoot  •  9:16 Vertical Reel  •  Color Grading",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
    fallback: "linear-gradient(135deg, #292524, #57534e)"
  },
  {
    id: "m2",
    group: "media",
    title: "Gym Transformation Edit",
    badge: "Video Edit",
    categoryLabel: "Video Editing",
    serviceOption: "Video Editing",
    isVideo: true,
    summary: "High-retention montage with dynamic captions and SFX.",
    details: "Fast-paced promotional edit combining client clips with motion graphics, kinetic typography, and punchy sound effects.",
    features: "Motion Captions  •  Speed Ramps  •  SFX & Color Grade",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80",
    fallback: "linear-gradient(135deg, #18181b, #3f3f46)"
  },
  {
    id: "m3",
    group: "media",
    title: "Minimalist Cafe Menu & Posters",
    badge: "Design",
    categoryLabel: "Graphic Design",
    serviceOption: "Graphic Design",
    isVideo: false,
    summary: "Print-ready cafe menu, table standees, and event posters.",
    details: "Clean typography-led graphic design suite matching the brand's website, covering dine-in menus and launch flyers.",
    features: "Print Menu  •  Social Templates  •  Event Posters",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80",
    fallback: "linear-gradient(135deg, #1e1b4b, #3730a3)"
  },
  {
    id: "m4",
    group: "media",
    title: "Clinic Tour & Doctor Intro",
    badge: "Reels Shoot",
    categoryLabel: "Videography & Reels",
    serviceOption: "Videography & Reels",
    isVideo: true,
    summary: "Warm walkthrough reel building trust with new patients.",
    details: "Shot and edited a clean 45-second walkthrough video introducing the doctor, hygiene standards, and clinic interior.",
    features: "4K On-site Shoot  •  Clean Audio  •  Web & Reels Ready",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
    fallback: "linear-gradient(135deg, #0f172a, #1e293b)"
  }
];

const DEFAULT_REVIEWS = [
  {
    stars: 5,
    quote: "Poiemaworks Studio came to our bakery in Bangalore, shot amazing photos and reels, and had our website live in 4 days. Customers now find us easily on Google.",
    name: "Ananya Verma",
    business: "Crumb & Co. Bakery"
  },
  {
    stars: 5,
    quote: "Zero headache. We didn't know anything about domains or hosting, and Poiemaworks Studio handled our clinic video shoot and put the site online.",
    name: "Dr. Karthik Rao",
    business: "Rao Dental Studio"
  },
  {
    stars: 5,
    quote: "Simple, honest, and easy to work with. Having both sharp reels and a clean website link immediately elevated our studio.",
    name: "Siddharth Mehta",
    business: "Mehta Interiors"
  }
];

const FAQS = [
  {
    q: "Do we need photos and videos ready before starting?",
    a: "No. In Bangalore, we visit your shop, cafe, clinic, or studio to shoot clean photos and short videos so everything looks authentic."
  },
  {
    q: "Can we hire Poiemaworks Studio only for reels, editing, or graphic design?",
    a: "Yes. You can book a full website and shoot bundle, or just reels, video editing, menus, and graphic design."
  },
  {
    q: "How much does it cost in Rupees (₹)?",
    a: "Because every project differs, we share a clear, affordable quote in ₹ after a quick 10-minute chat on WhatsApp or call. No hidden fees."
  },
  {
    q: "How fast can we launch?",
    a: "After our shoot or kickoff chat, most websites and initial edits are ready to review within 3 to 5 days."
  }
];

// =========================================
// SAFE HELPERS
// =========================================
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function readTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "dark" || saved === "light" ? saved : "light";
  } catch {
    return "light";
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {}
}

function getInitials(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "CL";
  return parts.slice(0, 2).map((w) => w[0].toUpperCase()).join("");
}

function makeStarSvg(filled) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("width", "15");
  svg.setAttribute("height", "15");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "currentColor");
  svg.setAttribute("aria-hidden", "true");
  if (!filled) svg.classList.add("star-empty");
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", "M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.3l-5.8 3.07 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z");
  svg.appendChild(path);
  return svg;
}

function makePlaySvg() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("width", "12");
  svg.setAttribute("height", "12");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "currentColor");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", "M8 5.5v13l11-6.5-11-6.5z");
  svg.appendChild(path);
  return svg;
}

function setStatus(el, message, isError = false, linkInfo = null) {
  if (!el) return;
  el.textContent = message;
  if (linkInfo) {
    el.appendChild(document.createTextNode(" "));
    const link = document.createElement("a");
    link.href = linkInfo.href;
    link.textContent = linkInfo.label;
    if (linkInfo.external) {
      link.target = "_blank";
      link.rel = "noopener";
    }
    el.appendChild(link);
  }
  el.classList.toggle("is-error", isError);
  el.hidden = false;
  if (HAS_GSAP && !REDUCED_MOTION) {
    gsap.fromTo(el, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" });
  }
}

function positionSlidingPill(container, pill, activeBtn) {
  if (!container || !pill || !activeBtn) return;
  const cRect = container.getBoundingClientRect();
  const bRect = activeBtn.getBoundingClientRect();
  const padLeft = parseFloat(getComputedStyle(pill).left) || 0;
  const x = bRect.left - cRect.left - padLeft;
  const w = bRect.width;
  if (HAS_GSAP && !REDUCED_MOTION && pill.dataset.init === "1") {
    gsap.to(pill, { x, width: w, duration: 0.36, ease: "power3.out" });
  } else {
    pill.style.width = `${w}px`;
    pill.style.transform = `translateX(${x}px)`;
    pill.dataset.init = "1";
  }
}

// =========================================
// THEME, PROGRESS, CLOCK & MOBILE DRAWER
// =========================================
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const metaThemeColor = document.getElementById("metaThemeColor");
const siteHeader = document.getElementById("siteHeader");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  if (metaThemeColor) {
    metaThemeColor.setAttribute("content", theme === "dark" ? "#080E1E" : "#F6F5F1");
  }
  if (themeToggle) {
    themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }
}

applyTheme(readTheme());
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    saveTheme(next);
    if (HAS_GSAP && !REDUCED_MOTION) {
      gsap.fromTo(themeToggle, { rotate: -35, scale: 0.88 }, { rotate: 0, scale: 1, duration: 0.42, ease: "back.out(1.7)" });
    }
  });
}

// Live Bangalore IST Clock
const heroClock = document.getElementById("heroClock");
const contactClock = document.getElementById("contactClock");
if (heroClock || contactClock) {
  const formatter = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  const tickClock = () => {
    const timeStr = `${formatter.format(new Date()).toUpperCase()} IST`;
    if (heroClock) heroClock.textContent = timeStr;
    if (contactClock) contactClock.textContent = timeStr;
  };
  tickClock();
  setInterval(tickClock, 1000);
}

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileDrawer = document.getElementById("mobileDrawer");

function setDrawerOpen(open) {
  if (!mobileMenuBtn || !mobileDrawer) return;
  mobileMenuBtn.setAttribute("aria-expanded", String(open));
  if (open) {
    mobileDrawer.hidden = false;
    if (HAS_GSAP && !REDUCED_MOTION) {
      gsap.fromTo(mobileDrawer.querySelectorAll("a"), { opacity: 0, y: -8 }, { opacity: 1, y: 0, stagger: 0.04, duration: 0.28, ease: "power2.out" });
    }
  } else {
    mobileDrawer.hidden = true;
  }
}

if (mobileMenuBtn && mobileDrawer) {
  mobileMenuBtn.addEventListener("click", () => {
    setDrawerOpen(mobileMenuBtn.getAttribute("aria-expanded") !== "true");
  });
  mobileDrawer.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setDrawerOpen(false)));
  document.addEventListener("click", (e) => {
    if (!mobileDrawer.hidden && !mobileDrawer.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      setDrawerOpen(false);
    }
  });
}

const scrollProgress = document.getElementById("scrollProgress");
const updateScrollChrome = () => {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
  if (scrollProgress) scrollProgress.style.transform = `scaleX(${ratio})`;
  if (siteHeader) siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
};
window.addEventListener("scroll", updateScrollChrome, { passive: true });
updateScrollChrome();

const backToTopBtn = document.getElementById("backToTopBtn");
backToTopBtn?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? "auto" : "smooth" });
});

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// =========================================
// OPTICAL RETICLE HERO CANVAS
// =========================================
const heroCanvas = document.getElementById("heroCanvas");
if (heroCanvas && !REDUCED_MOTION) {
  const ctx = heroCanvas.getContext("2d");
  if (ctx) {
    let w = 0;
    let h = 0;
    let dpr = 1;
    let rafId = null;
    let isVisible = true;
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };
    let dots = [];

    const buildGrid = () => {
      const gap = w < 640 ? 44 : 52;
      dots = [];
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          dots.push({ bx: x, by: y, x, y, vx: 0, vy: 0 });
        }
      }
    };

    const resize = () => {
      const rect = heroCanvas.parentElement.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      heroCanvas.width = Math.max(1, Math.floor(w * dpr));
      heroCanvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGrid();
    };

    const heroSection = heroCanvas.parentElement;
    heroSection.addEventListener("pointermove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
      pointer.active = true;
    }, { passive: true });
    heroSection.addEventListener("pointerleave", () => {
      pointer.active = false;
      pointer.tx = -9999;
      pointer.ty = -9999;
    });

    const draw = () => {
      if (!isVisible) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, w, h);
      const isDark = root.getAttribute("data-theme") === "dark";
      const dotBase = isDark ? "rgba(241, 244, 249, 0.14)" : "rgba(11, 19, 43, 0.11)";
      const accentRgb = isDark ? "45, 212, 191" : "0, 106, 96";

      pointer.x += (pointer.tx - pointer.x) * 0.14;
      pointer.y += (pointer.ty - pointer.y) * 0.14;

      const radius = 150;
      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        const dx = d.bx - pointer.x;
        const dy = d.by - pointer.y;
        const dist = Math.hypot(dx, dy);

        let targetX = d.bx;
        let targetY = d.by;
        let prox = 0;

        if (pointer.active && dist < radius && dist > 0.001) {
          prox = 1 - dist / radius;
          const force = prox * prox * 22;
          targetX = d.bx + (dx / dist) * force;
          targetY = d.by + (dy / dist) * force;
        }

        d.x += (targetX - d.x) * 0.14;
        d.y += (targetY - d.y) * 0.14;

        const r = 1.2 + prox * 1.9;
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fillStyle = prox > 0.08 ? `rgba(${accentRgb}, ${(0.22 + prox * 0.62).toFixed(3)})` : dotBase;
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    };

    const startLoop = () => {
      if (!rafId && isVisible) rafId = requestAnimationFrame(draw);
    };

    resize();
    startLoop();
    window.addEventListener("resize", resize);

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible) startLoop();
      }, { threshold: 0.01 });
      io.observe(heroSection);
    }
  }
}

// =========================================
// MAGNETIC BUTTONS
// =========================================
if (HAS_FINE_POINTER && !REDUCED_MOTION && HAS_GSAP) {
  document.querySelectorAll("[data-magnetic]").forEach((btn) => {
    const mx = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3.out" });
    const my = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3.out" });

    btn.addEventListener("pointermove", (e) => {
      const rect = btn.getBoundingClientRect();
      const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
      const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
      mx(relX);
      my(relY);
    });
    btn.addEventListener("pointerleave", () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.45)" });
    });
  });
}

// =========================================
// HERO VIEWFINDER SHUTTER SWITCHER
// =========================================
const heroTabs = Array.from(document.querySelectorAll(".frame-tab"));
const heroSwitcher = document.querySelector(".frame-switcher");
const heroTabPill = document.getElementById("heroTabPill");
const heroImg = document.getElementById("heroFrameImg");
const heroImgNext = document.getElementById("heroFrameImgNext");
const heroViewport = document.getElementById("heroFrameViewport");
const heroSpec = document.getElementById("heroFrameSpec");
const heroCaption = document.getElementById("heroFrameCaption");
const heroCycleBar = document.getElementById("heroCycleBar");
const heroCycleToggle = document.getElementById("heroCycleToggle");

if (heroTabs.length && heroImg && heroImgNext && heroSpec && heroCaption) {
  let activeHeroIdx = 0;
  let isTransitioning = false;
  let isPaused = REDUCED_MOTION;
  let cycleTween = null;

  HERO_SLIDES.slice(1).forEach((s) => {
    const img = new Image();
    img.src = s.src;
  });

  const syncHeroPill = () => positionSlidingPill(heroSwitcher, heroTabPill, heroTabs[activeHeroIdx]);
  requestAnimationFrame(syncHeroPill);
  window.addEventListener("resize", syncHeroPill);

  const restartCycle = () => {
    if (cycleTween) cycleTween.kill();
    if (!heroCycleBar) return;
    if (isPaused || !HAS_GSAP || REDUCED_MOTION) {
      gsap.set?.(heroCycleBar, { scaleX: 0 });
      if (!HAS_GSAP) heroCycleBar.style.transform = "scaleX(0)";
      return;
    }
    cycleTween = gsap.fromTo(
      heroCycleBar,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 5.5,
        ease: "none",
        onComplete: () => showHeroSlide((activeHeroIdx + 1) % HERO_SLIDES.length)
      }
    );
  };

  const showHeroSlide = (idx) => {
    if (idx === activeHeroIdx || isTransitioning) return;
    isTransitioning = true;
    activeHeroIdx = idx;
    const slide = HERO_SLIDES[idx];

    heroTabs.forEach((tab, i) => {
      const selected = i === idx;
      tab.classList.toggle("active", selected);
      tab.setAttribute("aria-selected", String(selected));
    });
    syncHeroPill();

    heroSpec.textContent = slide.spec;
    heroCaption.textContent = slide.caption;

    if (HAS_GSAP && !REDUCED_MOTION) {
      heroImgNext.src = slide.src;
      gsap.set(heroImgNext, { opacity: 1, clipPath: "inset(0% 0% 0% 100%)", scale: 1.06 });
      gsap.timeline({
        onComplete: () => {
          heroImg.src = slide.src;
          heroImg.alt = slide.alt;
          gsap.set(heroImgNext, { opacity: 0, clipPath: "inset(0% 0% 0% 100%)" });
          isTransitioning = false;
          restartCycle();
        }
      })
        .to(heroImgNext, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 0.72, ease: "expo.inOut" }, 0)
        .fromTo(heroCaption, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.36, ease: "power2.out" }, 0.2);
    } else {
      heroImg.src = slide.src;
      heroImg.alt = slide.alt;
      isTransitioning = false;
    }
  };

  heroTabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => showHeroSlide(idx));
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        const next = (idx + 1) % heroTabs.length;
        heroTabs[next].focus();
        showHeroSlide(next);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        const prev = (idx - 1 + heroTabs.length) % heroTabs.length;
        heroTabs[prev].focus();
        showHeroSlide(prev);
      }
    });
  });

  heroViewport?.addEventListener("click", () => showHeroSlide((activeHeroIdx + 1) % HERO_SLIDES.length));
  heroViewport?.addEventListener("pointerenter", () => cycleTween?.pause());
  heroViewport?.addEventListener("pointerleave", () => { if (!isPaused) cycleTween?.resume(); });

  if (heroCycleToggle) {
    heroCycleToggle.setAttribute("aria-pressed", String(isPaused));
    heroCycleToggle.addEventListener("click", () => {
      isPaused = !isPaused;
      heroCycleToggle.setAttribute("aria-pressed", String(isPaused));
      heroCycleToggle.setAttribute("aria-label", isPaused ? "Resume showcase rotation" : "Pause showcase rotation");
      if (isPaused) cycleTween?.pause();
      else restartCycle();
    });
  }

  restartCycle();
}

// =========================================
// ACCESSIBLE MODAL MANAGER (FOCUS TRAP)
// =========================================
let activeModal = null;
let lastFocusedEl = null;

function getFocusable(container) {
  return Array.from(
    container.querySelectorAll(
      'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null);
}

function openModal(backdrop) {
  if (!backdrop) return;
  if (activeModal && activeModal !== backdrop) closeModal(activeModal);
  lastFocusedEl = document.activeElement;
  backdrop.hidden = false;
  document.body.classList.add("modal-open");
  activeModal = backdrop;

  const dialog = backdrop.querySelector(".modal");
  if (HAS_GSAP && !REDUCED_MOTION && dialog) {
    gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.22, ease: "power2.out" });
    gsap.fromTo(dialog, { opacity: 0, y: 20, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.36, ease: "expo.out" });
  }
  const focusables = getFocusable(backdrop);
  if (focusables.length) focusables[0].focus();
}

function closeModal(backdrop) {
  if (!backdrop || backdrop.hidden) return;
  const finish = () => {
    backdrop.hidden = true;
    if (activeModal === backdrop) activeModal = null;
    if (!activeModal) document.body.classList.remove("modal-open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  };
  const dialog = backdrop.querySelector(".modal");
  if (HAS_GSAP && !REDUCED_MOTION && dialog) {
    gsap.to(dialog, { opacity: 0, y: 12, scale: 0.97, duration: 0.2, ease: "power2.in" });
    gsap.to(backdrop, { opacity: 0, duration: 0.2, ease: "power2.in", onComplete: finish });
  } else {
    finish();
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (activeModal) { closeModal(activeModal); return; }
    if (mobileDrawer && !mobileDrawer.hidden) { setDrawerOpen(false); mobileMenuBtn?.focus(); }
  }
  if (e.key === "Tab" && activeModal) {
    const focusables = getFocusable(activeModal);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

// =========================================
// PORTFOLIO GRID (GSAP FLIP + 3D TILT + SHEEN)
// =========================================
const workGrid = document.getElementById("workGrid");
const previewModal = document.getElementById("previewModal");
const workTabSwitch = document.getElementById("workTabSwitch");
const workTabPill = document.getElementById("workTabPill");

const countAll = document.getElementById("countAll");
const countWebsites = document.getElementById("countWebsites");
const countMedia = document.getElementById("countMedia");
if (countAll) countAll.textContent = String(PORTFOLIO.length);
if (countWebsites) countWebsites.textContent = String(PORTFOLIO.filter((p) => p.group === "websites").length);
if (countMedia) countMedia.textContent = String(PORTFOLIO.filter((p) => p.group === "media").length);

let visibleItems = [...PORTFOLIO];
let currentItemIndex = 0;

function populatePreviewModal(index, animateSwap = false) {
  if (!visibleItems.length) return;
  currentItemIndex = (index + visibleItems.length) % visibleItems.length;
  const item = visibleItems[currentItemIndex];

  const modalMediaWrap = document.getElementById("modalMediaWrap");
  const modalImg = document.getElementById("modalImg");
  const modalFallback = document.getElementById("modalMediaFallback");
  const modalBody = document.getElementById("modalContentBody");

  const applyContent = () => {
    modalMediaWrap.style.background = item.fallback;
    modalFallback.hidden = true;
    modalImg.hidden = false;
    modalImg.alt = item.title;
    modalImg.onerror = () => { modalImg.hidden = true; modalFallback.hidden = false; };
    modalImg.src = item.image;

    document.getElementById("modalCategory").textContent = item.categoryLabel;
    document.getElementById("modalBadge").textContent = item.badge;
    document.getElementById("modalTitle").textContent = item.title;
    document.getElementById("modalDesc").textContent = item.details;
    document.getElementById("modalFeatures").textContent = item.features;
    document.getElementById("modalCounter").textContent = `${currentItemIndex + 1} / ${visibleItems.length}`;
  };

  if (animateSwap && HAS_GSAP && !REDUCED_MOTION) {
    gsap.to([modalImg, modalBody], {
      opacity: 0,
      y: 6,
      duration: 0.16,
      ease: "power2.in",
      onComplete: () => {
        applyContent();
        gsap.fromTo([modalImg, modalBody], { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" });
      }
    });
  } else {
    applyContent();
  }

  document.getElementById("previewQuoteBtn").onclick = () => {
    closeModal(previewModal);
    const serviceEl = document.getElementById("serviceType");
    if (serviceEl && item.serviceOption) serviceEl.value = item.serviceOption;
    const msgEl = document.getElementById("message");
    if (msgEl) {
      msgEl.value = `Hi, we are interested in something similar to "${item.title}". `;
      setTimeout(() => msgEl.focus(), 260);
    }
  };
}

function attachTilt(card) {
  if (!HAS_FINE_POINTER || REDUCED_MOTION || !HAS_GSAP) return;
  const rx = gsap.quickTo(card, "rotationX", { duration: 0.35, ease: "power3.out" });
  const ry = gsap.quickTo(card, "rotationY", { duration: 0.35, ease: "power3.out" });

  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    ry((px - 0.5) * 6);
    rx((0.5 - py) * 5);
  });
  card.addEventListener("pointerleave", () => {
    gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.6, ease: "expo.out" });
  });
}

function buildPortfolioCard(item) {
  const card = document.createElement("button");
  card.type = "button";
  card.dataset.id = item.id;
  card.dataset.group = item.group;
  card.className = `work-card work-card--${item.group === "websites" ? "website" : "media"}`;
  card.setAttribute("aria-label", `View details for ${item.title}`);

  if (item.group === "websites") {
    const bar = document.createElement("div");
    bar.className = "browser-bar";
    bar.setAttribute("aria-hidden", "true");
    const dots = document.createElement("span");
    dots.className = "browser-dots";
    for (let i = 0; i < 3; i += 1) dots.appendChild(document.createElement("span"));
    const domain = document.createElement("span");
    domain.className = "browser-domain mono";
    domain.textContent = item.badge;
    bar.append(dots, domain);
    card.appendChild(bar);
  }

  const media = document.createElement("div");
  media.className = "work-media";
  media.style.background = item.fallback;

  const img = document.createElement("img");
  img.src = item.image;
  img.alt = item.title;
  img.loading = "lazy";
  img.decoding = "async";
  img.addEventListener("error", () => { img.style.display = "none"; });
  media.appendChild(img);

  if (item.isVideo) {
    const tag = document.createElement("span");
    tag.className = "media-tag mono";
    tag.append(makePlaySvg(), document.createTextNode("Reel / video"));
    media.appendChild(tag);
  } else if (item.group === "media") {
    const tag = document.createElement("span");
    tag.className = "media-tag mono";
    tag.textContent = item.badge;
    media.appendChild(tag);
  }

  const body = document.createElement("div");
  body.className = "work-body";

  const meta = document.createElement("span");
  meta.className = "work-meta";
  meta.textContent = item.categoryLabel;

  const title = document.createElement("h4");
  title.textContent = item.title;

  const summary = document.createElement("p");
  summary.textContent = item.summary;

  body.append(meta, title, summary);
  card.append(media, body);

  card.addEventListener("click", () => {
    const idx = visibleItems.findIndex((x) => x.id === item.id);
    populatePreviewModal(idx >= 0 ? idx : 0, false);
    openModal(previewModal);
  });

  attachTilt(card);
  return card;
}

if (workGrid) {
  const allCards = PORTFOLIO.map((item) => {
    const el = buildPortfolioCard(item);
    workGrid.appendChild(el);
    return el;
  });

  const filterTabs = Array.from(document.querySelectorAll(".tab-btn"));
  const syncWorkPill = () => {
    const active = filterTabs.find((t) => t.classList.contains("active")) || filterTabs[0];
    positionSlidingPill(workTabSwitch, workTabPill, active);
  };
  requestAnimationFrame(syncWorkPill);
  window.addEventListener("resize", syncWorkPill);

  const applyFilter = (filter) => {
    visibleItems = filter === "all" ? [...PORTFOLIO] : PORTFOLIO.filter((p) => p.group === filter);
    const useFlip = HAS_GSAP && typeof window.Flip !== "undefined" && !REDUCED_MOTION;
    const state = useFlip ? Flip.getState(allCards) : null;

    workGrid.classList.toggle("is-all", filter === "all");
    workGrid.classList.toggle("is-media", filter === "media");

    allCards.forEach((card) => {
      const show = filter === "all" || card.dataset.group === filter;
      card.classList.toggle("is-hidden", !show);
    });

    if (useFlip && state) {
      Flip.from(state, {
        duration: 0.56,
        ease: "power3.inOut",
        absolute: true,
        stagger: 0.03,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.42, ease: "power2.out" }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.92, duration: 0.28, ease: "power2.in" }),
        onComplete: () => { if (typeof window.ScrollTrigger !== "undefined") ScrollTrigger.refresh(); }
      });
    }
  };

  const activateTab = (btn) => {
    filterTabs.forEach((t) => {
      const selected = t === btn;
      t.classList.toggle("active", selected);
      t.setAttribute("aria-selected", String(selected));
    });
    syncWorkPill();
    applyFilter(btn.dataset.tab || "all");
  };

  filterTabs.forEach((btn, idx) => {
    btn.addEventListener("click", () => activateTab(btn));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        const next = filterTabs[(idx + 1) % filterTabs.length];
        next.focus();
        activateTab(next);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        const prev = filterTabs[(idx - 1 + filterTabs.length) % filterTabs.length];
        prev.focus();
        activateTab(prev);
      }
    });
  });
}

if (previewModal) {
  document.getElementById("closePreviewModal")?.addEventListener("click", () => closeModal(previewModal));
  document.getElementById("previewCloseBtn")?.addEventListener("click", () => closeModal(previewModal));
  document.getElementById("prevProjectBtn")?.addEventListener("click", () => populatePreviewModal(currentItemIndex - 1, true));
  document.getElementById("nextProjectBtn")?.addEventListener("click", () => populatePreviewModal(currentItemIndex + 1, true));
  previewModal.addEventListener("click", (e) => { if (e.target === previewModal) closeModal(previewModal); });
  document.addEventListener("keydown", (e) => {
    if (activeModal !== previewModal) return;
    if (e.key === "ArrowLeft") populatePreviewModal(currentItemIndex - 1, true);
    if (e.key === "ArrowRight") populatePreviewModal(currentItemIndex + 1, true);
  });
}

document.querySelectorAll("[data-prefill-service]").forEach((link) => {
  link.addEventListener("click", () => {
    const serviceEl = document.getElementById("serviceType");
    if (serviceEl) serviceEl.value = link.dataset.prefillService;
  });
});

// =========================================
// REVIEWS (XSS-SAFE DOM + KEYBOARD STARS)
// =========================================
const reviewsGrid = document.getElementById("reviewsGrid");
const reviewModal = document.getElementById("reviewModal");

function renderReviews() {
  if (!reviewsGrid) return;
  const saved = readStorage(REVIEWS_STORAGE_KEY, []);
  const localReviews = Array.isArray(saved) ? saved : [];
  reviewsGrid.textContent = "";

  const entries = [
    ...localReviews.map((r, localIdx) => ({ ...r, isLocal: true, localIdx })),
    ...DEFAULT_REVIEWS.map((r) => ({ ...r, isLocal: false }))
  ];

  entries.forEach((r) => {
    const stars = Math.min(Math.max(Number(r.stars) || 5, 1), 5);
    const card = document.createElement("article");
    card.className = "review-card";

    const topGroup = document.createElement("div");
    const top = document.createElement("div");
    top.className = "review-top";

    const starsEl = document.createElement("div");
    starsEl.className = "review-stars";
    starsEl.setAttribute("aria-label", `${stars} out of 5 stars`);
    for (let i = 1; i <= 5; i += 1) starsEl.appendChild(makeStarSvg(i <= stars));
    top.appendChild(starsEl);

    if (r.isLocal) {
      const tag = document.createElement("span");
      tag.className = "review-local-tag mono";
      tag.textContent = "Just added";
      top.appendChild(tag);
    }

    const quote = document.createElement("p");
    quote.className = "review-quote";
    quote.textContent = `“${r.quote}”`;
    topGroup.append(top, quote);

    const footer = document.createElement("div");
    footer.className = "review-footer";

    const author = document.createElement("div");
    author.className = "review-author";

    const avatar = document.createElement("div");
    avatar.className = "author-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = getInitials(r.name);

    const meta = document.createElement("div");
    const nameEl = document.createElement("div");
    nameEl.className = "author-name";
    nameEl.textContent = r.name;
    const bizEl = document.createElement("div");
    bizEl.className = "author-biz";
    bizEl.textContent = r.business;
    meta.append(nameEl, bizEl);

    author.append(avatar, meta);
    footer.appendChild(author);

    if (r.isLocal) {
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "review-delete-btn";
      removeBtn.textContent = "Remove";
      removeBtn.setAttribute("aria-label", `Remove your review from ${r.name}`);
      removeBtn.addEventListener("click", () => {
        const next = localReviews.filter((_, idx) => idx !== r.localIdx);
        writeStorage(REVIEWS_STORAGE_KEY, next);
        renderReviews();
      });
      footer.appendChild(removeBtn);
    }

    card.append(topGroup, footer);
    reviewsGrid.appendChild(card);
  });
}

if (reviewsGrid && reviewModal) {
  renderReviews();
  const starButtons = Array.from(document.querySelectorAll("#starPicker .star-btn"));
  const reviewForm = document.getElementById("reviewForm");
  const reviewStatus = document.getElementById("reviewStatus");
  let selectedStars = 5;

  const paintStars = (rating) => {
    starButtons.forEach((btn) => {
      const val = Number(btn.dataset.val);
      btn.classList.toggle("active", val <= rating);
      btn.setAttribute("aria-checked", String(val === selectedStars));
    });
  };
  paintStars(selectedStars);

  starButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => { selectedStars = Number(btn.dataset.val); paintStars(selectedStars); });
    btn.addEventListener("mouseenter", () => paintStars(Number(btn.dataset.val)));
    btn.addEventListener("mouseleave", () => paintStars(selectedStars));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        selectedStars = Math.min(5, idx + 2);
        starButtons[selectedStars - 1].focus();
        paintStars(selectedStars);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        selectedStars = Math.max(1, idx);
        starButtons[selectedStars - 1].focus();
        paintStars(selectedStars);
      }
    });
  });

  document.getElementById("openReviewModalBtn")?.addEventListener("click", () => {
    if (reviewStatus) reviewStatus.hidden = true;
    openModal(reviewModal);
  });
  document.getElementById("closeReviewModal")?.addEventListener("click", () => closeModal(reviewModal));
  reviewModal.addEventListener("click", (e) => { if (e.target === reviewModal) closeModal(reviewModal); });

  reviewForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("revName").value.trim();
    const business = document.getElementById("revBiz").value.trim();
    const quote = document.getElementById("revText").value.trim();
    const submitBtn = document.getElementById("reviewSubmitBtn");

    if (!name || !business || !quote) {
      setStatus(reviewStatus, "Please fill in your name, business, and review before submitting.", true);
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";

    const existing = readStorage(REVIEWS_STORAGE_KEY, []);
    const nextList = Array.isArray(existing) ? existing : [];
    nextList.unshift({ stars: selectedStars, name, business, quote });
    writeStorage(REVIEWS_STORAGE_KEY, nextList);
    renderReviews();

    if (WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY !== "YOUR_WEB3FORMS_ACCESS_KEY") {
      try {
        await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: `New Poiemaworks Studio Review (${selectedStars}★) from ${name}`,
            name, business, rating: `${selectedStars} / 5`, message: quote
          })
        });
      } catch {}
    }

    submitBtn.disabled = false;
    submitBtn.textContent = "Submit review";
    setStatus(reviewStatus, "Thank you. Your review has been added.");
    setTimeout(() => {
      reviewForm.reset();
      selectedStars = 5;
      paintStars(selectedStars);
      if (reviewStatus) reviewStatus.hidden = true;
      closeModal(reviewModal);
    }, 1200);
  });
}

// =========================================
// FAQ ACCORDION
// =========================================
const faqList = document.getElementById("faqList");
if (faqList) {
  const ns = "http://www.w3.org/2000/svg";
  FAQS.forEach((item, idx) => {
    const isOpen = idx === 0;
    const panelId = `faq-panel-${idx}`;
    const btnId = `faq-btn-${idx}`;

    const wrapper = document.createElement("div");
    wrapper.className = `faq-item${isOpen ? " open" : ""}`;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "faq-q";
    btn.id = btnId;
    btn.setAttribute("aria-expanded", String(isOpen));
    btn.setAttribute("aria-controls", panelId);

    const qSpan = document.createElement("span");
    qSpan.textContent = item.q;

    const svg = document.createElementNS(ns, "svg");
    svg.classList.add("faq-plus");
    svg.setAttribute("width", "18");
    svg.setAttribute("height", "18");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.8");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M12 5v14M5 12h14");
    svg.appendChild(path);

    btn.append(qSpan, svg);

    const ansWrap = document.createElement("div");
    ansWrap.className = "faq-a-wrap";
    ansWrap.id = panelId;
    ansWrap.setAttribute("role", "region");
    ansWrap.setAttribute("aria-labelledby", btnId);

    const ansInner = document.createElement("div");
    ansInner.className = "faq-a-inner";
    const ans = document.createElement("p");
    ans.className = "faq-a";
    ans.textContent = item.a;
    ansInner.appendChild(ans);
    ansWrap.appendChild(ansInner);

    wrapper.append(btn, ansWrap);
    faqList.appendChild(wrapper);

    btn.addEventListener("click", () => {
      const nextOpen = !wrapper.classList.contains("open");
      wrapper.classList.toggle("open", nextOpen);
      btn.setAttribute("aria-expanded", String(nextOpen));
    });
  });
}

// =========================================
// CLIPBOARD COPY & CONTACT FORM
// =========================================
const copyLive = document.getElementById("copyLive");

async function copyTextSafe(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try { await navigator.clipboard.writeText(text); return true; } catch {}
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch { ok = false; }
  textarea.remove();
  return ok;
}

function setupCopy(btnId, textId, label) {
  const btn = document.getElementById(btnId);
  const textEl = document.getElementById(textId);
  if (!btn || !textEl) return;
  let timer = null;
  btn.addEventListener("click", async () => {
    const ok = await copyTextSafe(textEl.textContent.trim());
    clearTimeout(timer);
    if (ok) {
      btn.textContent = "Copied";
      btn.classList.add("is-copied");
      if (copyLive) copyLive.textContent = `${label} copied to clipboard.`;
    } else {
      btn.textContent = "Select text";
      if (copyLive) copyLive.textContent = `Could not copy ${label} automatically.`;
    }
    timer = setTimeout(() => {
      btn.textContent = "Copy";
      btn.classList.remove("is-copied");
    }, 2000);
  });
}

setupCopy("copyEmailBtn", "emailText", "Email address");
setupCopy("copyPhoneBtn", "phoneText", "Phone number");

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  const formStatus = document.getElementById("formStatus");
  const submitBtn = document.getElementById("contactSubmitBtn");

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const contactInfo = document.getElementById("contactInfo").value.trim();
    const serviceType = document.getElementById("serviceType").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !contactInfo || !message) {
      setStatus(formStatus, "Please fill in your name, contact details, and a short note about your business.", true);
      if (!name) document.getElementById("name").focus();
      else if (!contactInfo) document.getElementById("contactInfo").focus();
      else document.getElementById("message").focus();
      return;
    }

    const waFallbackText = encodeURIComponent(
      `Hi Poiemaworks Studio, I am ${name} (${contactInfo}). Interested in: ${serviceType}. ${message}`
    );
    const waFallbackLink = {
      href: `https://wa.me/${WHATSAPP_NUMBER}?text=${waFallbackText}`,
      label: "Send via WhatsApp instead",
      external: true
    };

    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
      setStatus(formStatus, "Email form is not configured yet.", true, waFallbackLink);
      return;
    }

    submitBtn.disabled = true;
    submitBtn.setAttribute("aria-busy", "true");
    submitBtn.textContent = "Sending...";
    formStatus.hidden = true;

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Poiemaworks Studio Inquiry: ${serviceType} (${name})`,
          from_name: "Poiemaworks Studio",
          name, contact_info: contactInfo, service_type: serviceType, message
        })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data.success) {
        setStatus(formStatus, `Thanks, ${name}. Your message has been sent to Poiemaworks Studio.`);
        contactForm.reset();
      } else {
        setStatus(formStatus, "Could not send email right now.", true, waFallbackLink);
      }
    } catch {
      setStatus(formStatus, "Network issue sending your message.", true, waFallbackLink);
    } finally {
      submitBtn.disabled = false;
      submitBtn.removeAttribute("aria-busy");
      submitBtn.textContent = "Send message";
    }
  });
}

// =========================================
// GSAP CHOREOGRAPHY (INTRO + SCROLLTRIGGERS)
// =========================================
if (HAS_GSAP && !REDUCED_MOTION) {
  const playHeroEntrance = () => {
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    const heroTitle = document.getElementById("heroTitle");

    if (heroTitle && typeof window.SplitText !== "undefined") {
      const split = new SplitText(heroTitle, { type: "lines", linesClass: "split-line-mask" });
      tl.from(split.lines, {
        yPercent: 105,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08
      }, 0);
    } else if (heroTitle) {
      tl.from(heroTitle, { y: 26, opacity: 0, duration: 0.8 }, 0);
    }

    tl.from(".hero-stagger", { y: 20, opacity: 0, duration: 0.72, stagger: 0.07 }, 0.16);

    const frameShell = document.getElementById("heroFrameShell");
    if (frameShell) {
      tl.from(frameShell, { y: 28, opacity: 0, scale: 0.96, duration: 0.95 }, 0.12);
      tl.from("#heroFrameViewport img#heroFrameImg", { scale: 1.12, duration: 1.25, ease: "expo.out" }, 0.12);
      tl.from(".crop-tl", { x: 14, y: 14, opacity: 0, duration: 0.65 }, 0.35);
      tl.from(".crop-tr", { x: -14, y: 14, opacity: 0, duration: 0.65 }, 0.35);
      tl.from(".crop-bl", { x: 14, y: -14, opacity: 0, duration: 0.65 }, 0.35);
      tl.from(".crop-br", { x: -14, y: -14, opacity: 0, duration: 0.65 }, 0.35);
    }
  };

  // Opening aperture curtain (once per session)
  const introCurtain = document.getElementById("introCurtain");
  const shouldPlayIntro = introCurtain && root.classList.contains("intro-pending");

  if (shouldPlayIntro) {
    try { sessionStorage.setItem(INTRO_SESSION_KEY, "1"); } catch {}
    const introTl = gsap.timeline({
      onComplete: () => {
        root.classList.remove("intro-pending");
        introCurtain.style.display = "none";
      }
    });

    if (typeof window.DrawSVGPlugin !== "undefined") {
      introTl.fromTo(
        ".intro-logo .draw-stroke, .intro-logo .draw-accent",
        { drawSVG: "0%" },
        { drawSVG: "100%", duration: 0.68, stagger: 0.12, ease: "power2.inOut" },
        0
      );
    }
    introTl
      .to(".intro-logo .draw-fill", { opacity: 1, duration: 0.25, ease: "power2.out" }, 0.45)
      .to(".intro-wordmark", { opacity: 1, y: 0, duration: 0.45, ease: "expo.out" }, 0.35)
      .to("#introProgressBar", { scaleX: 1, duration: 0.78, ease: "power2.inOut" }, 0.1)
      .to(introCurtain, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.72,
        ease: "expo.inOut",
        onStart: playHeroEntrance
      }, 0.92);
  } else {
    root.classList.remove("intro-pending");
    playHeroEntrance();
  }

  // ScrollTrigger animations
  if (typeof window.ScrollTrigger !== "undefined") {
    // 1. Scrubbed Hero depth parallax
    if (document.getElementById("heroFrameShell")) {
      gsap.to("#heroFrameShell", {
        y: -48,
        ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 0.6 }
      });
      gsap.to(".crop-tl", {
        x: -10, y: -10, ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 0.6 }
      });
      gsap.to(".crop-tr", {
        x: 10, y: -10, ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 0.6 }
      });
      gsap.to(".crop-bl", {
        x: -10, y: 10, ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 0.6 }
      });
      gsap.to(".crop-br", {
        x: 10, y: 10, ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 0.6 }
      });
    }

    // 2. Velocity-reactive editorial capability band
    const kineticTrack = document.getElementById("kineticTrack");
    const kineticBand = document.getElementById("kineticBand");
    if (kineticTrack && kineticBand) {
      let xPos = 0;
      let baseSpeed = 0.55;
      let boost = 0;
      let paused = false;

      kineticBand.addEventListener("pointerenter", () => { paused = true; });
      kineticBand.addEventListener("pointerleave", () => { paused = false; });

      ScrollTrigger.create({
        onUpdate: (self) => {
          const vel = self.getVelocity();
          boost = gsap.utils.clamp(-8, 8, vel * 0.0028);
        }
      });

      gsap.ticker.add(() => {
        const half = kineticTrack.scrollWidth / 2;
        if (!half) return;
        boost *= 0.92;
        if (!paused) xPos -= baseSpeed + boost;
        if (xPos <= -half) xPos += half;
        if (xPos > 0) xPos -= half;
        gsap.set(kineticTrack, { x: xPos });
      });
    }

    // 3. Facts strip & index rows stagger
    document.querySelectorAll(".facts-grid, .about-index").forEach((group) => {
      gsap.from(group.querySelectorAll(".anim-fact"), {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: { trigger: group, start: "top 88%", once: true }
      });
    });

    // 4. Draw hairline rules across viewport
    document.querySelectorAll(".draw-rule").forEach((rule) => {
      gsap.from(rule, {
        scaleX: 0,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: { trigger: rule, start: "top 90%", once: true }
      });
    });

    // 5. Section headings & cards clean reveal
    document.querySelectorAll(".reveal-head").forEach((el) => {
      gsap.from(el, {
        y: 24,
        opacity: 0,
        duration: 0.78,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true }
      });
    });

    document.querySelectorAll(".reveal-card").forEach((el) => {
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.82,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true }
      });
    });

    // 6. Animated process timeline rail
    const processRailFill = document.getElementById("processRailFill");
    const processWrap = document.getElementById("processWrap");
    if (processRailFill && processWrap) {
      gsap.to(processRailFill, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: processWrap, start: "top 85%", end: "bottom 55%", scrub: 0.5 }
      });
      gsap.from(processWrap.querySelectorAll(".process-step"), {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "expo.out",
        scrollTrigger: { trigger: processWrap, start: "top 84%", once: true }
      });
    }

    // 7. Portfolio cards entrance
    if (workGrid) {
      gsap.from(workGrid.querySelectorAll(".work-card"), {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.06,
        ease: "expo.out",
        scrollTrigger: { trigger: workGrid, start: "top 86%", once: true }
      });
    }

    // 8. Counter-scrolling scrubbed Filmstrip
    const stripTop = document.getElementById("filmstripTop");
    const stripBottom = document.getElementById("filmstripBottom");
    const stripSection = document.querySelector(".filmstrip-section");
    if (stripTop && stripBottom && stripSection) {
      gsap.fromTo(
        stripTop,
        { xPercent: 0 },
        {
          xPercent: -16,
          ease: "none",
          scrollTrigger: { trigger: stripSection, start: "top bottom", end: "bottom top", scrub: 0.8 }
        }
      );
      gsap.fromTo(
        stripBottom,
        { xPercent: -16 },
        {
          xPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: stripSection, start: "top bottom", end: "bottom top", scrub: 0.8 }
        }
      );
    }

    // 9. Reviews & FAQ stagger
    if (reviewsGrid) {
      gsap.from(reviewsGrid.querySelectorAll(".review-card"), {
        y: 24,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: "expo.out",
        scrollTrigger: { trigger: reviewsGrid, start: "top 86%", once: true }
      });
    }
    if (faqList) {
      gsap.from(faqList.querySelectorAll(".faq-item"), {
        y: 16,
        opacity: 0,
        duration: 0.62,
        stagger: 0.07,
        ease: "expo.out",
        scrollTrigger: { trigger: faqList, start: "top 86%", once: true }
      });
    }

    // 10. Giant footer display reveal
    const footerDisplay = document.querySelector(".footer-display");
    if (footerDisplay) {
      gsap.from(footerDisplay, {
        y: 52,
        opacity: 0,
        duration: 0.95,
        ease: "expo.out",
        scrollTrigger: { trigger: ".site-footer", start: "top 90%", once: true }
      });
    }

    // 11. Active navbar section underline tracker
    const navLinksWrap = document.getElementById("navLinks");
    const navIndicator = document.getElementById("navIndicator");
    const sectionNavLinks = Array.from(document.querySelectorAll(".nav-links a[data-nav]"));

    if (navLinksWrap && navIndicator && sectionNavLinks.length) {
      const moveNavIndicator = (link) => {
        if (!link) {
          navIndicator.style.opacity = "0";
          return;
        }
        const wrapRect = navLinksWrap.getBoundingClientRect();
        const linkRect = link.getBoundingClientRect();
        navIndicator.style.width = `${linkRect.width}px`;
        navIndicator.style.transform = `translateX(${linkRect.left - wrapRect.left}px)`;
        navIndicator.style.opacity = "1";
      };

      sectionNavLinks.forEach((link) => {
        const id = link.dataset.nav;
        const sec = document.getElementById(id);
        if (!sec) return;
        ScrollTrigger.create({
          trigger: sec,
          start: "top 45%",
          end: "bottom 45%",
          onEnter: () => {
            sectionNavLinks.forEach((a) => a.classList.remove("active"));
            link.classList.add("active");
            moveNavIndicator(link);
          },
          onEnterBack: () => {
            sectionNavLinks.forEach((a) => a.classList.remove("active"));
            link.classList.add("active");
            moveNavIndicator(link);
          }
        });
      });

      window.addEventListener("resize", () => {
        const active = sectionNavLinks.find((a) => a.classList.contains("active"));
        moveNavIndicator(active || null);
      });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
    window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
  }
}
