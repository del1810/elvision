/**
 * ELVISION 2027 – Main Page Hydration, Electrow Sliders, Filters & Minimal Animations
 * Hydrates ONLY repeating cards/sliders/lists from JSON + binds common siteConfig info.
 */
(function () {
  async function initApp() {
    const loader = window.ELVISION_LOADER;
    const ui = window.ELVISION_UI;
    if (!loader || !ui) return;

    // 1. Load common siteConfig (single source for phone, email, address, venue, dates)
    const siteConfig = await loader.loadJson('siteConfig');
    ui.renderHeader(siteConfig);
    ui.renderFooter(siteConfig);
    ui.bindCommonSiteInfo(siteConfig);

    // 2. Initialize Electrow Hero Slider if present on Homepage
    initHeroSlider();

    // 3. Load ONLY the repeating-card JSON datasets needed by the active page
    const tasks = [];

    if (document.getElementById('home-exhibit-grid') || document.getElementById('exhibit-profile-grid')) {
      tasks.push(loader.loadJson('exhibitCategories').then((cats) => hydrateExhibits(cats, ui)));
    }

    if (
      document.getElementById('why-elvision-grid') ||
      document.getElementById('who-should-exhibit-grid') ||
      document.getElementById('why-exhibit-pillars-grid')
    ) {
      tasks.push(loader.loadJson('whyElvision').then((data) => hydrateWhyElvision(data, ui)));
    }

    if (
      document.getElementById('industry-indicators-grid') ||
      document.getElementById('south-india-cities-list') ||
      document.getElementById('regional-highlights-grid') ||
      document.getElementById('growth-drivers-grid')
    ) {
      tasks.push(loader.loadJson('insights').then((data) => hydrateInsights(data, ui)));
    }

    if (
      document.getElementById('visitor-profile-grid') ||
      document.getElementById('key-reasons-visit-grid') ||
      document.getElementById('home-visitor-preview')
    ) {
      tasks.push(loader.loadJson('visitors').then((data) => hydrateVisitors(data, ui)));
    }

    if (document.getElementById('concurrent-expos-grid') || document.getElementById('home-concurrent-grid')) {
      tasks.push(loader.loadJson('concurrentExhibitions').then((data) => hydrateConcurrent(data)));
    }

    if (document.getElementById('sponsor-tiers-grid') || document.getElementById('sponsor-checklist')) {
      tasks.push(loader.loadJson('sponsorship').then((data) => hydrateSponsorship(data, ui)));
    }

    if (document.getElementById('news-articles-grid') || document.getElementById('media-gallery-grid')) {
      tasks.push(loader.loadJson('media').then((data) => hydrateMedia(data, ui)));
    }

    if (document.getElementById('faq-accordion-list')) {
      tasks.push(loader.loadJson('faqs').then((data) => hydrateFaqs(data, ui)));
    }

    await Promise.all(tasks);

    // 4. Minimal AOS scroll animations
    if (window.AOS) {
      window.AOS.init({
        duration: 520,
        easing: 'ease-out-cubic',
        once: true,
        offset: 50
      });
    }
  }

  /* ------------------------------------------------------------------------
     ELECTROW HERO CAROUSEL
     ------------------------------------------------------------------------ */
  function initHeroSlider() {
    const heroEl = document.getElementById('hero-electrow-swiper');
    if (!heroEl || !window.Swiper) return;

    new window.Swiper('#hero-electrow-swiper', {
      loop: true,
      speed: 750,
      effect: 'fade',
      fadeEffect: { crossFade: true },
      autoplay: { delay: 5500, disableOnInteraction: false, pauseOnMouseEnter: true },
      navigation: { nextEl: '#hero-next', prevEl: '#hero-prev' }
    });
  }

  /* ------------------------------------------------------------------------
     EXHIBIT CATEGORIES (Swiper Carousel + Search/Filter Grid + Modal)
     ------------------------------------------------------------------------ */
  function hydrateExhibits(categories, ui) {
    if (!Array.isArray(categories)) return;

    const bindModalClicks = (container) => {
      container.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-category-slug]');
        if (!btn) return;
        const slug = btn.getAttribute('data-category-slug');
        const found = categories.find((c) => c.slug === slug);
        if (found) ui.openCategoryModal(found);
      });
    };

    const homeGrid = document.getElementById('home-exhibit-grid');
    if (homeGrid) {
      homeGrid.innerHTML = categories
        .map((cat) => `<div class="col-md-6 col-lg-4 col-xl-3" data-aos="fade-up">${ui.createExhibitCardHtml(cat)}</div>`)
        .join('');
      bindModalClicks(homeGrid);
    }

    const profileGrid = document.getElementById('exhibit-profile-grid');
    if (profileGrid) {
      const filterPillsEl = document.getElementById('exhibit-filter-pills');
      const searchInput = document.getElementById('exhibit-search-input');
      const countLabel = document.getElementById('exhibit-count-label');
      let activeGroup = 'All';
      let query = '';
      const groups = ['All', ...Array.from(new Set(categories.map((c) => c.group)))];

      const renderFiltered = () => {
        const q = query.trim().toLowerCase();
        const filtered = categories.filter((c) => {
          const matchGroup = activeGroup === 'All' || c.group === activeGroup;
          const matchText =
            !q ||
            c.title.toLowerCase().includes(q) ||
            c.description.toLowerCase().includes(q) ||
            (c.solutions || []).some((s) => s.toLowerCase().includes(q));
          return matchGroup && matchText;
        });

        if (countLabel) {
          countLabel.textContent = `Showing ${filtered.length} of ${categories.length} official electrical exhibit categories`;
        }

        if (!filtered.length) {
          profileGrid.innerHTML = `<div class="col-12"><div class="p-5 text-center bg-white border"><h5 class="mb-2">No matching exhibit categories</h5><p class="mb-0 text-muted">Try clearing your search or selecting "All".</p></div></div>`;
          return;
        }

        profileGrid.innerHTML = filtered
          .map((cat) => `<div class="col-md-6 col-lg-4">${ui.createExhibitCardHtml(cat)}</div>`)
          .join('');
      };

      if (filterPillsEl) {
        filterPillsEl.innerHTML = groups
          .map((g) => `<button type="button" class="filter-pill ${g === 'All' ? 'active' : ''}" data-group="${g}">${g}</button>`)
          .join('');
        filterPillsEl.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-group]');
          if (!btn) return;
          activeGroup = btn.getAttribute('data-group');
          filterPillsEl.querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('active', b === btn));
          renderFiltered();
        });
      }

      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          query = e.target.value;
          renderFiltered();
        });
      }

      bindModalClicks(profileGrid);
      renderFiltered();

      const slugParam = new URLSearchParams(window.location.search).get('category');
      if (slugParam) {
        const match = categories.find((c) => c.slug === slugParam);
        if (match) setTimeout(() => ui.openCategoryModal(match), 250);
      }
    }
  }

  /* ------------------------------------------------------------------------
     WHY ELVISION, WHO SHOULD EXHIBIT & WHY EXHIBIT PILLARS
     ------------------------------------------------------------------------ */
  function hydrateWhyElvision(data, ui) {
    if (!data) return;

    const whyEl = document.getElementById('why-elvision-grid');
    if (whyEl && data.whyElvision) {
      whyEl.innerHTML = data.whyElvision
        .map((item) => `<div class="col-md-6 col-lg-4" data-aos="fade-up">${ui.createFeatureCardHtml(item, false)}</div>`)
        .join('');
    }

    const whoExEl = document.getElementById('who-should-exhibit-grid');
    if (whoExEl && data.whoShouldExhibit) {
      whoExEl.innerHTML = data.whoShouldExhibit
        .map((item) => `
          <div class="col-sm-6 col-lg-4">
            <div class="exhibitor-chip-card">
              <div class="exhibitor-chip-icon">${ui.getIcon(item.icon)}</div>
              <span>${item.title}</span>
            </div>
          </div>
        `)
        .join('');
    }

    const pillarsEl = document.getElementById('why-exhibit-pillars-grid');
    if (pillarsEl && data.whyExhibitPillars) {
      pillarsEl.innerHTML = data.whyExhibitPillars
        .map((item) => `<div class="col-md-6 col-lg-3" data-aos="fade-up">${ui.createFeatureCardHtml(item, true)}</div>`)
        .join('');
    }
  }

  /* ------------------------------------------------------------------------
     INDUSTRY INSIGHTS (Animated Icon Counters, 9 Cities, Growth Drivers)
     ------------------------------------------------------------------------ */
  function hydrateInsights(data, ui) {
    if (!data) return;

    const indEl = document.getElementById('industry-indicators-grid');
    if (indEl && data.industryIndicators) {
      indEl.innerHTML = data.industryIndicators
        .map((ind) => `
          <div class="col-sm-6 col-lg-3" data-aos="fade-up">
            <article class="indicator-card">
              <div class="indicator-icon-ring">${ui.getIcon(ind.icon)}</div>
              <div class="indicator-value" data-count-target="${ind.value}" data-decimals="${ind.decimals}" data-suffix="${ind.suffix}">0${ind.suffix}</div>
              <div class="indicator-label">${ind.label}</div>
              <p class="indicator-desc">${ind.description}</p>
            </article>
          </div>
        `)
        .join('');
      animateCounters(indEl);
    }

    const citiesEl = document.getElementById('south-india-cities-list');
    if (citiesEl && data.southIndiaCities) {
      citiesEl.innerHTML = data.southIndiaCities.map((city) => `<span class="city-pill">${city}</span>`).join('');
    }

    const regEl = document.getElementById('regional-highlights-grid');
    if (regEl && data.regionalHighlights) {
      regEl.innerHTML = data.regionalHighlights
        .map((r) => `
          <div class="col-md-6">
            <article class="icon-feature-card">
              <div class="icon-feature-head">
                <div class="icon-medallion-lg">${ui.getIcon(r.icon)}</div>
              </div>
              <div style="font-family:var(--font-display); font-size:2rem; font-weight:700; color:var(--color-primary); line-height:1.1;">${r.value}</div>
              <h3 class="h6 mt-1 mb-2" style="color:var(--color-accent-hover);">${r.label}</h3>
              <p>${r.detail}</p>
            </article>
          </div>
        `)
        .join('');
    }

    const driversEl = document.getElementById('growth-drivers-grid');
    if (driversEl && data.keyGrowthDrivers) {
      driversEl.innerHTML = data.keyGrowthDrivers
        .map((gd) => `<div class="col-md-6 col-lg-4" data-aos="fade-up">${ui.createFeatureCardHtml(gd, true)}</div>`)
        .join('');
    }
  }

  function animateCounters(scopeEl) {
    const els = scopeEl.querySelectorAll('[data-count-target]');
    if (!els.length) return;
    const runCount = (el) => {
      const target = parseFloat(el.getAttribute('data-count-target'));
      const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 900;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCount(entry.target);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      els.forEach((el) => observer.observe(el));
    } else {
      els.forEach(runCount);
    }
  }

  /* ------------------------------------------------------------------------
     VISITOR PROFILES & KEY REASONS TO VISIT
     ------------------------------------------------------------------------ */
  function hydrateVisitors(data, ui) {
    if (!data) return;

    const vpEl = document.getElementById('visitor-profile-grid');
    if (vpEl && data.visitorProfiles) {
      vpEl.innerHTML = data.visitorProfiles
        .map((vp) => `<div class="col-md-6 col-lg-4" data-aos="fade-up">${ui.createFeatureCardHtml(vp, true)}</div>`)
        .join('');
    }

    const homePreview = document.getElementById('home-visitor-preview');
    if (homePreview && data.visitorProfiles) {
      homePreview.innerHTML = data.visitorProfiles
        .slice(0, 6)
        .map((vp) => `
          <div class="col-md-6">
            <div class="exhibitor-chip-card">
              <div class="exhibitor-chip-icon">${ui.getIcon(vp.icon)}</div>
              <span>${vp.title}</span>
            </div>
          </div>
        `)
        .join('');
    }

    const reasonsEl = document.getElementById('key-reasons-visit-grid');
    if (reasonsEl && data.keyReasonsToVisit) {
      reasonsEl.innerHTML = data.keyReasonsToVisit
        .map((r) => `<div class="col-md-6 col-lg-3" data-aos="fade-up">${ui.createFeatureCardHtml(r, true)}</div>`)
        .join('');
    }
  }

  /* ------------------------------------------------------------------------
     CONCURRENT EXHIBITIONS (Repeated Array)
     ------------------------------------------------------------------------ */
  function hydrateConcurrent(exhibitions) {
    if (!Array.isArray(exhibitions)) return;

    const renderCard = (expo) => `
      <article class="concurrent-card">
        <div class="concurrent-logo-box">
          <img src="${expo.logo}" alt="${expo.code} Logo" loading="lazy" />
        </div>
        <h3 class="h4 text-uppercase mb-1">${expo.code}</h3>
        <p class="small fw-semibold mb-2" style="color:var(--color-primary);">${expo.fullName}</p>
        <p class="small text-muted mb-2">${expo.focus}</p>
        <p class="small mb-0 mt-auto pt-2 border-top" style="color:var(--color-text-secondary);"><strong>Synergy:</strong> ${expo.synergy}</p>
      </article>
    `;

    const gridEl = document.getElementById('concurrent-expos-grid');
    if (gridEl) {
      gridEl.innerHTML = exhibitions
        .map((expo) => `<div class="col-md-6 col-lg-4" data-aos="fade-up">${renderCard(expo)}</div>`)
        .join('');
    }

    const homeConcurrentGrid = document.getElementById('home-concurrent-grid');
    if (homeConcurrentGrid) {
      homeConcurrentGrid.innerHTML = exhibitions
        .map((expo) => `<div class="col-md-6 col-lg-4" data-aos="fade-up">${renderCard(expo)}</div>`)
        .join('');
    }
  }

  /* ------------------------------------------------------------------------
     SPONSORSHIP TIERS & CHECKLIST
     ------------------------------------------------------------------------ */
  function hydrateSponsorship(data, ui) {
    if (!data) return;

    const tiersEl = document.getElementById('sponsor-tiers-grid');
    if (tiersEl && data.tiers) {
      tiersEl.innerHTML = data.tiers
        .map((t) => `
          <div class="col-md-6 col-lg-4" data-aos="fade-up">
            <article class="sponsor-card">
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="icon-medallion-lg">${ui.getIcon(t.icon)}</div>
                <span class="sponsor-badge mb-0">${t.badge}</span>
              </div>
              <h3 class="h4 text-uppercase mb-2">${t.name}</h3>
              <p class="small text-muted mb-2">${t.description}</p>
              <ul class="sponsor-list">
                ${(t.highlights || []).map((h) => `<li>${ui.ICONS.check}<span>${h}</span></li>`).join('')}
              </ul>
            </article>
          </div>
        `)
        .join('');
    }

    const checkEl = document.getElementById('sponsor-checklist');
    if (checkEl && data.officialOpportunitiesList) {
      checkEl.innerHTML = data.officialOpportunitiesList
        .map((item) => `
          <div class="col-md-6">
            <div class="exhibitor-chip-card">
              <div class="exhibitor-chip-icon">${ui.ICONS.check}</div>
              <span>${item}</span>
            </div>
          </div>
        `)
        .join('');
    }
  }

  /* ------------------------------------------------------------------------
     MEDIA ARTICLES & FILTERABLE GALLERY
     ------------------------------------------------------------------------ */
  function hydrateMedia(data, ui) {
    if (!data) return;

    const newsEl = document.getElementById('news-articles-grid');
    if (newsEl && data.articles) {
      newsEl.innerHTML = data.articles
        .map((a) => `
          <div class="col-md-6 col-lg-4" data-aos="fade-up">
            <article class="icon-feature-card">
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="icon-medallion-lg">${ui.getIcon(a.icon || 'zap')}</div>
                <span class="sponsor-badge mb-0">${a.tag}</span>
              </div>
              <span class="d-block small text-muted fw-semibold mb-1">${a.date}</span>
              <h3 class="h5 text-uppercase mb-2">${a.title}</h3>
              <p class="mb-0">${a.summary}</p>
            </article>
          </div>
        `)
        .join('');
    }

    const galleryEl = document.getElementById('media-gallery-grid');
    const filterEl = document.getElementById('gallery-filter-pills');
    if (galleryEl && data.gallery) {
      let activeCat = 'All';
      const cats = ['All', ...Array.from(new Set(data.gallery.map((g) => g.category)))];

      const renderGallery = () => {
        const list = activeCat === 'All' ? data.gallery : data.gallery.filter((g) => g.category === activeCat);
        galleryEl.innerHTML = list
          .map((item) => `
            <div class="col-md-6 col-lg-4">
              <article class="gallery-card">
                <img src="${item.image}" alt="${item.title}" loading="lazy" />
                <div class="gallery-card-body">
                  <span class="concurrent-sector-badge mb-2">${item.category}</span>
                  <h3 class="h5 text-uppercase mb-1">${item.title}</h3>
                  <p class="small text-muted mb-0">${item.caption}</p>
                </div>
              </article>
            </div>
          `)
          .join('');
      };

      if (filterEl) {
        filterEl.innerHTML = cats
          .map((c) => `<button type="button" class="filter-pill ${c === 'All' ? 'active' : ''}" data-gcat="${c}">${c}</button>`)
          .join('');
        filterEl.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-gcat]');
          if (!btn) return;
          activeCat = btn.getAttribute('data-gcat');
          filterEl.querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('active', b === btn));
          renderGallery();
        });
      }

      renderGallery();
    }
  }

  /* ------------------------------------------------------------------------
     FAQ ACCORDION
     ------------------------------------------------------------------------ */
  function hydrateFaqs(faqs, ui) {
    const el = document.getElementById('faq-accordion-list');
    if (!el || !Array.isArray(faqs)) return;

    el.innerHTML = faqs
      .map((f, idx) => `
        <div class="faq-item ${idx === 0 ? 'open' : ''}">
          <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
            <span>${f.question}</span>
            ${ui.ICONS.chevronDown}
          </button>
          <div class="faq-body">${f.answer}</div>
        </div>
      `)
      .join('');

    el.addEventListener('click', (e) => {
      const btn = e.target.closest('.faq-trigger');
      if (!btn) return;
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      el.querySelectorAll('.faq-item').forEach((it) => {
        it.classList.remove('open');
        it.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
