

// Add Expeditions to the shared header navigation, and point the footer's
// "Mexico tours" entry at it. Runs on a timeout so it lands after the Reserve
// link has been inserted by the block below.
(function () {
  const addExpeditions = () => {
    const slug = window.location.pathname.split('/').pop() || 'index';
    const page = slug.includes('.') ? slug : slug + '.html';
    const links = document.getElementById('navlinks');
    if (links && !links.querySelector('a[href="expeditions.html"], a[href="/expeditions.html"], a[href="expediciones.html"], a[href="/expediciones.html"]')) {
      const a = document.createElement('a');
      a.href = page === 'index.html' ? 'expeditions.html' : '/expeditions.html';
      a.textContent = 'Expeditions';
      if (page === 'expeditions.html') a.className = 'is-active';
      a.addEventListener('click', () => links.classList.remove('open'));
      const all = Array.from(links.querySelectorAll('a'));
      const anchor = all.find(x => /reserve\.html$/.test(x.getAttribute('href') || ''))
        || all.find(x => /Species/i.test(x.textContent || '') || /herbarium/i.test(x.getAttribute('href') || ''));
      if (anchor) anchor.insertAdjacentElement('afterend', a);
      else links.appendChild(a);
    }
    document.querySelectorAll('.foot__col a[href$="mexico-tours.html"]').forEach(x => {
      x.setAttribute('href', (x.getAttribute('href') || '').replace('mexico-tours.html', 'expeditions.html'));
      x.textContent = 'Expeditions';
    });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => window.setTimeout(addExpeditions, 0));
  } else {
    window.setTimeout(addExpeditions, 0);
  }
})();
// Orchidarc — shared front-end behaviour

// Accessible mobile nav. Delegate link clicks so later-added navigation links also close it.
const t = document.getElementById('navtoggle');
const l = document.getElementById('navlinks');
if (t && l) {
  t.setAttribute('aria-controls', 'navlinks');
  t.setAttribute('aria-expanded', 'false');
  const closeMenu = () => {
    l.classList.remove('open');
    t.setAttribute('aria-expanded', 'false');
  };
  t.addEventListener('click', () => {
    const isOpen = l.classList.toggle('open');
    t.setAttribute('aria-expanded', String(isOpen));
  });
  l.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', (event) => {
    if (!l.contains(event.target) && !t.contains(event.target)) closeMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1199) closeMenu();
  });
}

// Reveal-on-scroll with fail-safe visibility.
// Content must never remain invisible if IntersectionObserver fails, loads late, or is blocked.
const revealEls = Array.from(document.querySelectorAll('.reveal'));
const showReveal = (el) => {
  el.classList.add('in');
  el.style.opacity = '1';
  el.style.visibility = 'visible';
  el.style.transform = 'none';
};

if ('IntersectionObserver' in window && revealEls.length) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach(e => e.isIntersecting && showReveal(e.target)),
    { threshold: 0.12, rootMargin: '0px 0px -10% 0px' }
  );
  revealEls.forEach(el => io.observe(el));

  // Safety net: reveal all content shortly after load even if intersection never fires.
  window.setTimeout(() => revealEls.forEach(showReveal), 900);
} else {
  revealEls.forEach(showReveal);
}

const routeSlug = window.location.pathname.split('/').pop() || 'index';
const path = routeSlug.includes('.') ? routeSlug : routeSlug + '.html';
const omxPoster = 'images/orchids-of-mexico/orchids-of-mexico-poster.jpg';

// Add Reserve to the shared header navigation when older static pages do not include it yet.
const navLinks = document.getElementById('navlinks');
if (navLinks && !navLinks.querySelector('a[href="reserve.html"], a[href="/reserve.html"]')) {
  const reserveLink = document.createElement('a');
  reserveLink.href = path === 'index.html' ? 'reserve.html' : '/reserve.html';
  reserveLink.textContent = 'Reserve';
  if (path === 'reserve.html') reserveLink.className = 'is-active';
  reserveLink.addEventListener('click', () => navLinks.classList.remove('open'));
  const speciesLink = Array.from(navLinks.querySelectorAll('a')).find(a => /Species/i.test(a.textContent || '') || /herbarium/i.test(a.getAttribute('href') || ''));
  if (speciesLink) speciesLink.insertAdjacentElement('afterend', reserveLink);
  else navLinks.appendChild(reserveLink);
}

