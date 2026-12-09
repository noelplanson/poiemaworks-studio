// 0. EMAIL SETUP: Paste your free key from https://web3forms.com/
const WEB3FORMS_ACCESS_KEY = "86ccfb6a-aced-497a-9c5b-af81b023f830";

// 1. PORTFOLIO DATA (Tab 1: Websites | Tab 2: Reels, Editing & Design)
const PORTFOLIO = {
  websites: [
    {
      id: "w1",
      title: "Filter & Roast Cafe",
      badge: "filterandroast.in",
      categoryLabel: "Website • Cafe",
      summary: "Digital menu, warm on-site photography, and one-tap Google Maps.",
      details: "Cozy neighbourhood cafe site built for mobile visitors with an easy-to-browse menu, ambience photos shot on-site, and a WhatsApp table booking button.",
      features: "On-site Food Photos • Mobile Menu • Maps & WhatsApp Link",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80",
      fallback: "linear-gradient(135deg, #451a03, #78350f)"
    },
    {
      id: "w2",
      title: "Aura Dental & Skin Clinic",
      badge: "auraclinic.in",
      categoryLabel: "Website • Clinic",
      summary: "Clean clinic website with doctor profile and WhatsApp booking.",
      details: "Gives patients instant confidence before visiting. Includes doctor credentials, treatment list, clinic walkthrough photos, and instant WhatsApp appointment requests.",
      features: "Clinic Walkthrough Video • Treatment Guide • Booking Form",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
      fallback: "linear-gradient(135deg, #0c4a6e, #0284c7)"
    },
    {
      id: "w3",
      title: "Velvet & Scissors Salon",
      badge: "velvetsalon.in",
      categoryLabel: "Website • Salon",
      summary: "Lookbook gallery, service list, and direct slot booking.",
      details: "Minimalist salon showcase highlighting styling reels, interior photos, and service categories so clients can pick services and book via WhatsApp.",
      features: "Studio Reels • Service List • Direct Slot Booking",
      image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
      fallback: "linear-gradient(135deg, #4c1d95, #7c3aed)"
    },
    {
      id: "w4",
      title: "Kala Home Studio",
      badge: "kalahomestudio.in",
      categoryLabel: "Website • Retail",
      summary: "Handcrafted furniture & decor catalogue with inquiry showcase.",
      details: "Editorial online catalogue for a local home decor showroom featuring close-up product photography and bulk inquiry forms.",
      features: "Product Shoot • Digital Catalogue • Inquiry Form",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80",
      fallback: "linear-gradient(135deg, #27272a, #52525b)"
    }
  ],
  media: [
    {
      id: "m1",
      title: "Cafe Pour-Over Reel",
      badge: "Reels Shoot",
      categoryLabel: "Videography & Reels",
      isVideo: true,
      summary: "Vertical 9:16 shoot & beat-synced edit for social reach.",
      details: "Shot on-site in 2 hours using natural light and close-ups of espresso extraction and plating. Edited with smooth speed ramps.",
      features: "On-site Shoot • 9:16 Vertical Reel • Color Grading",
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      fallback: "linear-gradient(135deg, #292524, #57534e)"
    },
    {
      id: "m2",
      title: "Gym Transformation Edit",
      badge: "Video Edit",
      categoryLabel: "Video Editing",
      isVideo: true,
      summary: "High-retention montage with dynamic captions and SFX.",
      details: "Fast-paced promotional edit combining client clips with motion graphics, kinetic typography, and punchy sound effects.",
      features: "Motion Captions • Speed Ramps • SFX & Color Grade",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80",
      fallback: "linear-gradient(135deg, #18181b, #3f3f46)"
    },
    {
      id: "m3",
      title: "Minimalist Cafe Menu & Posters",
      badge: "Design",
      categoryLabel: "Graphic Design",
      isVideo: false,
      summary: "Print-ready cafe menu, table standees, and event posters.",
      details: "Clean typography-led graphic design suite matching the brand's website—covering dine-in menus and launch flyers.",
      features: "Print Menu • Social Templates • Event Posters",
      image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80",
      fallback: "linear-gradient(135deg, #312e81, #4338ca)"
    },
    {
      id: "m4",
      title: "Clinic Tour & Doctor Intro",
      badge: "Reels Shoot",
      categoryLabel: "Videography & Reels",
      isVideo: true,
      summary: "Warm walkthrough reel building trust with new patients.",
      details: "Shot and edited a clean 45-second walkthrough video introducing the doctor, hygiene standards, and clinic interior.",
      features: "4K On-site Shoot • Clean Audio • Web & Reels Ready",
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
      fallback: "linear-gradient(135deg, #0f172a, #1e293b)"
    }
  ]
};

