/* Fixmet service pages: progressive enhancements only. Every page is complete
   and crawlable without this script. */
(() => {
  const INDEX = __INDEX__;
  const doc = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const norm = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

  /* ---------- Email links (the build hides the address from bots) ---------- */
  const unhide = (v) => String(v || '').split('').reverse().join('');
  $$('a[data-e]').forEach((a) => {
    a.href = 'mailto:' + unhide(a.dataset.e) + (a.dataset.s ? '?subject=' + a.dataset.s : '');
  });
  $$('.js-email[data-e]').forEach((el) => { el.textContent = unhide(el.dataset.e); });

  /* ---------- "Get a price" opens the right store ---------- */
  if (/android/i.test(navigator.userAgent)) {
    $$('[data-app-link]').forEach((a) => { a.href = INDEX.play; });
    $$('[data-contractor-app-link]').forEach((a) => { a.href = INDEX.contractorPlay; });
  }

  /* ---------- Header shadow, mobile CTA, subnav CTA ---------- */
  const header = $('.header');
  const mobileCta = $('.mobile-cta');
  const subnav = $('.subnav');
  const heroCta = $('[data-hero-cta]');
  const onScroll = () => header && header.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (heroCta && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      const past = !e.isIntersecting && e.boundingClientRect.top < 0;
      mobileCta && mobileCta.classList.toggle('is-shown', past);
      subnav && subnav.classList.toggle('has-cta', past);
    }).observe(heroCta);
  } else if (mobileCta) mobileCta.classList.add('is-shown');

  /* ---------- Reveal on scroll ---------- */
  const reveal = $$('[data-reveal]');
  if (!reduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveal.forEach((el) => io.observe(el));
  } else reveal.forEach((el) => el.classList.add('is-in'));

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('[data-menu]');
  const drawer = $('#menu');
  if (menuBtn && drawer) {
    const set = (open) => {
      drawer.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.innerHTML = open ? INDEX.icons.close : INDEX.icons.menu;
      drawer.inert = !open;
    };
    drawer.inert = true;
    menuBtn.addEventListener('click', () => set(!drawer.classList.contains('is-open')));
    drawer.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    addEventListener('keydown', (e) => e.key === 'Escape' && drawer.classList.contains('is-open') && set(false));
    matchMedia('(min-width: 921px)').addEventListener('change', (m) => m.matches && set(false));
  }

  /* ---------- Desktop mega menus: click/keyboard support ---------- */
  $$('.nav-item').forEach((item) => {
    const btn = $('.nav-trigger', item);
    btn.addEventListener('click', () => {
      const open = !item.classList.contains('is-open');
      $$('.nav-item.is-open').forEach((o) => { o.classList.remove('is-open'); $('.nav-trigger', o).setAttribute('aria-expanded', 'false'); });
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
    item.addEventListener('keydown', (e) => { if (e.key === 'Escape') { item.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); btn.focus(); } });
    item.addEventListener('mouseleave', () => { item.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); });
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item')) $$('.nav-item.is-open').forEach((o) => { o.classList.remove('is-open'); $('.nav-trigger', o).setAttribute('aria-expanded', 'false'); });
  });

  /* ---------- Matching ---------- */
  const trades = INDEX.trades.map(([slug, name, plural, from, words]) => ({ slug, name, plural, from, text: norm(`${name} ${plural} ${words}`), nameN: norm(name) }));
  const towns = INDEX.towns.map(([slug, name, region, districts, areas, live, postcodeAreas]) => ({ slug, name, region, districts, areas, live, postcodeAreas, text: norm(`${name} ${region} ${areas.join(' ')}`), nameN: norm(name) }));
  const scoreText = (q, item) => {
    if (!q) return 1;
    if (item.nameN === q) return 100;
    if (item.nameN.startsWith(q)) return 80;
    if (item.text.split(' ').some((w) => w.startsWith(q))) return 50;
    const parts = q.split(' ').filter((p) => p.length > 1);
    const hits = parts.filter((p) => item.text.includes(p)).length;
    return hits ? (hits / parts.length) * 40 : 0;
  };
  // Postcode: "M20 2AB" -> M20. Matches a listed district first. Live areas
  // only match their own districts, or (London) their whole postal areas, so
  // CF45 or CR3 never show Cardiff or Croydon. Coming-soon towns still match
  // by area letters, because their pages only show expected prices.
  const postcodeTown = (raw) => {
    const m = String(raw).toUpperCase().replace(/\s+/g, ' ').trim().match(/^([A-Z]{1,2})(\d[A-Z\d]?)?(?:\s*\d[A-Z]{0,2})?$/);
    if (!m || !m[2]) return null;
    const outward = m[1] + m[2];
    return towns.find((t) => t.districts.includes(outward))
      ?? towns.find((t) => t.postcodeAreas?.includes(m[1]))
      ?? towns.find((t) => !t.live && t.districts.some((d) => d.match(/^[A-Z]+/)[0] === m[1]));
  };
  const findTrades = (q) => trades.map((t) => [scoreText(norm(q), t), t]).filter(([s]) => s > 0).sort((a, b) => b[0] - a[0]).map(([, t]) => t);
  const findTowns = (q) => {
    const pc = postcodeTown(q);
    const list = towns.map((t) => [scoreText(norm(q), t), t]).filter(([s]) => s > 0).sort((a, b) => b[0] - a[0] || Number(b[1].live) - Number(a[1].live)).map(([, t]) => t);
    return pc ? [pc, ...list.filter((t) => t !== pc)] : list;
  };
  const gbp = (n) => `£${Number(n).toLocaleString('en-GB')}`;

  /* ---------- Combobox (finder fields) ---------- */
  function combobox(input, source, render) {
    const list = document.getElementById(input.getAttribute('aria-controls'));
    let items = [];
    let active = -1;
    input.selected = null;
    const close = () => { list.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); active = -1; };
    const highlight = (i) => {
      active = i;
      $$('li', list).forEach((li, j) => li.setAttribute('aria-selected', String(j === i)));
      const li = list.children[i];
      if (li) { input.setAttribute('aria-activedescendant', li.id); li.scrollIntoView({ block: 'nearest' }); }
    };
    const choose = (i) => { const item = items[i]; if (!item) return; input.value = item.name; input.selected = item; close(); input.dispatchEvent(new CustomEvent('chosen')); };
    const open = () => {
      items = source(input.value).slice(0, 8);
      if (!items.length) { list.innerHTML = '<li role="option" aria-disabled="true" class="muted">No match. Try another word.</li>'; items = []; }
      else list.innerHTML = items.map((it, i) => `<li role="option" id="${list.id}-${i}" aria-selected="false">${render(it)}</li>`).join('');
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      if (items.length && input.value.trim()) highlight(0);
    };
    input.addEventListener('input', () => { input.selected = null; open(); });
    input.addEventListener('focus', open);
    input.addEventListener('blur', () => setTimeout(close, 120));
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); if (list.hidden) open(); highlight(Math.min(active + 1, items.length - 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); highlight(Math.max(active - 1, 0)); }
      else if (e.key === 'Enter' && !list.hidden && active >= 0) { e.preventDefault(); choose(active); }
      else if (e.key === 'Escape') close();
    });
    list.addEventListener('mousedown', (e) => {
      const li = e.target.closest('li[id]');
      if (li) { e.preventDefault(); choose([...list.children].indexOf(li)); }
    });
    return { best: () => input.selected ?? (input.value.trim() ? source(input.value)[0] ?? null : null) };
  }

  const finder = $('[data-finder]');
  if (finder) {
    const tradeInput = $('[name=service]', finder);
    const townInput = $('[name=town]', finder);
    const tradeBox = combobox(tradeInput, findTrades, (t) => `<span class="ico">${INDEX.icons[t.slug]}</span><span>${esc(t.name)}<small>From ${gbp(t.from)}</small></span>`);
    const townBox = combobox(townInput, findTowns, (t) => `<span class="ico">${INDEX.icons.pin}</span><span>${esc(t.name)}<small>${esc(t.live ? t.region : `${t.region} · coming soon`)}</small></span>`);
    tradeInput.addEventListener('chosen', () => { if (!townInput.value) townInput.focus(); });
    if (finder.dataset.town) townInput.selected = towns.find((t) => t.slug === finder.dataset.town) ?? null;
    if (finder.dataset.trade) tradeInput.selected = trades.find((t) => t.slug === finder.dataset.trade) ?? null;
    finder.addEventListener('submit', (e) => {
      e.preventDefault();
      const trade = tradeBox.best();
      const town = townBox.best();
      if (trade && town) location.href = `/${trade.slug}/${town.slug}/`;
      else if (trade && !townInput.value.trim()) location.href = `/${trade.slug}/`;
      else if (town && !tradeInput.value.trim()) location.href = `/areas/${town.slug}/`;
      else if (!trade) { tradeInput.focus(); tradeInput.dispatchEvent(new Event('input')); }
      else { townInput.focus(); townInput.dispatchEvent(new Event('input')); }
    });
  }

  /* ---------- Search palette (Ctrl/Cmd+K or "/") ---------- */
  const palette = $('#search');
  if (palette && typeof palette.showModal === 'function') {
    const input = $('input', palette);
    const list = $('.palette-list', palette);
    let links = [];
    let active = 0;
    const row = (href, icon, title, sub) => `<li><a href="${href}" role="option" aria-selected="false"><span class="ico">${icon}</span><span>${esc(title)}<small>${esc(sub)}</small></span><span class="tile-go">${INDEX.icons.arrow}</span></a></li>`;
    const townSub = (t) => (t.live ? t.region : `${t.region} · Coming soon`);
    const liveFirst = [...towns.filter((t) => t.live), ...towns.filter((t) => !t.live)];
    const render = () => {
      const q = input.value.trim();
      const out = [];
      if (!q) {
        out.push('<li class="group">Popular services</li>', ...trades.slice(0, 6).map((t) => row(`/${t.slug}/`, INDEX.icons[t.slug], t.name, `From ${gbp(t.from)}`)));
        out.push('<li class="group">Areas</li>', ...liveFirst.slice(0, 5).map((t) => row(`/areas/${t.slug}/`, INDEX.icons.pin, t.name, townSub(t))));
      } else {
        // "plumber manchester", "electrician in M20", "leak leeds"
        const words = norm(q).split(' ');
        let combo = null;
        for (let i = 1; i < words.length && !combo; i++) {
          const a = words.slice(0, i).join(' ').replace(/ in$/, '');
          const b = words.slice(i).join(' ').replace(/^in /, '');
          const t = findTrades(a)[0];
          const w = findTowns(b)[0] ?? postcodeTown(b);
          if (t && w) combo = [t, w];
        }
        if (combo) out.push('<li class="group">Best match</li>', row(`/${combo[0].slug}/${combo[1].slug}/`, INDEX.icons[combo[0].slug], `${combo[0].name} in ${combo[1].name}`, combo[1].live ? 'Prices, areas covered and how it works' : 'Coming soon · expected prices'));
        const ts = findTrades(q).slice(0, 6);
        const ws = findTowns(q).slice(0, 5);
        if (ts.length) out.push('<li class="group">Services</li>', ...ts.map((t) => row(`/${t.slug}/`, INDEX.icons[t.slug], t.name, `From ${gbp(t.from)}`)));
        if (ws.length) out.push('<li class="group">Areas</li>', ...ws.map((t) => row(`/areas/${t.slug}/`, INDEX.icons.pin, t.name, townSub(t))));
      }
      list.innerHTML = out.length ? out.join('') : `<li class="palette-empty">Nothing found for “${esc(q)}”. Try a trade like “plumber” or a town.</li>`;
      links = $$('a', list);
      select(0);
    };
    const select = (i) => {
      active = Math.max(0, Math.min(i, links.length - 1));
      links.forEach((a, j) => a.setAttribute('aria-selected', String(j === active)));
      links[active]?.scrollIntoView({ block: 'nearest' });
    };
    const open = () => { if (palette.open) return; input.value = ''; render(); palette.showModal(); input.focus(); };
    $$('[data-search]').forEach((b) => b.addEventListener('click', open));
    addEventListener('keydown', (e) => {
      const typing = /input|textarea|select/i.test(document.activeElement?.tagName ?? '');
      if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing)) { e.preventDefault(); open(); }
    });
    input.addEventListener('input', render);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); select(active + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); select(active - 1); }
      else if (e.key === 'Enter' && links[active]) { e.preventDefault(); location.href = links[active].href; }
    });
    $('[data-close]', palette).addEventListener('click', () => palette.close());
    palette.addEventListener('click', (e) => { if (e.target === palette) palette.close(); });
  }

  /* ---------- Instant / scheduled price toggle ---------- */
  $$('[data-price-toggle]').forEach((toggle) => {
    const pct = Number(toggle.dataset.instant) / 100;
    const buttons = $$('button', toggle);
    const thumb = $('.thumb', toggle);
    const table = document.getElementById(toggle.dataset.target);
    const place = (btn) => { thumb.style.width = `${btn.offsetWidth}px`; thumb.style.transform = `translateX(${btn.offsetLeft - 4}px)`; };
    const set = (btn) => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      place(btn);
      const instant = btn.dataset.mode === 'instant';
      $$('.price-val', table).forEach((el) => {
        const base = Number(el.dataset.base);
        const max = Number(el.dataset.max);
        let val = base;
        if (instant) {
          const raised = Math.round(base * pct);
          val = max ? Math.max(base, Math.min(raised, max)) : raised;
        }
        el.textContent = gbp(val);
        if (!reduced) { el.classList.remove('is-changing'); void el.offsetWidth; el.classList.add('is-changing'); }
      });
    };
    buttons.forEach((b) => b.addEventListener('click', () => set(b)));
    toggle.hidden = false;
    requestAnimationFrame(() => place(buttons[0]));
    addEventListener('resize', () => place(buttons.find((b) => b.getAttribute('aria-pressed') === 'true')));
  });

  /* ---------- Section nav: highlight the section in view ---------- */
  if (subnav && 'IntersectionObserver' in window) {
    const links = $$('a[href^="#"]', subnav);
    const map = new Map(links.map((a) => [document.getElementById(a.hash.slice(1)), a]));
    const spy = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        links.forEach((a) => a.classList.remove('is-active'));
        const a = map.get(e.target);
        if (a) {
          a.classList.add('is-active');
          // Scroll only the tab bar sideways. scrollIntoView would also move
          // the page and stop people scrolling down on phones.
          const bar = a.closest('ul');
          if (bar && bar.scrollWidth > bar.clientWidth) {
            const left = a.offsetLeft - (bar.clientWidth - a.offsetWidth) / 2;
            bar.scrollTo({ left: Math.max(0, left), behavior: reduced ? 'auto' : 'smooth' });
          }
        }
      }
    }, { rootMargin: '-35% 0px -60% 0px' });
    map.forEach((_, section) => section && spy.observe(section));
  }

  /* ---------- Cookie choice, Google Analytics and Microsoft Clarity ----------
     Both load only after the visitor taps "Accept". The choice is kept in
     localStorage (strictly necessary, so it needs no consent itself).
     An empty CLARITY_ID keeps Clarity off and the banner as it was. */
  const GA_ID = 'G-79DK650P7G';
  const CLARITY_ID = '101ly2ocbbf';
  const CONSENT_KEY = 'fixmet.analyticsConsent';
  /* An "Accept" given before Clarity was added covered Google Analytics only,
     so Clarity needs its own record and those visitors are asked again. */
  const CLARITY_KEY = 'fixmet.clarityConsent';
  const readChoice = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const saveChoice = (v) => {
    try {
      localStorage.setItem(CONSENT_KEY, v);
      if (CLARITY_ID) localStorage.setItem(CLARITY_KEY, v);
    } catch { /* private mode */ }
  };
  let gaLoaded = false;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  const loadGa = () => {
    if (gaLoaded) return;
    gaLoaded = true;
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', GA_ID);
    const sc = document.createElement('script');
    sc.async = true;
    sc.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(sc);
  };
  let clarityLoaded = false;
  const loadClarity = () => {
    if (!CLARITY_ID) return;
    const first = !clarityLoaded;
    clarityLoaded = true;
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
    if (!first) return;
    /* Clarity always hides form fields; this hides the text around them too. */
    $$('[data-request-form]').forEach((f) => f.setAttribute('data-clarity-mask', 'true'));
    const sc = document.createElement('script');
    sc.async = true;
    sc.src = 'https://www.clarity.ms/tag/' + CLARITY_ID;
    document.head.appendChild(sc);
  };
  const clearAnalyticsCookies = () => {
    const base = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^(_ga|_clck$|_clsk$)/.test(n)).forEach((n) => {
      document.cookie = n + '=; Max-Age=0; path=/';
      document.cookie = n + '=; Max-Age=0; path=/; domain=.' + base;
    });
  };
  const showBanner = () => {
    if ($('.consent')) return;
    const box = document.createElement('div');
    box.className = 'consent';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Cookie choice');
    box.innerHTML = (CLARITY_ID
      ? '<p>Can we use Google Analytics and Microsoft Clarity cookies to see how people use this site? Clarity records clicks and scrolling, and Microsoft may use its data for advertising. <a href="/cookies/">Cookie policy</a></p>'
      : '<p>Can we use Google Analytics cookies to see how people use this site? They help us improve it. <a href="/cookies/">Cookie policy</a></p>')
      + '<div class="consent-btns"><button type="button" class="btn btn--dark" data-consent="denied">Reject</button>'
      + '<button type="button" class="btn btn--dark" data-consent="granted">Accept</button></div>';
    const setConsentSpace = () => {
      document.body.style.setProperty('--consent-h', box.offsetHeight + 'px');
    };
    box.addEventListener('click', (e) => {
      const b = e.target.closest('[data-consent]');
      if (!b) return;
      const v = b.dataset.consent;
      saveChoice(v);
      box.hidden = true;
      box.parentNode.removeChild(box);
      document.body.classList.remove('has-consent');
      document.body.style.removeProperty('--consent-h');
      removeEventListener('resize', setConsentSpace);
      if (v === 'granted') {
        if (gaLoaded) gtag('consent', 'update', { analytics_storage: 'granted' });
        loadGa();
        loadClarity();
      } else {
        const wasLoaded = gaLoaded || clarityLoaded;
        if (gaLoaded) gtag('consent', 'update', { analytics_storage: 'denied' });
        if (clarityLoaded) {
          window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
          window.clarity('consent', false);
        }
        clearAnalyticsCookies();
        /* A script that has already run can't be unloaded, so reload without it. */
        if (wasLoaded) location.reload();
      }
    });
    document.body.appendChild(box);
    document.body.classList.add('has-consent');
    setConsentSpace();
    addEventListener('resize', setConsentSpace);
  };
  const choice = readChoice(CONSENT_KEY);
  const clarityChoice = CLARITY_ID ? readChoice(CLARITY_KEY) : choice;
  if (choice === 'granted') loadGa();
  if (choice === 'granted' && clarityChoice === 'granted') loadClarity();
  else if (choice !== 'denied') showBanner();
  $$('[data-cookie-settings]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); showBanner(); }));

  /* Which part of the site a store link was tapped on: "home", "plumber",
     "blog", "areas" and so on. No personal data. */
  const section = location.pathname.split('/').filter(Boolean)[0] || 'home';
  /* Google Play install referrer: Play Console then shows which part of the
     website installs came from (Statistics > Acquisition > Campaigns). It is a
     link parameter, not a cookie, and says nothing about the visitor. */
  $$('a[href*="play.google.com/store/apps/details"]').forEach((a) => {
    if (/[?&]referrer=/.test(a.href)) return;
    const ref = 'utm_source=fixmet.co.uk&utm_medium=website&utm_campaign=' + section;
    a.href += '&referrer=' + encodeURIComponent(ref);
  });

  /* App Store campaign link: App Store Connect then shows which part of the
     website installs came from (Analytics > Acquisition > Campaigns). pt is
     Fixmet's provider token, ct the campaign (max 40 characters). Like the Play
     referrer, it is a link parameter, not a cookie. */
  $$('a[href*="apps.apple.com/"]').forEach((a) => {
    if (/[?&]ct=/.test(a.href)) return;
    const ct = ('web-' + section).slice(0, 40);
    a.href += (a.href.includes('?') ? '&' : '?') + 'pt=128762261&ct=' + encodeURIComponent(ct) + '&mt=8';
  });

  /* /app/ QR landing page: send phones straight to the right store. */
  const ua = navigator.userAgent;
  const isAndroid = /android/i.test(ua);
  const isIos = /iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  if (location.pathname === '/app/' || location.pathname === '/app') {
    if (isAndroid) {
      const playBtn = $('main a[href*="play.google.com/store/apps/details?id=com.fixmet.app"]');
      location.replace(playBtn ? playBtn.href : INDEX.play);
    } else if (isIos) {
      const appleBtn = $('main a[href*="apps.apple.com/gb/app/fixmet/"]');
      if (appleBtn) location.replace(appleBtn.href);
    }
  }

  /* Key clicks, sent only when Analytics is on. */
  document.addEventListener('click', (e) => {
    if (!gaLoaded) return;
    const a = e.target.closest('a[href]');
    if (!a) return;
    const href = a.href;
    const contractor = /fixmet-contractors|fixmet_contractors/.test(href);
    if (/apps\.apple\.com|play\.google\.com/.test(href)) {
      gtag('event', 'app_store_click', { store: /apple/.test(href) ? 'app_store' : 'google_play', app: contractor ? 'contractor' : 'customer', link_text: a.textContent.trim().slice(0, 60), page_section: section });
    } else if (/^mailto:|^tel:/.test(href)) {
      gtag('event', 'contact_click', { method: href.startsWith('tel:') ? 'phone' : 'email' });
    }
  });

  /* ---------- Desktop QR popup for customer app links ---------- */
  const isDesktop = matchMedia('(hover: hover) and (pointer: fine)').matches && !/android|iphone|ipad|ipod/i.test(ua);
  if (isDesktop) {
    let qrDialog = null;
    let qrTrigger = null;
    const getQrDialog = () => {
      if (qrDialog) return qrDialog;
      const dlg = document.createElement('dialog');
      dlg.className = 'qr-dialog';
      dlg.setAttribute('aria-labelledby', 'qr-title');
      const appleHref = INDEX.apple + (INDEX.apple.includes('?') ? '&' : '?') + 'pt=128762261&ct=' + encodeURIComponent(('web-' + section).slice(0, 40)) + '&mt=8';
      const playHref = INDEX.play + '&referrer=' + encodeURIComponent('utm_source=fixmet.co.uk&utm_medium=website&utm_campaign=' + section);
      dlg.innerHTML = '<div class="qr-body">'
        + '<button type="button" class="qr-close" aria-label="Close">' + INDEX.icons.close + '</button>'
        + '<h2 id="qr-title">Scan with your phone\'s camera</h2>'
        + '<img src="/assets/app-qr.svg" width="200" height="200" alt="QR code to get the Fixmet app">'
        + '<p class="qr-sub">It opens the App Store or Google Play.</p>'
        + '<div class="qr-links">'
        + '<a href="' + esc(appleHref) + '" rel="noopener">Open the App Store</a>'
        + '<span aria-hidden="true">·</span>'
        + '<a href="' + esc(playHref) + '" rel="noopener">Open Google Play</a>'
        + '</div>'
        + '</div>';
      $('.qr-close', dlg).addEventListener('click', () => dlg.close());
      dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener('close', () => {
        if (qrTrigger && qrTrigger.isConnected) qrTrigger.focus();
        qrTrigger = null;
      });
      document.body.appendChild(dlg);
      qrDialog = dlg;
      return dlg;
    };
    document.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest('a[href]');
      if (!a || (qrDialog && qrDialog.contains(a))) return;
      const href = a.href;
      if (/fixmet-contractors|fixmet_contractors/.test(href)) return;
      const isCustomerApp = a.hasAttribute('data-app-link')
        || href.includes('apps.apple.com/gb/app/fixmet/')
        || href.includes('play.google.com/store/apps/details?id=com.fixmet.app');
      if (!isCustomerApp) return;
      const dlg = getQrDialog();
      if (typeof dlg.showModal !== 'function') return;
      e.preventDefault();
      qrTrigger = a;
      if (!dlg.open) dlg.showModal();
      if (gaLoaded) gtag('event', 'app_qr_shown', { page_section: section });
    });
  }



  /* ---------- Guide cards: filters (home + /blog/) ----------
     Every card is in the HTML at build time; these filters only toggle
     `hidden`, so search engines and no-JS visitors see every link. */
  const press = (btns, on) => btns.forEach((b) => b.setAttribute('aria-pressed', String(b === on)));

  /* No lonely card: when the last row would hold one card, that card
     spans the row (laid out side by side). */
  const fitGrid = (grid) => {
    const cards = $$('.gcard', grid);
    cards.forEach((c) => c.classList.remove('is-wide'));
    if (!grid.offsetParent) return;
    const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length;
    if (cols < 2) return;
    const shown = cards.filter((c) => !c.hidden);
    let slots = 0;
    shown.forEach((c) => {
      const big = c.classList.contains('gcard--big') && !grid.classList.contains('is-filtered');
      slots += big ? (cols >= 3 ? 4 : cols) : 1;
    });
    if (shown.length > 1 && slots % cols === 1) shown[shown.length - 1].classList.add('is-wide');
  };
  const fitAll = () => $$('[data-fit]').forEach(fitGrid);
  let fitTimer;
  window.addEventListener('resize', () => { clearTimeout(fitTimer); fitTimer = setTimeout(fitAll, 120); });

  const blog = $('[data-guides-blog]');
  if (blog) {
    const q = $('[data-q]', blog);
    const cityBtns = $$('[data-city]', blog);
    const tradeBtns = $$('.b-chips [data-trade]', blog);
    const results = $('[data-results]', blog);
    const count = $('.b-count', blog);
    const empty = $('.b-empty', blog);
    const state = { trade: '', city: '', q: '' };
    const apply = () => {
      const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
      const on = !!(state.trade || state.city || words.length);
      blog.classList.toggle('is-filtering', on);
      let n = 0;
      $$('.gcard', results).forEach((c) => {
        const d = c.dataset;
        const show = (!state.trade || !d.trade || d.trade === state.trade)
          && (!state.city || !d.city || d.city === state.city)
          && words.every((w) => (d.text || '').includes(w));
        c.hidden = !show;
        if (show) n++;
      });
      count.textContent = n === 1 ? '1 guide' : `${n} guides`;
      empty.hidden = n > 0;
      results.hidden = n === 0;
      if (on) fitGrid(results); else fitAll();
    };
    let qTimer;
    q.addEventListener('input', () => { clearTimeout(qTimer); qTimer = setTimeout(() => { state.q = q.value.trim(); apply(); }, 120); });
    cityBtns.forEach((b) => b.addEventListener('click', () => { state.city = b.dataset.city; press(cityBtns, b); apply(); }));
    tradeBtns.forEach((b) => b.addEventListener('click', () => { state.trade = b.dataset.trade; press(tradeBtns, b); apply(); }));
    $('[data-reset]', blog).addEventListener('click', () => {
      state.trade = ''; state.city = ''; state.q = ''; q.value = '';
      press(cityBtns, cityBtns[0]); press(tradeBtns, tradeBtns[0]); apply(); q.focus();
    });
    const pq = new URLSearchParams(location.search).get('q');
    if (pq) { q.value = pq; state.q = pq.trim(); apply(); }
  }
  fitAll();

  /* ---------- Printable checklists on blog posts ---------- */
  $$('[data-print]').forEach((b) => b.addEventListener('click', () => window.print()));

  /* ---------- Web job request form ---------- */
  const REQ_DRAFT_KEY = 'fixmet.webRequestDraft';
  const draftFields = ['trade', 'description', 'postcode', 'town', 'name', 'phone', 'email', 'timing'];
  const reqForms = $$('form[data-request-form]');
  if (reqForms.length) {
    reqForms.forEach((form) => {
      const tInput = $('input[name="t"]', form);
      if (tInput) tInput.value = String(Date.now());
      form.addEventListener('submit', (e) => {
        const phone = $('input[name="phone"]', form);
        const email = $('input[name="email"]', form);
        const err = $('.request-error', form);
        if (phone && email && !phone.value.trim() && !email.value.trim()) {
          e.preventDefault();
          if (err) {
            err.textContent = 'Please give a phone number or an email.';
            err.hidden = false;
          }
          phone.focus();
          return;
        }
        if (err) err.hidden = true;
        try {
          const draft = { path: location.pathname };
          draftFields.forEach((k) => {
            const el = form.elements[k];
            if (el && el.type !== 'hidden') draft[k] = el.value;
          });
          const consent = $('input[name="consent"]', form);
          if (consent) draft.consent = consent.checked;
          sessionStorage.setItem(REQ_DRAFT_KEY, JSON.stringify(draft));
        } catch {}
        if (gaLoaded) gtag('event', 'web_request_submit', { page_section: section });
      });
    });

    const reqParams = new URLSearchParams(location.search);
    if (reqParams.has('request_error')) {
      try {
        const raw = sessionStorage.getItem(REQ_DRAFT_KEY);
        if (raw) {
          const draft = JSON.parse(raw);
          if (draft && draft.path === location.pathname) {
            const form = reqForms[0];
            draftFields.forEach((k) => {
              const el = form.elements[k];
              if (el && el.type !== 'hidden' && typeof draft[k] === 'string') el.value = draft[k];
            });
            const consent = $('input[name="consent"]', form);
            if (consent && typeof draft.consent === 'boolean') consent.checked = draft.consent;
          }
          sessionStorage.removeItem(REQ_DRAFT_KEY);
        }
      } catch {}
      const reqErrors = {
        consent: 'Please tick the box to agree we can use your details.',
        contact: 'Please give a phone number or an email.',
        phone: 'Please check the phone number (a UK number).',
        email: 'Please check the email address.',
        postcode: 'Please check the postcode.',
        description: 'Please tell us a bit more about the job.',
        name: 'Please add your name.',
        trade: 'Please choose a service.',
      };
      const code = reqParams.get('request_error') || '';
      const err = $('.request-error', reqForms[0]);
      if (err) {
        err.textContent = Object.prototype.hasOwnProperty.call(reqErrors, code)
          ? reqErrors[code]
          : 'Please check the form and try again.';
        err.hidden = false;
      }
      const reqSec = $('#request');
      if (reqSec) reqSec.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  }

  /* ---------- /app-guide/: play the video from a step ---------- */
  const guideVideos = [...document.querySelectorAll('.app-guide__video')];
  document.querySelectorAll('[data-seek]').forEach((b) => b.addEventListener('click', () => {
    const v = guideVideos.find((x) => x.offsetParent);
    if (!v) return;
    const go = () => { v.currentTime = Number(b.dataset.seek); };
    if (v.readyState) go(); else v.addEventListener('loadedmetadata', go, { once: true });
    v.play().catch(() => {});
    v.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  }));
  // Turning a phone or resizing the window swaps the video: stop the hidden one.
  if (guideVideos.length) addEventListener('resize', () => guideVideos.forEach((v) => { if (!v.offsetParent) v.pause(); }));

  /* ---------- /request-sent/ server error state ---------- */
  if (location.pathname === '/request-sent/' || location.pathname === '/request-sent') {
    if (new URLSearchParams(location.search).get('error') === 'server') {
      const ok = $('[data-request-sent-ok]');
      const fail = $('.request-sent-error');
      if (ok) ok.hidden = true;
      if (fail) fail.hidden = false;
    } else {
      try { sessionStorage.removeItem(REQ_DRAFT_KEY); } catch {}
    }
  }

})();