// Keep OrquIDea visible in the shared site navigation.
// The website landing page remains on orchidarc.org; the live app opens on its own canonical domain.
if (navLinks && !navLinks.querySelector('a[href="/orquidea/"], a[href="orquidea/"]')) {
  const orquideaLink = document.createElement('a');
  orquideaLink.href = '/orquidea/';
  orquideaLink.textContent = 'OrquIDea';
  if (window.location.pathname.startsWith('/orquidea')) orquideaLink.className = 'is-active';
  orquideaLink.addEventListener('click', () => navLinks.classList.remove('open'));
  const storiesLink = Array.from(navLinks.querySelectorAll('a')).find(a => /Stories/i.test(a.textContent || '') || /stories\.html/i.test(a.getAttribute('href') || ''));
  if (storiesLink) storiesLink.insertAdjacentElement('afterend', orquideaLink);
  else navLinks.appendChild(orquideaLink);
}

// Ensure the primary conservation action remains accessible when the desktop CTA is hidden.
if (navLinks && !navLinks.querySelector('.nav__mobile-cta')) {
  const mobileAction = document.createElement('a');
  mobileAction.href = '/take-action';
  mobileAction.textContent = 'Take Action';
  mobileAction.className = 'nav__mobile-cta';
  if (path === 'take-action.html') mobileAction.setAttribute('aria-current', 'page');
  navLinks.appendChild(mobileAction);
}
if (navLinks) {
  const route = window.location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
  navLinks.querySelectorAll('a[href]').forEach(a => {
    const target = new URL(a.href, window.location.href).pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
    if (route === target) a.setAttribute('aria-current', 'page');
  });
}

// Homepage Reserve block.
if (path === 'index.html') {
  const hero = document.querySelector('.hero');
  if (hero && !document.querySelector('.reserve-home-card')) {
    const style = document.createElement('style');
    style.textContent = `
      .reserve-home-card{margin-top:28px;margin-bottom:28px}
      .reserve-home-card__inner{display:grid;grid-template-columns:1fr .9fr;gap:34px;align-items:center;border:1px solid rgba(27,26,23,.18);background:rgba(255,255,255,.22);padding:24px}
      .reserve-home-card__eyebrow{display:block;color:#5c6b4a;font:500 .68rem JetBrains Mono,monospace;letter-spacing:.14em;text-transform:uppercase;margin-bottom:12px}
      .reserve-home-card h2{margin:0;color:#0f2418;font:420 clamp(2rem,5vw,4rem)/.96 Fraunces,Georgia,serif;letter-spacing:-.03em}
      .reserve-home-card p{color:rgba(27,26,23,.74);font-size:1.08rem;max-width:64ch}
      .reserve-home-card figure{margin:0;border:1px solid rgba(27,26,23,.16);background:#050505;overflow:hidden}
      .reserve-home-card img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover}
      .reserve-home-card figcaption{padding:10px 12px;background:rgba(239,233,221,.94);color:rgba(27,26,23,.64);font:500 .62rem JetBrains Mono,monospace;letter-spacing:.08em;text-transform:uppercase}
      @media(max-width:820px){.reserve-home-card__inner{grid-template-columns:1fr}}
    `;
    document.head.appendChild(style);
    hero.insertAdjacentHTML('afterend', `
      <section class="section wrap reserve-home-card">
        <div class="reserve-home-card__inner">
          <div>
            <span class="reserve-home-card__eyebrow">Orchidarc Reserve · Veracruz</span>
            <h2>A living <em>cloud-forest archive</em>.</h2>
            <p>The Orchidarc Reserve protects 14 hectares of cloud-forest and riparian habitat in Ixhuacán de los Reyes, with approximately 50 native orchid species documented on site.</p>
            <p><a class="btn" href="reserve.html">Open the reserve page</a></p>
          </div>
          <figure><a href="reserve.html"><img src="images/reserve-main.jpg" alt="Orchidarc Reserve, Ixhuacán de los Reyes, Veracruz"></a><figcaption>Orchidarc Reserve, Ixhuacán de los Reyes</figcaption></figure>
        </div>
      </section>
    `);
  }
}