// 2. REVIEWS
const DEFAULT_REVIEWS = [
  {
    stars: 5,
    quote: "Poiemaworks.studio came to our bakery in Bangalore, shot amazing photos and reels, and had our website live in 4 days. Customers now find us easily on Google.",
    name: "Ananya Verma",
    business: "Crumb & Co. Bakery"
  },
  {
    stars: 5,
    quote: "Zero headache. We didn't know anything about domains or hosting, and Poiemaworks.studio handled our clinic video shoot and put the site online.",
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

// 3. FAQ
const FAQS = [
  {
    q: "Do we need photos and videos ready before starting?",
    a: "No! In Bangalore, we visit your shop, cafe, clinic, or studio to shoot clean photos and short videos so everything looks authentic."
  },
  {
    q: "Can we hire Poiemaworks.studio only for Reels, Editing, or Graphic Design?",
    a: "Yes. You can book a full Website + Shoot bundle, or just reels, video editing, menus, and graphic design."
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
// THEME, PROGRESS & MOBILE DRAWER
// =========================================
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;
const savedTheme = localStorage.getItem("poiemaworks-theme") || "light";
root.setAttribute("data-theme", savedTheme);
if (themeToggle) {
  themeToggle.textContent = savedTheme === "dark" ? "☀" : "☾";
  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("poiemaworks-theme", next);
    themeToggle.textContent = next === "dark" ? "☀" : "☾";
  });
}

const mobileDrawer = document.getElementById("mobileDrawer");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
if (mobileMenuBtn && mobileDrawer) {
  mobileMenuBtn.addEventListener("click", () => mobileDrawer.classList.toggle("open"));
  mobileDrawer.querySelectorAll("a").forEach(a => a.addEventListener("click", () => mobileDrawer.classList.remove("open")));
}

const scrollProgress = document.getElementById("scrollProgress");
if (scrollProgress) {
  window.addEventListener("scroll", () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    scrollProgress.style.width = `${scrolled}%`;
  }, { passive: true });
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// =========================================
// TABBED HORIZONTAL PORTFOLIO
// =========================================
const workTrack = document.getElementById("workTrack");
const previewModal = document.getElementById("previewModal");

function openPreviewModal(item) {
  if (!previewModal || !item) return;
  const modalImg = document.getElementById("modalImg");
  modalImg.src = item.image;
  modalImg.style.display = "block";
  modalImg.onerror = () => { modalImg.style.display = "none"; };

  document.getElementById("modalCategory").textContent = `${item.categoryLabel} • ${item.badge}`;
  document.getElementById("modalTitle").textContent = item.title;
  document.getElementById("modalDesc").textContent = item.details;
  document.getElementById("modalFeatures").textContent = item.features;

  document.getElementById("previewQuoteBtn").onclick = () => {
    closePreview();
    const msgEl = document.getElementById("message");
    if (msgEl) msgEl.value = `Hi, we're interested in something similar to "${item.title}". `;
  };
  previewModal.classList.add("active");
}
const closePreview = () => previewModal && previewModal.classList.remove("active");

if (previewModal) {
  document.getElementById("closePreviewModal")?.addEventListener("click", closePreview);
  document.getElementById("previewCloseBtn")?.addEventListener("click", closePreview);
  previewModal.addEventListener("click", (e) => { if (e.target === previewModal) closePreview(); });
}

if (workTrack) {
  let currentTab = "websites";
  let isDown = false, startX = 0, scrollLeft = 0, isDragging = false;

  const renderPortfolio = (tab = "websites") => {
    currentTab = tab;
    const items = PORTFOLIO[tab];
    workTrack.innerHTML = items.map(p => `
      <article class="portfolio-card" data-id="${p.id}">
        <div class="card-visual" style="background: ${p.fallback};">
          <img src="${p.image}" alt="${p.title}" loading="lazy" onerror="this.style.display='none'" />
          <span class="visual-badge mono">${p.badge}</span>
          ${p.isVideo ? `<span class="play-badge">▶ REEL / VIDEO</span>` : ""}
          <span class="details-pill">DETAILS →</span>
        </div>
        <div class="card-body">
          <div class="card-cat">${p.categoryLabel}</div>
          <h4>${p.title}</h4>
          <p>${p.summary}</p>
        </div>
      </article>
    `).join("");

    workTrack.querySelectorAll(".portfolio-card").forEach(card => {
      card.addEventListener("click", () => {
        if (isDragging) return;
        const item = PORTFOLIO[currentTab].find(x => x.id === card.dataset.id);
        openPreviewModal(item);
      });
    });
  };

  renderPortfolio("websites");

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderPortfolio(btn.dataset.tab);
      workTrack.scrollTo({ left: 0, behavior: "smooth" });
    });
  });

  document.getElementById("workLeftBtn")?.addEventListener("click", () => workTrack.scrollBy({ left: -360, behavior: "smooth" }));
  document.getElementById("workRightBtn")?.addEventListener("click", () => workTrack.scrollBy({ left: 360, behavior: "smooth" }));

  workTrack.addEventListener("mousedown", (e) => {
    isDown = true; isDragging = false;
    startX = e.pageX - workTrack.offsetLeft;
    scrollLeft = workTrack.scrollLeft;
  });
  workTrack.addEventListener("mouseleave", () => { isDown = false; });
  workTrack.addEventListener("mouseup", () => { isDown = false; setTimeout(() => { isDragging = false; }, 60); });
  workTrack.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - workTrack.offsetLeft;
    const walk = (x - startX) * 1.4;
    if (Math.abs(walk) > 6) isDragging = true;
    workTrack.scrollLeft = scrollLeft - walk;
  });
}

