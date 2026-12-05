/* =========================================================
   SEPARATE ENHANCEMENT FEATURES
   Mobile Menu · Gallery Filter & Search · Student Reviews · FAQ · Back-to-Top · Copy Toast
   ========================================================= */
(function () {
  const projects = window.PROJECTS || [];
  const cfg = window.VIRTUAL_HUB_CONFIG || {
    whatsappNumber: "919032606211",
    demoEmail: "ameershaik0719@gmail.com"
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* 1. Mobile Navigation Drawer */
  const menuBtn = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (menuBtn && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    };
    menuBtn.addEventListener("click", () => {
      const open = mobileMenu.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
  }

  /* 2. Interactive Project Gallery Filter Pills & Live Search */
  const toolbar = document.getElementById("gallery-toolbar");
  const galleryGrid = document.getElementById("gallery-grid");
  if (toolbar && galleryGrid && projects.length) {
    const tags = ["All", ...Array.from(new Set(projects.map((p) => p.tag)))];
    let activeTag = "All";
    let query = "";

    toolbar.innerHTML = `
      <div class="filter-pills" role="tablist" aria-label="Filter projects by category">
        ${tags.map((tag) => `<button type="button" class="filter-pill${tag === "All" ? " active" : ""}" data-tag="${esc(tag)}">${esc(tag)}</button>`).join("")}
      </div>
      <div class="gallery-search-wrap">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input type="search" class="gallery-search" id="gallery-search" placeholder="Search projects…" aria-label="Search projects" />
      </div>
    `;

    const iconSvg = (name) => {
      const paths = (window.PROJECT_ICONS && window.PROJECT_ICONS[name]) || (window.PROJECT_ICONS && window.PROJECT_ICONS.image) || "";
      return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
    };

    function renderFilteredGallery() {
      const q = query.trim().toLowerCase();
      const matched = projects.filter((p) => {
        const tagMatch = activeTag === "All" || p.tag === activeTag;
        const textMatch = !q || p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.tag.toLowerCase().includes(q);
        return tagMatch && textMatch;
      });
      if (!matched.length) {
        galleryGrid.innerHTML = `<div class="gallery-empty">No projects matched "<strong>${esc(query)}</strong>". Try another keyword or select <strong>All</strong>.</div>`;
        return;
      }
      galleryGrid.innerHTML = matched.map((p) => `
        <a class="card project" href="project.html?id=${encodeURIComponent(p.slug)}" aria-label="View details for ${esc(p.title)}">
          <div class="project-media">
            ${p.src
              ? `<img src="${esc(p.src)}" alt="${esc(p.title)}" style="object-position:${esc(p.srcPos || "center")}" loading="lazy" />`
              : `<div class="placeholder">${iconSvg(p.icon)}<span>Project Photo</span></div>`}
          </div>
          <div class="project-body">
            <span class="chip">${esc(p.tag)}</span>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.desc)}</p>
            <span class="project-more">View Project Details →</span>
          </div>
        </a>`).join("");
    }

    toolbar.addEventListener("click", (e) => {
      const pill = e.target.closest(".filter-pill");
      if (!pill) return;
      activeTag = pill.dataset.tag;
      toolbar.querySelectorAll(".filter-pill").forEach((el) => el.classList.toggle("active", el === pill));
      renderFilteredGallery();
    });

    document.getElementById("gallery-search").addEventListener("input", (e) => {
      query = e.target.value;
      renderFilteredGallery();
    });
  }

  /* 3. Student Reviews / Testimonials */
  const REVIEWS = [
    {
      name: "Sai Kiran",
      initials: "SK",
      branch: "B.Tech ECE · Final Year",
      quote: "Virtual Hub helped our team build our ESP32 IoT project from scratch, explained every line of code, and prepped us for our final viva. We scored full marks!"
    },
    {
      name: "Ananya Reddy",
      initials: "AR",
      branch: "B.Tech CSE · AI & ML",
      quote: "The Face Recognition Attendance model worked live during our demo day without any lag. Having the report, PPT, and mentor support made everything stress-free."
    },
    {
      name: "Rahul Verma",
      initials: "RV",
      branch: "Diploma EEE · Robotics",
      quote: "Super fast support on WhatsApp whenever we got stuck with sensor wiring. Best place if you want real hands-on hardware instead of just theory."
    }
  ];

  const reviewsGrid = document.getElementById("reviews-grid");
  if (reviewsGrid) {
    reviewsGrid.innerHTML = REVIEWS.map((r) => `
      <article class="card review-card feature-reveal">
        <div class="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
        <p class="review-quote">“${esc(r.quote)}”</p>
        <div class="review-author">
          <div class="review-avatar" aria-hidden="true">${esc(r.initials)}</div>
          <div>
            <strong>${esc(r.name)}</strong>
            <span>${esc(r.branch)}</span>
          </div>
        </div>
      </article>
    `).join("");
  }

  /* 4. Interactive FAQ Accordion */
  const FAQS = [
    {
      q: "Do you provide project report, PPT, and viva preparation?",
      a: "Yes. Every mini and final year project includes complete documentation (report, circuit/architecture diagrams, PPT slides) plus 1-on-1 mentor walkthroughs so you can confidently answer viva questions."
    },
    {
      q: "How long does it take to complete a project?",
      a: "Most IoT, Arduino, and software mini projects are ready in 1–2 weeks. Larger AI/ML, drone, or full-stack final year projects typically take 2–4 weeks depending on customization."
    },
    {
      q: "Can I bring my own custom project idea or IEEE paper?",
      a: "Absolutely. Share your abstract, IEEE paper, or college requirements on WhatsApp or via email (" + cfg.demoEmail + "), and our team will design and build a working prototype around it."
    },
    {
      q: "Do I get hands-on training on the code and hardware?",
      a: "Yes — we don't just hand over files. Our engineers walk you through wiring, sensor calibration, code logic, and live testing step by step."
    },
    {
      q: "How do I request a live demo or quote?",
      a: "Click any WhatsApp button to chat directly with our Project Manager, or click Request a Demo to email " + cfg.demoEmail + " with your branch and deadline."
    }
  ];

  const faqList = document.getElementById("faq-list");
  if (faqList) {
    faqList.innerHTML = FAQS.map((item, idx) => `
      <div class="card faq-item feature-reveal${idx === 0 ? " open" : ""}">
        <button type="button" class="faq-q" aria-expanded="${idx === 0 ? "true" : "false"}">
          <span>${esc(item.q)}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-a">
          <div class="faq-a-inner"><p>${esc(item.a)}</p></div>
        </div>
      </div>
    `).join("");

    faqList.addEventListener("click", (e) => {
      const btn = e.target.closest(".faq-q");
      if (!btn) return;
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.contains("open");
      faqList.querySelectorAll(".faq-item").forEach((el) => {
        el.classList.remove("open");
        el.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  }

  /* 5. Toast & Copy-Phone / Back-to-Top */
  const toastEl = document.getElementById("vh-toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  const copyPhoneBtn = document.getElementById("copy-phone-btn");
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(cfg.whatsappNumber.replace(/^91/, ""));
        showToast("Phone number copied: 9032606211");
      } catch {
        showToast("Call or WhatsApp: 9032606211");
      }
    });
  }

  const toTopBtn = document.getElementById("to-top");
  if (toTopBtn) {
    const toggleTop = () => toTopBtn.classList.toggle("show", window.scrollY > 450);
    window.addEventListener("scroll", toggleTop, { passive: true });
    toggleTop();
    toTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* Scroll reveal for feature sections */
  const revEls = document.querySelectorAll(".feature-reveal");
  if (revEls.length && "IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revEls.forEach((el) => obs.observe(el));
  } else {
    revEls.forEach((el) => el.classList.add("visible"));
  }
})();