// Homepage specimen-card factual cleanup.
// Keeps the minified homepage stable while aligning visible labels with the herbarium/species pages.
const specimenCards = Array.from(document.querySelectorAll('#species .specimen'));
const updateSpecimenCard = (name, updates) => {
  const card = specimenCards.find(el => (el.querySelector('.specimen__name')?.textContent || '').trim() === name);
  if (!card) return;

  if (updates.status) {
    const status = card.querySelector('.specimen__status');
    if (status) status.textContent = updates.status;
  }
  if (updates.desc) {
    const desc = card.querySelector('.specimen__desc');
    if (desc) desc.innerHTML = updates.desc;
  }
  if (updates.href) {
    const link = card.querySelector('.specimen__link');
    if (link) link.href = updates.href;
  }
  if (updates.img) {
    const img = card.querySelector('.specimen__img img');
    if (img) img.src = updates.img;
  }
};

updateSpecimenCard('Acineta barkeri', {
  status: 'NOM-059: A · Endemic',
  desc: 'Pendant cloud-forest inflorescences and one of Orchidarc\'s flagship monitoring species in Veracruz.'
});

updateSpecimenCard('Prosthechea vitellina', {
  status: 'NOM-059: Pr · Reserve population',
  desc: 'A protected cloud-forest epiphyte, locally abundant within mature riparian forest at the Orchidarc reserve.',
  img: 'images/prosthechea-vitellina-plate.jpg'
});

updateSpecimenCard('Epidendrum parkinsonianum', {
  status: 'Canopy specialist · Monitoring record',
  desc: 'The pendant-leaf giant, night-scented and increasingly rare in accessible forest.'
});

const specimensGrid = document.querySelector('#species .specimens');
if (specimensGrid && !document.querySelector('#species a[href="mexipedium-xerophyticum.html"]')) {
  const mexipedium = document.createElement('article');
  mexipedium.className = 'specimen';
  mexipedium.innerHTML = `
    <div class="specimen__plate"><span>OA — Plate VI</span><span>Oaxaca</span></div>
    <div class="specimen__img"><img src="images/mexipedium-xerophyticum.jpg" alt="Mexipedium xerophyticum"></div>
    <h3 class="specimen__name">Mexipedium xerophyticum</h3>
    <p class="specimen__author">V.A.Albert & M.W.Chase</p>
    <span class="specimen__status">NOM-059: P · IUCN: CR</span>
    <p class="specimen__desc">A monotypic Mexican slipper orchid from Oaxaca's limestone cliffs and one of the highest-risk species in the herbarium.</p>
    <a href="mexipedium-xerophyticum.html" class="specimen__link">Read profile</a>
  `;
  specimensGrid.appendChild(mexipedium);
}