// =========================================
// REVIEWS + LEAVE A REVIEW
// =========================================
const reviewsGrid = document.getElementById("reviewsGrid");
const reviewModal = document.getElementById("reviewModal");
const closeReview = () => reviewModal && reviewModal.classList.remove("active");

function getInitials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map(w => w[0].toUpperCase()).join("") || "CL";
}

function renderReviews() {
  if (!reviewsGrid) return;
  const localReviews = JSON.parse(localStorage.getItem("poiemaworks-reviews") || "[]");
  const allReviews = [...localReviews, ...DEFAULT_REVIEWS];

  reviewsGrid.innerHTML = allReviews.map((r, i) => `
    <div class="review-card reveal" style="--delay: ${Math.min(i * 0.08, 0.2)}s;">
      <div>
        <div class="stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
        <p class="review-quote">“${r.quote}”</p>
      </div>
      <div class="review-author">
        <div class="author-avatar">${getInitials(r.name)}</div>
        <div>
          <div style="font-size: 0.9rem; font-weight: 700;">${r.name}</div>
          <div style="font-size: 0.8rem; color: var(--text-muted);">${r.business}</div>
        </div>
      </div>
    </div>
  `).join("");

  observeReveals();
}

if (reviewsGrid && reviewModal) {
  renderReviews();
  let selectedStars = 5;

  document.getElementById("openReviewModalBtn")?.addEventListener("click", () => reviewModal.classList.add("active"));
  document.getElementById("closeReviewModal")?.addEventListener("click", closeReview);
  reviewModal.addEventListener("click", (e) => { if (e.target === reviewModal) closeReview(); });

  document.querySelectorAll("#starPicker span").forEach(star => {
    star.addEventListener("click", () => {
      selectedStars = Number(star.dataset.val);
      document.querySelectorAll("#starPicker span").forEach(s => {
        s.classList.toggle("active", Number(s.dataset.val) <= selectedStars);
      });
    });
  });

  document.getElementById("reviewForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("revName").value.trim();
    const business = document.getElementById("revBiz").value.trim();
    const quote = document.getElementById("revText").value.trim();
    const statusEl = document.getElementById("reviewStatus");

    const existing = JSON.parse(localStorage.getItem("poiemaworks-reviews") || "[]");
    existing.unshift({ stars: selectedStars, name, business, quote });
    localStorage.setItem("poiemaworks-reviews", JSON.stringify(existing));
    renderReviews();

    if (WEB3FORMS_ACCESS_KEY !== "YOUR_WEB3FORMS_ACCESS_KEY") {
      try {
        await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: `New Poiemaworks.studio Review (${selectedStars}★) from ${name}`,
            name, business, rating: `${selectedStars} / 5`, message: quote
          })
        });
      } catch (_) {}
    }

    statusEl.style.display = "block";
    statusEl.textContent = "Thank you! Your review has been submitted.";
    e.target.reset();
    setTimeout(() => { statusEl.style.display = "none"; closeReview(); }, 1500);
  });
}

