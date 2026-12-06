/**
 * ELVISION 2027 – Single-Source Header, Footer, Common Site Info & Icon-Based Cards
 * Header & Footer live ONLY here and pull phone, email, address, dates & venue from siteConfig.json.
 */
(function () {
  const ICONS = {
    zap: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    shield: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
    sliders: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/></svg>',
    cable: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9a2 2 0 0 1-2-2V5h6v2a2 2 0 0 1-2 2Z"/><path d="M3 5V3"/><path d="M7 5V3"/><path d="M19 15V6.5a3.5 3.5 0 0 0-7 0v11a3.5 3.5 0 0 1-7 0V9"/><path d="M17 21v-2"/><path d="M21 21v-2"/><path d="M22 19h-6v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2Z"/></svg>',
    plug: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg>',
    cpu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>',
    settings: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>',
    lightbulb: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>',
    sun: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    battery: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="10" x="2" y="7" rx="2" ry="2"/><line x1="22" x2="22" y1="11" y2="13"/><path d="m11 10-2 2h4l-2 2"/></svg>',
    activity: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    ev: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"/><path d="M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"/><path d="M2 21h13"/><path d="M9 7l-2 4h3l-2 4"/></svg>',
    gauge: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>',
    factory: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M17 18h1"/><path d="M12 18h1"/><path d="M7 18h1"/></svg>',
    building: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/><path d="M8 10h.01"/></svg>',
    home: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    layers: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>',
    network: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>',
    users: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    handshake: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>',
    sparkles: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>',
    globe: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
    briefcase: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    trendingUp: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
    award: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    calendar: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>',
    mapPin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    phone: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mail: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    arrowRight: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    chevronDown: '<svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
    close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    linkedin: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>',
    facebook: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z"/></svg>',
    instagram: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>',
    youtube: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.52A3.01 3.01 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.13c1.88.52 9.38.52 9.38.52s7.5 0 9.38-.52a3.01 3.01 0 0 0 2.12-2.13A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>',
    twitter: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>'
  };

  function getIcon(name) {
    return ICONS[name] || ICONS.zap;
  }

  function getCurrentPageFile() {
    const path = window.location.pathname;
    const filename = path.substring(path.lastIndexOf('/') + 1);
    return filename === '' ? 'index.html' : filename;
  }

  /* ------------------------------------------------------------------------
     SINGLE-SOURCE NAVIGATION DEFINITION (No Repetition Across HTML Files)
     ------------------------------------------------------------------------ */
  const NAV_ITEMS = [
    { type: 'link', label: 'Home', path: 'index.html' },
    { type: 'link', label: 'About', path: 'about.html' },
    { type: 'link', label: 'Insights', path: 'insights.html' },
    {
      type: 'dropdown',
      label: 'Exhibitors',
      items: [
        { label: 'Exhibit Profile', path: 'exhibit-profile.html', icon: 'zap', subtext: '14 official electrical product sectors' },
        { label: 'Why Exhibit', path: 'why-exhibit.html', icon: 'award', subtext: 'Who should exhibit & 8 key benefits' }
      ]
    },
    {
      type: 'dropdown',
      label: 'Visitors',
      items: [
        { label: 'Visitor Profile', path: 'visitor-profile.html', icon: 'users', subtext: '13 industry buyer & engineer segments' },
        { label: 'Why Visit', path: 'why-visit.html', icon: 'sparkles', subtext: '8 key reasons to visit ELVISION 2027' }
      ]
    },
    {
      type: 'dropdown',
      label: 'Co-Expo, Sponsors & Media',
      alignRight: true,
      items: [
        { label: 'Concurrent Expos', path: 'concurrent-exhibitions.html', icon: 'layers', subtext: '5 co-located industry exhibitions' },
        { label: 'Sponsors & Partners', path: 'sponsors.html', icon: 'handshake', subtext: 'Sponsorship tiers & branding' },
        { label: 'Media & Updates', path: 'media.html', icon: 'trendingUp', subtext: 'Press updates & gallery' }
      ]
    },
    { type: 'link', label: 'Contact', path: 'contact.html' }
  ];

  /* ------------------------------------------------------------------------
     1. SINGLE-SOURCE HEADER (Topbar + Sticky Nav + Mobile Drawer)
     ------------------------------------------------------------------------ */
  function renderHeader(cfg) {
    const mount = document.getElementById('site-header');
    if (!mount || !cfg) return;

    const currentFile = getCurrentPageFile();

    const phonesHtml = (cfg.phones || [])
      .map((p, idx) => `${idx > 0 ? '<span class="topbar-sep">|</span>' : ''}<a href="${p.href}" class="topbar-item">${idx === 0 ? `<span class="topbar-icon-sq">${ICONS.phone}</span>` : ''}<span>${p.display}</span></a>`)
      .join('');

    const desktopNavHtml = NAV_ITEMS.map((item) => {
      if (item.type === 'link') {
        const active = currentFile === item.path ? 'active' : '';
        return `<div class="nav-item"><a href="${item.path}" class="nav-link-elv ${active}">${item.label}</a></div>`;
      }
      const isGroupActive = item.items.some((s) => s.path === currentFile);
      const subHtml = item.items
        .map((s) => {
          const sa = currentFile === s.path ? 'active' : '';
          return `
            <a href="${s.path}" class="nav-dropdown-item ${sa}">
              <span class="nav-dropdown-icon">${getIcon(s.icon)}</span>
              <div><strong>${s.label}</strong><span>${s.subtext}</span></div>
            </a>`;
        })
        .join('');
      return `
        <div class="nav-item">
          <button type="button" class="nav-link-elv ${isGroupActive ? 'active' : ''}" aria-haspopup="true" aria-expanded="false">
            <span>${item.label}</span>${ICONS.chevronDown}
          </button>
          <div class="nav-dropdown-menu ${item.alignRight ? 'align-right' : ''}" role="menu">${subHtml}</div>
        </div>`;
    }).join('');

    const mobileNavHtml = NAV_ITEMS.map((item) => {
      if (item.type === 'link') {
        const active = currentFile === item.path ? 'active' : '';
        return `<a href="${item.path}" class="mobile-nav-link ${active}"><span>${item.label}</span>${ICONS.arrowRight}</a>`;
      }
      const isGroupActive = item.items.some((s) => s.path === currentFile);
      const subLinks = item.items
        .map((s) => {
          const sa = currentFile === s.path ? 'active' : '';
          return `<a href="${s.path}" class="mobile-nav-sublink ${sa}"><span>${s.label}</span></a>`;
        })
        .join('');
      return `
        <div class="mobile-nav-group ${isGroupActive ? 'open' : ''}">
          <button type="button" class="mobile-nav-trigger ${isGroupActive ? 'active' : ''}" aria-expanded="${isGroupActive ? 'true' : 'false'}">
            <span>${item.label}</span>
            ${ICONS.chevronDown}
          </button>
          <div class="mobile-nav-sublist">${subLinks}</div>
        </div>`;
    }).join('');

    mount.innerHTML = `
      <a href="#main-content" class="skip-link">Skip to main content</a>
      <div class="site-header-sticky-wrap" id="main-sticky-header">
        <div class="header-topbar">
          <div class="container-fluid px-3 px-lg-4 px-xl-5">
            <div class="header-topbar-inner">
              <div class="topbar-group">
                ${phonesHtml}
                <span class="topbar-sep d-none d-sm-inline">|</span>
                <a href="${cfg.emailHref}" class="topbar-item">
                  <span class="topbar-icon-sq">${ICONS.mail}</span>
                  <span>${cfg.email}</span>
                </a>
              </div>
              <div class="topbar-group d-none d-md-flex">
                <span class="topbar-item"><span class="topbar-icon-sq">${ICONS.calendar}</span> <strong>${cfg.dateUpper}</strong></span>
                <span class="topbar-item"><span class="topbar-icon-sq">${ICONS.mapPin}</span> <strong>${cfg.venueShort}</strong></span>
              </div>
            </div>
          </div>
        </div>

        <header class="site-header">
          <div class="container-fluid px-3 px-lg-4 px-xl-5">
            <div class="header-inner">
              <a href="index.html" class="header-brand" aria-label="${cfg.siteName} Home">
                <img src="${cfg.logos.primary}" alt="${cfg.siteName} Official Logo" class="header-logo" />
              </a>

              <nav class="header-nav" aria-label="Primary Navigation">${desktopNavHtml}</nav>

              <div class="header-actions">
                <a href="contact.html" class="btn-elv btn-elv-accent btn-elv-sm">⚡ Book a Stall</a>
                <a href="why-visit.html" class="btn-elv btn-elv-outline-primary btn-elv-sm">Visit Expo</a>
              </div>

              <button type="button" class="mobile-menu-toggle" id="mobile-menu-open" aria-label="Open menu" aria-expanded="false">${ICONS.menu}</button>
            </div>
          </div>
        </header>
      </div>

      <div class="mobile-drawer-backdrop" id="mobile-drawer-backdrop"></div>
      <aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile Navigation" aria-hidden="true">
        <div class="mobile-drawer-header">
          <img src="${cfg.logos.primary}" alt="${cfg.siteName}" />
          <button type="button" class="mobile-drawer-close" id="mobile-menu-close" aria-label="Close menu">${ICONS.close}</button>
        </div>
        <div class="mobile-drawer-body">
          <div class="d-grid gap-2">
            <a href="contact.html" class="btn-elv btn-elv-accent btn-elv-sm">⚡ Book a Stall</a>
            <a href="why-visit.html" class="btn-elv btn-elv-primary btn-elv-sm">Plan Your Visit</a>
          </div>
          <nav class="mobile-nav-list">${mobileNavHtml}</nav>
        </div>
      </aside>
    `;

    bindHeaderEvents(mount);
  }

  function bindHeaderEvents(headerMount) {
    const sticky = document.getElementById('main-sticky-header');
    if (sticky) {
      window.addEventListener('scroll', () => {
        sticky.classList.toggle('scrolled', window.scrollY > 20);
      }, { passive: true });
    }

    const navItems = headerMount.querySelectorAll('.nav-item');
    const closeAll = (except) => {
      navItems.forEach((it) => {
        if (it !== except) {
          it.classList.remove('open');
          const b = it.querySelector('button.nav-link-elv');
          if (b) b.setAttribute('aria-expanded', 'false');
        }
      });
    };

    navItems.forEach((item) => {
      const dropdown = item.querySelector('.nav-dropdown-menu');
      const btn = item.querySelector('button.nav-link-elv');
      if (!dropdown || !btn) return;
      let timer = null;

      item.addEventListener('mouseenter', () => {
        clearTimeout(timer);
        closeAll(item);
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      });
      item.addEventListener('mouseleave', () => {
        timer = setTimeout(() => {
          item.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
        }, 160);
      });
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !item.classList.contains('open');
        closeAll(item);
        item.classList.toggle('open', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!headerMount.contains(e.target)) closeAll(null);
    });

    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('mobile-drawer-backdrop');
    const toggleDrawer = (open) => {
      if (!drawer || !backdrop) return;
      drawer.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    };
    if (openBtn) openBtn.addEventListener('click', () => toggleDrawer(true));
    if (closeBtn) closeBtn.addEventListener('click', () => toggleDrawer(false));
    if (backdrop) backdrop.addEventListener('click', () => toggleDrawer(false));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggleDrawer(false); });

    // Mobile dropdown accordions (matching desktop grouped dropdowns)
    headerMount.querySelectorAll('.mobile-nav-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const group = trigger.closest('.mobile-nav-group');
        const willOpen = !group.classList.contains('open');
        headerMount.querySelectorAll('.mobile-nav-group').forEach((g) => {
          g.classList.remove('open');
          const b = g.querySelector('.mobile-nav-trigger');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          group.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. SINGLE-SOURCE FOOTER (Big Clear High-Contrast FCI Organiser Logo)
     ------------------------------------------------------------------------ */
  function renderFooter(cfg) {
    const mount = document.getElementById('site-footer');
    if (!mount || !cfg) return;

    const phonesHtml = (cfg.phones || [])
      .map((p) => `<a href="${p.href}" class="topbar-item me-3 mb-1"><span class="topbar-icon-sq">${ICONS.phone}</span> <span>${p.display}</span></a>`)
      .join('');

    const socialsHtml = (cfg.socials || [])
      .map((s) => `<a href="${s.url}" target="_blank" rel="noopener noreferrer" class="footer-social-btn" aria-label="ELVISION on ${s.name}" title="${s.name}">${getIcon(s.icon)}</a>`)
      .join('');

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="row g-4">
            <div class="col-lg-4">
              <a href="index.html" class="footer-logo-card">
                <img src="${cfg.logos.primary}" alt="${cfg.siteName}" />
              </a>
              <p class="small mb-2" style="color:rgba(255,255,255,0.84);">${cfg.eventName}</p>
              <p class="small mb-3" style="color:var(--color-accent); font-weight:700;">${cfg.tagline}</p>

              <div class="footer-organizer-box">
                <span class="d-block small text-uppercase mb-2" style="letter-spacing:0.12em; color:var(--color-accent); font-weight:700; font-size:0.72rem;">Organised By</span>
                <div class="fci-logo-plate mb-3">
                  <img src="${cfg.logos.organizer}" alt="${cfg.organizer} Official Logo" />
                </div>
                <div class="fw-bold text-white" style="font-family:var(--font-display); font-size:1.05rem;">${cfg.organizer}</div>
                <div class="small mt-1" style="color:rgba(255,255,255,0.74);">${cfg.organizerAddress}</div>
              </div>
            </div>

            <div class="col-6 col-lg-2">
              <h4 class="footer-heading">Exhibition</h4>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About ELVISION</a></li>
                <li><a href="insights.html">Industry Insights</a></li>
                <li><a href="concurrent-exhibitions.html">Concurrent Exhibitions</a></li>
                <li><a href="media.html">Media &amp; Updates</a></li>
              </ul>
            </div>

            <div class="col-6 col-lg-2">
              <h4 class="footer-heading">Participate</h4>
              <ul class="footer-links">
                <li><a href="exhibit-profile.html">Exhibit Profile (14)</a></li>
                <li><a href="why-exhibit.html">Why Exhibit</a></li>
                <li><a href="visitor-profile.html">Visitor Profile</a></li>
                <li><a href="why-visit.html">Why Visit (01–08)</a></li>
                <li><a href="sponsors.html">Sponsors &amp; Partners</a></li>
              </ul>
            </div>

            <div class="col-lg-4">
              <h4 class="footer-heading">Venue &amp; Contact Desk</h4>
              <p class="small mb-3" style="color:rgba(255,255,255,0.86);">
                <strong style="color:var(--color-accent); font-size:0.95rem;">${cfg.dateUpper}</strong><br />
                ${cfg.venueFullAddress}
              </p>
              <div class="d-flex flex-wrap mb-2">${phonesHtml}</div>
              <div class="mb-3">
                <a href="${cfg.emailHref}" class="topbar-item">
                  <span class="topbar-icon-sq">${ICONS.mail}</span>
                  <span>${cfg.email}</span>
                </a>
              </div>
              <div class="d-flex flex-wrap gap-2 mt-3">
                <a href="contact.html" class="btn-elv btn-elv-accent btn-elv-sm">⚡ Contact Desk</a>
                <a href="${cfg.mapDirectionsUrl}" target="_blank" rel="noopener noreferrer" class="btn-elv btn-elv-outline-light btn-elv-sm">Venue Directions</a>
              </div>
              <div class="footer-social-list" aria-label="Social Media Links">${socialsHtml}</div>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© 2027 ${cfg.siteName} – ${cfg.organizer}. All rights reserved.</span>
          </div>
        </div>
      </footer>

      <div class="elv-modal-backdrop" id="elv-category-modal" role="dialog" aria-modal="true" aria-hidden="true">
        <div class="elv-modal">
          <div class="elv-modal-hero">
            <img id="modal-cat-img" src="" alt="" />
            <button type="button" class="elv-modal-close" id="modal-cat-close" aria-label="Close modal">${ICONS.close}</button>
          </div>
          <div class="elv-modal-body">
            <div class="section-eyebrow" id="modal-cat-group"></div>
            <h3 id="modal-cat-title" class="mb-2 text-uppercase"></h3>
            <p id="modal-cat-desc" class="mb-3"></p>
            <h6 class="text-uppercase small fw-bold" style="color:var(--color-primary); letter-spacing:0.08em;">Featured Products &amp; Solutions</h6>
            <div class="solution-tag-list" id="modal-cat-solutions"></div>
            <div class="d-flex flex-wrap gap-2">
              <a href="contact.html" class="btn-elv btn-elv-accent btn-elv-sm">Enquire for This Sector ${ICONS.arrowRight}</a>
              <a href="why-visit.html" class="btn-elv btn-elv-outline-primary btn-elv-sm">Plan Your Visit</a>
            </div>
          </div>
        </div>
      </div>

      <button type="button" class="back-to-top-btn" id="elv-back-to-top" aria-label="Scroll back to top" title="Back to top">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>
      </button>
    `;

    const topBtn = document.getElementById('elv-back-to-top');
    if (topBtn) {
      window.addEventListener('scroll', () => {
        topBtn.classList.toggle('visible', window.scrollY > 320);
      }, { passive: true });
      topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    const backdrop = document.getElementById('elv-category-modal');
    const closeBtn = document.getElementById('modal-cat-close');
    const closeModal = () => {
      if (!backdrop) return;
      backdrop.classList.remove('open');
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', (e) => { if (e.target === backdrop) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && backdrop && backdrop.classList.contains('open')) closeModal(); });
  }

  /* ------------------------------------------------------------------------
     3. COMMON SITE INFO BINDER (Single Source for Phone, Email, Address, Venue)
     ------------------------------------------------------------------------ */
  function bindCommonSiteInfo(cfg) {
    if (!cfg) return;

    document.querySelectorAll('[data-site="phones"]').forEach((el) => {
      el.innerHTML = (cfg.phones || [])
        .map((p) => `<a href="${p.href}" class="d-block fw-bold" style="color:var(--color-primary);">${p.display}</a>`)
        .join('');
    });

    document.querySelectorAll('[data-site="phones-inline"]').forEach((el) => {
      el.innerHTML = (cfg.phones || [])
        .map((p) => `<a href="${p.href}" style="color:var(--color-primary); font-weight:700;">${p.display}</a>`)
        .join(' &nbsp;|&nbsp; ');
    });

    document.querySelectorAll('[data-site="email"]').forEach((el) => {
      el.innerHTML = `<a href="${cfg.emailHref}" class="fw-bold" style="color:var(--color-primary);">${cfg.email}</a>`;
    });

    document.querySelectorAll('[data-site="organizer"]').forEach((el) => {
      el.textContent = cfg.organizer;
    });

    document.querySelectorAll('[data-site="organizer-address"]').forEach((el) => {
      el.textContent = cfg.organizerAddress;
    });

    document.querySelectorAll('[data-site="working-hours"]').forEach((el) => {
      el.textContent = cfg.workingHours;
    });

    document.querySelectorAll('[data-site="dates"]').forEach((el) => {
      el.textContent = cfg.dateDisplay;
    });

    document.querySelectorAll('[data-site="venue-full"]').forEach((el) => {
      el.textContent = cfg.venueFullAddress;
    });

    document.querySelectorAll('[data-site="map-link"]').forEach((el) => {
      el.setAttribute('href', cfg.mapDirectionsUrl);
    });
  }

  function openCategoryModal(category) {
    const backdrop = document.getElementById('elv-category-modal');
    if (!backdrop || !category) return;
    document.getElementById('modal-cat-img').src = category.image;
    document.getElementById('modal-cat-img').alt = category.title;
    document.getElementById('modal-cat-group').textContent = `SECTOR ${category.number} · ${category.group}`;
    document.getElementById('modal-cat-title').textContent = category.title;
    document.getElementById('modal-cat-desc').textContent = category.description;
    document.getElementById('modal-cat-solutions').innerHTML = (category.solutions || [])
      .map((s) => `<span class="solution-tag">${s}</span>`)
      .join('');
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  /* ------------------------------------------------------------------------
     4. ELECTROW ICON-BASED CARD TEMPLATES (Repeated Cards from JSON)
     ------------------------------------------------------------------------ */
  function createExhibitCardHtml(cat) {
    return `
      <article class="exhibit-card">
        <div class="exhibit-card-media">
          <img src="${cat.image}" alt="${cat.title}" loading="lazy" />
          <span class="exhibit-card-group">${cat.group}</span>
        </div>
        <div class="exhibit-card-body">
          <div class="exhibit-icon-medallion">${getIcon(cat.icon)}</div>
          <span class="exhibit-watermark-num">${cat.number}</span>
          <h3 class="exhibit-card-title">${cat.title}</h3>
          <p class="exhibit-card-desc">${cat.description}</p>
          <button type="button" class="exhibit-card-action" data-category-slug="${cat.slug}">
            <span>Explore Solutions</span>
            ${ICONS.arrowRight}
          </button>
        </div>
      </article>
    `;
  }

  function createFeatureCardHtml(item, showNumber) {
    return `
      <article class="icon-feature-card">
        <div class="icon-feature-head">
          <div class="icon-medallion-lg">${getIcon(item.icon)}</div>
          ${showNumber && item.number ? `<span class="icon-feature-num">${item.number}</span>` : ''}
        </div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </article>
    `;
  }

  window.ELVISION_UI = {
    ICONS,
    getIcon,
    renderHeader,
    renderFooter,
    bindCommonSiteInfo,
    openCategoryModal,
    createExhibitCardHtml,
    createFeatureCardHtml
  };
})();