// Orchids of Mexico documentary page refinements.
// Keeps the static page editable while allowing fast image/layout tuning.
if (path === 'orchids-of-mexico.html') {
  const style = document.createElement('style');
  style.textContent = `
    .thread-card img { opacity: .82 !important; }
    .thread-overlay { background: linear-gradient(to top, rgba(0,0,0,.62), rgba(0,0,0,.04)) !important; }
    .thread-card::after { content:""; position:absolute; inset:0; background:rgba(255,244,224,.06); pointer-events:none; z-index:1; }
    .thread-content { text-shadow: 0 2px 18px rgba(0,0,0,.58); }
    .omx-poster-frame { margin-top: 32px; max-width: 390px; border: 1px solid rgba(27,26,23,.16); background: #050505; padding: 10px; box-shadow: 0 24px 70px rgba(15,36,24,.18); }
    .omx-poster-frame img { width: 100%; display:block; }
    .omx-poster-frame figcaption { padding: 10px 2px 0; color: rgba(27,26,23,.64); font: 500 .66rem JetBrains Mono, monospace; letter-spacing:.08em; text-transform:uppercase; }
    @media(max-width:1100px){ .omx-poster-frame { max-width: 520px; } }
  `;
  document.head.appendChild(style);

  const synopsisFigure = document.querySelector('.essay-section .essay-grid figure.essay-image');
  if (synopsisFigure) {
    const img = synopsisFigure.querySelector('img');
    const cap = synopsisFigure.querySelector('figcaption');
    if (img) {
      img.src = 'images/orchids-of-mexico/sthanhopea-tigrina.png';
      img.alt = 'Stanhopea tigrina flower from Mexico';
      img.className = 'vertical';
    }
    if (cap) cap.textContent = 'Stanhopea tigrina, one of Mexico’s most spectacular orchid lineages.';
  }

  const heroText = document.querySelector('.film-grid > div:first-child');
  if (heroText && !document.querySelector('.omx-poster-frame')) {
    const fig = document.createElement('figure');
    fig.className = 'omx-poster-frame';
    fig.innerHTML = `<img src="${omxPoster}" alt="Orchids of Mexico documentary poster"><figcaption>Official development poster.</figcaption>`;
    heroText.appendChild(fig);
  }

  const ogImage = document.querySelector('meta[property="og:image"]');
  if (ogImage) ogImage.setAttribute('content', omxPoster);
}

// Films page poster card for the feature documentary.
if (path === 'films.html') {
  const indev = document.querySelector('.indev');
  if (indev && !document.querySelector('.omx-film-poster, .omx-film-poster-static')) {
    const wrap = document.createElement('div');
    wrap.className = 'omx-film-poster';
    wrap.style.cssText = 'display:grid;grid-template-columns:220px 1fr;gap:28px;align-items:center;margin-top:28px;padding:20px;border:1px solid rgba(27,26,23,.16);background:rgba(255,255,255,.22)';
    wrap.innerHTML = `<a href="orchids-of-mexico.html" aria-label="Open Orchids of Mexico project page"><img src="${omxPoster}" alt="Orchids of Mexico documentary poster" style="width:100%;display:block;border:1px solid rgba(27,26,23,.12)"></a><div><p style="margin:0 0 16px;color:rgba(27,26,23,.74)">View the full project page, development reel, scientific threads, field imagery, team and support information.</p><a class="btn" href="orchids-of-mexico.html">Open project page</a></div>`;
    indev.appendChild(wrap);
  }
}

// Research page conference poster insertion.
if (path === 'research.html') {
  const publications = document.querySelector('#publications .publication-grid');
  if (publications && !document.querySelector('.emo-poster-card')) {
    const poster = document.createElement('article');
    poster.className = 'publication emo-poster-card';
    poster.style.paddingBottom = '22px';
    poster.innerHTML = `<strong>Conference poster</strong><p>Encuentro Mexicano de Orquideología poster and Orchidarc research/outreach material.</p><figure style="margin:16px 0 0;border:1px solid rgba(27,26,23,.16);background:#050505"><img src="images/Poster-EMO-2022.jpg" alt="Encuentro Mexicano de Orquideología poster" style="display:block;width:100%;height:auto"></figure>`;
    publications.appendChild(poster);
  }
}

// Subscribe form
// To wire to a real provider, replace the body of the submit handler with a fetch().
// Buttondown example:
//   fetch('https://buttondown.com/api/emails/embed-subscribe/orchidarc', { method:'POST', body: new FormData(f) })
const f = document.getElementById('subform');
const m = document.getElementById('submsg');
const e = document.getElementById('subemail');
if (f) {
  f.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const v = (e.value || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      m.textContent = '— Please enter a valid email';
      return;
    }
    m.textContent = '— Newsletter subscriptions are not yet active. Please email andresr@orchidarc.org to request updates; this form does not store your address.';
    m.setAttribute('role', 'status');
  });
}