// =========================================
// FAQ ACCORDION
// =========================================
const faqList = document.getElementById("faqList");
if (faqList) {
  faqList.innerHTML = FAQS.map((item, idx) => `
    <div class="faq-item reveal ${idx === 0 ? "open" : ""}" style="--delay: ${idx * 0.05}s;">
      <button class="faq-q">
        <span>${item.q}</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-a">${item.a}</div>
    </div>
  `).join("");

  document.querySelectorAll(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => btn.parentElement.classList.toggle("open"));
  });
}

// =========================================
// COPY BUTTONS & CONTACT FORM (WEB3FORMS)
// =========================================
function setupCopy(btnId, textId) {
  const btn = document.getElementById(btnId);
  const textEl = document.getElementById(textId);
  if (!btn || !textEl) return;
  btn.addEventListener("click", () => {
    navigator.clipboard.writeText(textEl.textContent);
    btn.textContent = "Copied!";
    setTimeout(() => btn.textContent = "Copy", 2000);
  });
}
setupCopy("copyEmailBtn", "emailText");
setupCopy("copyPhoneBtn", "phoneText");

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

    if (WEB3FORMS_ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
      formStatus.style.display = "block";
      formStatus.textContent = `Demo mode: Paste your free Web3Forms Access Key in app.js to receive this email—or click "WhatsApp Us"!`;
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Poiemaworks.studio Inquiry: ${serviceType} — ${name}`,
          from_name: "Poiemaworks.studio",
          name, contact_info: contactInfo, service_type: serviceType, message
        })
      });
      const data = await res.json();
      formStatus.style.display = "block";
      if (data.success) {
        formStatus.textContent = `Thanks, ${name}! Your message has been sent to Poiemaworks.studio.`;
        contactForm.reset();
      } else {
        formStatus.textContent = "Could not send email. Please ping us on WhatsApp (+91 94821 45731).";
      }
    } catch (err) {
      formStatus.style.display = "block";
      formStatus.textContent = "Network error. Please reach out on WhatsApp (+91 94821 45731).";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message →";
    }
  });
}

// =========================================
// SCROLL REVEAL OBSERVER
// =========================================
function observeReveals() {
  const targets = document.querySelectorAll(".reveal:not(.visible)");
  if (!("IntersectionObserver" in window)) {
    targets.forEach(el => el.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

  targets.forEach(el => observer.observe(el));
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closePreview(); closeReview(); }
});

observeReveals();