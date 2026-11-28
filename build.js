/* Build script for the Neev website.
   Run: node build.js
   Generates all static HTML pages from one shared shell. */

const fs = require('fs');
const path = require('path');
const manifest = require('./assets/img/manifest.json');

const OUT = __dirname;
const esc = value => String(value == null ? '' : value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* Real SAHAS imagery only — stored locally in assets/img. See assets/img/CREDITS.md */
const IMG = {
  hero:      'assets/img/sahas-neev-classroom.jpg',
  neev:      'assets/img/sahas-neev-classroom.jpg',
  satwik:    'assets/img/sahas-satwik-archive.jpg',
  swati:     'assets/img/sahas-product-1.jpg',
  founder:   'assets/img/sahas-founder.jpg',
  community: 'assets/img/sahas-neev-group.jpg',
  hands:     'assets/img/sahas-neev-trainers.png',
  volunteer: 'assets/img/sahas-project-3.jpg',
  child:     'assets/img/sahas-project-1.jpg',
  workshop:  'assets/img/sahas-neev-trainers.png',
  teacher:   'assets/img/sahas-project-2.jpg',
  team:      'assets/img/sahas-neev-group.jpg',
  fabric:    'assets/img/sahas-product-2.jpg'
};

const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const up = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';

/* The real NEEV emblem, extracted from SAHAS India's archive poster. */
const brandMark = '<img class="brand-mark" src="assets/img/neev-logo.png" alt="" aria-hidden="true">';

const social = {
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-3 0-5 2-5 5v2H7v3h2v6h3v-6h3l1-3h-4v-2c0-1 .5-2 2-2Z"/></svg>',
  yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 8.2a3 3 0 0 0-2.1-2.1C17.2 5.6 12 5.6 12 5.6s-5.2 0-6.9.5A3 3 0 0 0 3 8.2 31 31 0 0 0 2.6 12 31 31 0 0 0 3 15.8a3 3 0 0 0 2.1 2.1c1.7.5 6.9.5 6.9.5s5.2 0 6.9-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 21.4 12 31 31 0 0 0 21 8.2ZM10 15V9l5 3-5 3Z"/></svg>'
};

/* ---------------------------------------------------------------- shell */
function shell(title, desc, body) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Neev — A SAHAS India Initiative</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#12241d">
<meta property="og:title" content="${title} | Neev">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<link rel="icon" type="image/png" href="assets/img/neev-logo.png">
<link rel="apple-touch-icon" href="assets/img/neev-logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
<div class="intro" aria-hidden="true"><div class="intro__inner">
  <img class="intro__logo" src="assets/img/neev-logo.png" alt="">
  <p class="intro__word">neev</p>
  <p class="intro__caption">Growing courage together</p>
  <div class="intro__bar"><i></i></div>
</div></div>
<div class="page-wipe" aria-hidden="true"><div class="page-wipe__inner">
  <img src="assets/img/neev-logo.png" alt="">
  <strong>neev</strong>
</div></div>
<a class="skip-link" href="#main">Skip to content</a>
<div class="progress" aria-hidden="true"></div>

<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="index.html" aria-label="Neev, home">${brandMark}<span class="brand-text"><strong>neev</strong><small>SAHAS INDIA INITIATIVE</small></span></a>
    <button class="nav-toggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
    <nav class="nav" aria-label="Main navigation">
      <a class="nav-link" href="index.html" data-preview="assets/img/sahas-neev-classroom.jpg" data-preview-label="Home · the seed">Home</a>
      <a class="nav-link" href="about.html" data-preview="assets/img/sahas-founder.jpg" data-preview-label="About · the founder">About</a>
      <a class="nav-link" href="programs.html" data-preview="assets/img/sahas-satwik-archive.jpg" data-preview-label="Programs · three seeds">Programs</a>
      <a class="nav-link" href="impact.html" data-preview="assets/img/sahas-neev-trainers.png" data-preview-label="Impact · open books">Impact</a>
      <a class="nav-link" href="stories.html" data-preview="assets/img/sahas-project-1.jpg" data-preview-label="Stories · field notes">Stories</a>
      <a class="nav-link" href="gallery.html" data-preview="assets/img/sahas-product-2.jpg" data-preview-label="Gallery · real images">Gallery</a>
      <a class="nav-link" href="start-a-neev.html" data-preview="assets/img/sahas-project-2.jpg" data-preview-label="Start a Neev · the playbook">Start a Neev</a>
      <a class="nav-link" href="volunteer.html" data-preview="assets/img/sahas-project-3.jpg" data-preview-label="Volunteer · show up">Volunteer</a>
      <a class="nav-link" href="contact.html" data-preview="assets/img/sahas-mural.jpg" data-preview-label="Contact · find us">Contact</a>
      <a class="nav-link nav-cta btn btn--primary" href="donate.html" data-preview="assets/img/sahas-product-1.jpg" data-preview-label="Donate · give in kind">Donate ${arrow}</a>
    </nav>
  </div>
</header>

${body}

<footer class="site-footer">
  <div class="container">
    <div class="footer-top">
      <div class="footer-brand">
        <a class="brand" href="index.html">${brandMark}<span class="brand-text"><strong>neev</strong><small>SAHAS INDIA INITIATIVE</small></span></a>
        <p>Neev is the seed. Sahas is the courage to grow it together. A grassroots movement for shared resources, dignity and self-reliance — rooted in New Delhi since 1995.</p>
        <div class="footer-social">
          <a href="https://www.instagram.com/sahas.india/" target="_blank" rel="noopener" aria-label="Instagram">${social.ig}</a>
          <a href="https://www.facebook.com/sahasindia.org" target="_blank" rel="noopener" aria-label="Facebook">${social.fb}</a>
          <a href="https://www.youtube.com/channel/UCw8GQVFRzeDlKdoBiE333Vg" target="_blank" rel="noopener" aria-label="YouTube">${social.yt}</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Explore</h4>
        <ul><li><a href="about.html">Our story</a></li><li><a href="programs.html">Programs</a></li><li><a href="impact.html">Impact</a></li><li><a href="stories.html">Stories</a></li><li><a href="gallery.html">Image library</a></li><li><a href="start-a-neev.html">Start a Neev</a></li></ul>
      </div>
      <div class="footer-col">
        <h4>Get involved</h4>
        <ul><li><a href="donate.html">Give in kind</a></li><li><a href="donate.html">Fund a need</a></li><li><a href="volunteer.html">Volunteer</a></li><li><a href="contact.html">Contact us</a></li><li><a href="legal.html">Policies</a></li></ul>
      </div>
      <div class="footer-col">
        <h4>Field notes</h4>
        <p style="font-size:.88rem;color:#bfcdc2;margin:0">Small stories from the neighbourhood, once a month. No noise.</p>
        <form class="newsletter" data-form data-success="You are on the list. Welcome to the neighbourhood.">
          <label class="sr-only" for="news-email">Email address</label>
          <input id="news-email" type="email" name="email" placeholder="Your email address" required>
          <button type="submit">Join</button>
        </form>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© <span id="year">2026</span> Neev Sahas · A SAHAS India initiative. Built with care in New Delhi.</span>
      <span class="footer-note">Concept website — sample figures and stories marked * are illustrative.</span>
    </div>
  </div>
</footer>

<div class="toast" id="toast" role="status" aria-live="polite"><span class="toast__dot"></span><span class="toast__text"></span></div>
<button class="to-top" aria-label="Back to top">${up}</button>
<script src="assets/js/main.js"></script>
</body>
</html>`;
}

/* ---------------------------------------------------------------- pieces */
function pageHero(kicker, title, lead, meta) {
  return `<section class="page-hero">
  <canvas id="hero-canvas" class="hero-canvas" aria-hidden="true"></canvas>
  <div class="container page-hero__inner">
    <div class="breadcrumb reveal"><a href="index.html">Home</a><span>/</span><span>${kicker}</span></div>
    <h1 class="reveal">${title}</h1>
    <p class="page-hero__lead reveal">${lead}</p>
    ${meta ? `<div class="page-hero__meta reveal">${meta}</div>` : ''}
  </div>
</section>`;
}
function ctaBand(title, text, primary, secondary) {
  return `<section class="section section--cream"><div class="container"><div class="cta-band reveal">
    <div class="cta-band__inner">
      <div><div class="eyebrow" style="color:#fff">One more thing</div><h2>${title}</h2></div>
      <div><p>${text}</p><div class="btn-row" style="margin-top:24px">${primary}${secondary || ''}</div></div>
    </div>
  </div></div></section>`;
}
function figure(src, alt, cap, cls) {
  return `<figure class="figure ${cls || 'figure--wide'} reveal" style="margin:0"><img src="${src}" alt="${alt}" loading="lazy" data-fallback>${cap ? `<figcaption class="figure__cap">${cap}</figcaption>` : ''}</figure>`;
}

/* ---------------------------------------------------------------- home */
const home = `
<main id="main">
  <section class="hero">
    <img class="hero__img" src="${IMG.hero}" alt="Children and teachers together in a bright community learning space" data-fallback>
    <canvas id="hero-canvas" class="hero-canvas" aria-hidden="true"></canvas>
    <div class="hero__inner"><div class="container">
      <div class="hero__copy">
        <div class="eyebrow reveal">Founded by Sunita Palita · Neev Sahas, New Delhi · Since 1995</div>
        <h1 class="reveal">Roots of change.<br><em>Wings of courage.</em></h1>
        <p class="hero__lead reveal">We don't hand out hope. We build the neighbourhoods that grow it — one shared resource, one trained woman, one child in school at a time.</p>
        <div class="btn-row reveal">
          <a class="btn btn--primary" href="programs.html">Explore our work ${arrow}</a>
          <a class="btn btn--light" href="donate.html">Give in kind</a>
        </div>
        <div class="hero__founder reveal">
          <img src="${IMG.founder}" alt="Sunita Palita" loading="lazy" data-fallback>
          <span><strong>Founded by Sunita Palita</strong><small>The courage behind the network</small></span>
        </div>
      </div>
      <div class="hero__foot">
        <div class="hero__stats reveal">
          <div class="hero__stat"><strong>250+</strong><span>Children in school</span></div>
          <div class="hero__stat"><strong>500+</strong><span>Families reached</span></div>
          <div class="hero__stat"><strong>50k</strong><span>Reusable masks</span></div>
        </div>
        <div class="scroll-cue reveal"><span class="scroll-cue__line"></span><span>Scroll to meet us</span></div>
      </div>
    </div></div>
  </section>

  <div class="marquee" aria-hidden="true"><div class="marquee__track">
    <span>Vasudhaiva Kutumbakam — the world is one family</span><span>Shared resources, shared dignity</span><span>Local Area Networking</span><span>Courage is contagious</span>
    <span>Vasudhaiva Kutumbakam — the world is one family</span><span>Shared resources, shared dignity</span><span>Local Area Networking</span><span>Courage is contagious</span>
  </div></div>

  <section class="section section--cream">
    <div class="container split">
      <div class="reveal">
        <div class="eyebrow">The idea</div>
        <h2 class="section-title">A different kind of <em>development</em>.</h2>
        <p class="lead">In 1995, Sunita Palita walked away from a high-paying development job with a question: what if resources didn't have to flow from the rich to the poor — but moved sideways, between neighbours, as a matter of belonging?</p>
        <p class="lead">That question became SAHAS: Social Action for Human Aid & Solidarity. And its first seed was NEEV — Novel Endeavours in Educational Ventures.</p>
        <div style="margin-top:34px"><a class="text-link" href="about.html">Read the full story ${arrow}</a></div>
      </div>
      <div class="reveal" style="--d:.12s">
        ${figure(IMG.community, 'Community members collaborating around a table', 'The LAN model · neighbours, not donors', 'figure--wide')}
        <div class="quote-card" style="margin-top:-46px;margin-inline:24px;position:relative;z-index:2">
          <blockquote>"Everything the organisation needed — from a pencil to the space we worked in — arrived as a gift from someone nearby."</blockquote>
          <cite><span class="dot"></span> Sunita Palita, founder</cite>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--paper2" id="pillars">
    <div class="container">
      <div class="text-center reveal" style="max-width:720px;margin-inline:auto">
        <div class="eyebrow eyebrow--center">Three seeds, one movement</div>
        <h2 class="section-title">The work that <em>grew</em> from NEEV</h2>
        <p class="section-sub">Education came first. Livelihoods followed — because a child stays in school when the people around her are earning with dignity.</p>
      </div>
      <div class="grid-3" style="margin-top:56px">
        <article class="card reveal">
          <div class="card__media"><img src="${IMG.neev}" alt="Children reading together in a classroom" loading="lazy" data-fallback></div>
          <div class="card__body"><span class="card__tag">01 · Education</span><h3>NEEV</h3><p>Novel Endeavours in Educational Ventures. Mainstream school for children of daily-wage families — with every cost covered for thirteen years.</p><div class="card__foot"><span class="text-link">Know more ${arrow}</span><span class="card__tag">1995–2009</span></div></div>
        </article>
        <article class="card reveal" style="--d:.09s">
          <div class="card__media"><img src="${IMG.satwik}" alt="Women preparing nourishing food in a home kitchen" loading="lazy" data-fallback></div>
          <div class="card__body"><span class="card__tag">02 · Livelihood</span><h3>SATWIK</h3><p>SAHAS Trained Women in Kitchen. Mothers of NEEV children turned a school kitchen into a tiffin service — and then into entrepreneurs.</p><div class="card__foot"><span class="text-link">Know more ${arrow}</span><span class="card__tag">Ongoing</span></div></div>
        </article>
        <article class="card reveal" style="--d:.18s">
          <div class="card__media"><img src="${IMG.swati}" alt="Fabric and handmade textile products" loading="lazy" data-fallback></div>
          <div class="card__body"><span class="card__tag">03 · Skill</span><h3>SWATI</h3><p>SAHAS Women and Tailoring Initiatives. NIFT-trained mentors, home-based production, and 50,000 reusable masks during the pandemic.</p><div class="card__foot"><span class="text-link">Know more ${arrow}</span><span class="card__tag">Ongoing</span></div></div>
        </article>
      </div>
      <div class="text-center reveal" style="margin-top:44px"><a class="btn btn--dark" href="programs.html">See all programs ${arrow}</a></div>
    </div>
  </section>

  <section class="section section--dark">
    <div class="container">
      <div class="text-center reveal" style="max-width:720px;margin-inline:auto"><div class="eyebrow">What three decades look like</div><h2 class="section-title">Small numbers. <em>Big lives.</em></h2></div>
      <div class="grid-4" style="margin-top:54px">
        <div class="stat-block reveal"><strong data-count="250" data-suffix="+">0</strong><span>Children supported</span></div>
        <div class="stat-block reveal"><strong data-count="13">0</strong><span>Years of schooling</span></div>
        <div class="stat-block reveal"><strong data-count="500" data-suffix="+">0</strong><span>Families reached</span></div>
        <div class="stat-block reveal"><strong data-count="50" data-suffix="k">0</strong><span>Masks made</span></div>
      </div>
      <p class="text-center reveal" style="color:#8fa795;font-family:var(--f-mono);font-size:.66rem;letter-spacing:.1em;margin-top:40px">Figures reflect SAHAS India's documented journey to date.</p>
    </div>
  </section>

  <section class="section section--cream">
    <div class="container">
      <div class="text-center reveal" style="max-width:740px;margin-inline:auto"><div class="eyebrow eyebrow--center">How it works</div><h2 class="section-title">Local Area <em>Networking</em></h2><p class="section-sub">Crowdfunding before the word existed — except the currency was mostly time, skill and things already in the room.</p></div>
      <div class="grid-4 steps" style="margin-top:64px">
        <div class="step reveal"><div class="step__num">01</div><h3>Listen</h3><p>We begin in a neighbourhood, not a boardroom. We ask what is already there — and what is missing.</p></div>
        <div class="step reveal"><div class="step__num">02</div><h3>Connect</h3><p>A shopkeeper, an architect, a teacher, a parent. Each gives a small, specific thing they can easily spare.</p></div>
        <div class="step reveal"><div class="step__num">03</div><h3>Equip</h3><p>Resources become a classroom, a kitchen, a sewing unit — and, more importantly, a skill that stays.</p></div>
        <div class="step reveal"><div class="step__num">04</div><h3>Hand over</h3><p>The network owns the outcome. We step back, document the pattern, and help the next neighbourhood begin.</p></div>
      </div>
    </div>
  </section>

  <section class="section section--paper2 network-section" id="network">
    <div class="container split">
      <div class="reveal">
        <div class="eyebrow">Try it yourself</div>
        <h2 class="section-title">Tap a neighbour.<br><em>Watch the network move.</em></h2>
        <p class="lead">This is LAN in its simplest form. No donor, no headquarters, no grand gesture — just people nearby putting a little of what they have into the middle.</p>
        <div class="network-detail" aria-live="polite">
          <span class="network-detail__label" data-detail-label>THE SHOPKEEPER</span>
          <strong data-detail-title>Twelve boxes of tiles</strong>
          <p data-detail-text>He did not give money. He gave what he had on the shelf — enough to build a floor. Ask for a fraction, and people become builders.</p>
        </div>
        <div class="network-hint"><i></i> Hover or tap a circle to follow the gift</div>
      </div>
      <div class="network-map reveal" data-network-map style="--d:.1s">
        <svg class="network-map__lines" viewBox="0 0 600 600" preserveAspectRatio="none" aria-hidden="true">
          <path data-line="shop" d="M300 300 L90 105"/>
          <path data-line="architect" d="M300 300 L300 70"/>
          <path data-line="teacher" d="M300 300 L510 105"/>
          <path data-line="parent" d="M300 300 L535 300"/>
          <path data-line="tailor" d="M300 300 L435 495"/>
          <path data-line="volunteer" d="M300 300 L165 495"/>
          <path data-line="donor" d="M300 300 L65 300"/>
        </svg>
        <button class="network-node active" type="button" data-node="shop" style="--x:15%;--y:17.5%" data-label="THE SHOPKEEPER" data-title="Twelve boxes of tiles" data-text="He did not give money. He gave what he had on the shelf — enough to build a floor. Ask for a fraction, and people become builders." aria-label="Twelve boxes of tiles">🧱</button>
        <button class="network-node" type="button" data-node="architect" style="--x:50%;--y:11.7%" data-label="THE ARCHITECT" data-title="A drawing worth a fortune" data-text="A few pages of ideas, drawn pro bono. The school got a design it could never have afforded — and the architect got a story worth telling.">📐</button>
        <button class="network-node" type="button" data-node="teacher" style="--x:85%;--y:17.5%" data-label="THE TEACHER" data-title="An hour, twice a week" data-text="She came once to drop off books and stayed for thirteen years. Skill was the resource. Consistency turned it into a school.">📚</button>
        <button class="network-node" type="button" data-node="parent" style="--x:89.2%;--y:50%" data-label="THE PARENT" data-title="A uniform, books, a bus fare" data-text="The family could not pay fees. They could, however, keep a child in school once everything around the fees was covered. That was the gap NEEV filled.">👨‍👩‍👧</button>
        <button class="network-node" type="button" data-node="tailor" style="--x:72.5%;--y:82.5%" data-label="THE TAILOR" data-title="A machine, a skill, an income" data-text="SWATI began by honouring stitching women already knew. Training made it professional. Orders made it an income. Ownership made it theirs.">🧵</button>
        <button class="network-node" type="button" data-node="volunteer" style="--x:27.5%;--y:82.5%" data-label="THE VOLUNTEER" data-title="One Saturday afternoon" data-text="She came to pack notebooks. She left with a phone number, a child's name and a promise to return. The network grows through return visits.">🤝</button>
        <button class="network-node" type="button" data-node="donor" style="--x:10.8%;--y:50%" data-label="THE NEIGHBOUR" data-title="Four taps and a hundred bricks" data-text="Small enough to give without sacrifice. Big enough, when added to everyone else's small, to raise a room. That is the arithmetic of belonging.">🧱</button>
        <div class="network-core"><span><strong>neev</strong><small>THE NETWORK</small></span></div>
      </div>
    </div>
  </section>

  <section class="section section--white">
    <div class="container">
      <div style="display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap;margin-bottom:44px" class="reveal">
        <div><div class="eyebrow">Field notes</div><h2 class="section-title mb-0">Stories from the <em>verandah</em></h2></div>
        <a class="text-link" href="stories.html">All stories ${arrow}</a>
      </div>
      <div class="grid-3">
        <article class="story-card reveal"><div class="story-card__media"><img src="${IMG.child}" alt="A child with a notebook" loading="lazy" data-fallback></div><div class="story-card__body"><div class="story-card__meta"><span>Education</span><span>·</span><span>6 min read</span></div><h3>The girl who stayed in school when the fees ran out</h3><p>How a 100% scholarship turned a daily-wage household's greatest fear into a family habit of graduation.</p><div class="story-card__foot"><span>Read story</span><span>→</span></div></div></article>
        <article class="story-card reveal" style="--d:.09s"><div class="story-card__media"><img src="${IMG.satwik}" alt="Freshly prepared meals" loading="lazy" data-fallback></div><div class="story-card__body"><div class="story-card__meta"><span>Livelihood</span><span>·</span><span>5 min read</span></div><h3>From cleaning kitchens to running one</h3><p>What happened when the mothers of NEEV children became the neighbourhood's most trusted tiffin service.</p><div class="story-card__foot"><span>Read story</span><span>→</span></div></div></article>
        <article class="story-card reveal" style="--d:.18s"><div class="story-card__media"><img src="${IMG.fabric}" alt="Stitched fabric and cloth bags" loading="lazy" data-fallback></div><div class="story-card__body"><div class="story-card__meta"><span>CourAge</span><span>·</span><span>7 min read</span></div><h3>50,000 masks, stitched at home</h3><p>The pledge-a-mask drive that kept women earning and kept the most vulnerable protected through lockdown.</p><div class="story-card__foot"><span>Read story</span><span>→</span></div></div></article>
      </div>
    </div>
  </section>

  <section class="section section--dark founder founder--door" id="founder" data-founder-door>
    <div class="container founder-note__grid">
      <div class="founder-door__scene reveal">
        <div class="founder-door__frame">
          <div class="founder-door__inside" aria-hidden="true">
            <span>Since 1995</span>
            <strong>Come in.</strong>
            <span>A room, a pencil, a child.</span>
          </div>
          <button class="founder-door__panel" type="button" data-door-toggle aria-expanded="false" aria-controls="founder-note" aria-label="Open the door to Sunita Palita's story">
            <img class="founder-door__bg" src="${IMG.founder}" alt="" aria-hidden="true">
            <img class="founder-door__photo" src="${IMG.founder}" alt="Sunita Palita, founder of SAHAS India" loading="lazy" data-fallback>
            <span class="founder-door__handle" aria-hidden="true"></span>
            <span class="founder-door__hint" aria-hidden="true"><i>→</i><span data-door-label>Open the door</span></span>
          </button>
        </div>
        <p class="founder-door__caption">Tap the door — Neev began by being let in.</p>
      </div>
      <article class="founder-note__card reveal" id="founder-note" style="--d:.12s">
        <div class="founder-note__tape" aria-hidden="true"></div>
        <div class="founder-note__paper">
          <div class="founder-note__head">
            <span class="eyebrow">A note from the founder</span>
            <span class="founder-note__date">New Delhi · 1995</span>
          </div>
          <blockquote>“I didn't want to run an organisation that <em>spoke</em> about equality. I wanted one that practised it — in the way a pencil was sourced, a room was given, a child was enrolled.”</blockquote>
          <p>Sunita Palita spent nearly twenty years in the development sector before founding SAHAS India. An anthropologist, journalist and development professional, she chose a model built on <strong>Vasudhaiva Kutumbakam</strong> — the world is one family.</p>
          <p>Today the same spirit lives in Neev Sahas: a movement designed to be copied, shared and started again by anyone, anywhere.</p>
          <div class="founder-note__sign">Sunita Palita<span>Founder, SAHAS India</span></div>
          <div class="btn-row"><a class="btn btn--sun" href="about.html">Meet the team ${arrow}</a><a class="btn btn--ghost" href="stories.html">Her story</a></div>
        </div>
      </article>
    </div>
  </section>

  ${ctaBand('Be the spark in someone’s neighbourhood.', 'You don’t need a big cheque. You need a little willingness — a shelf of books, an hour a week, a contact, a skill. We will show you where it fits.', '<a class="btn btn--light" href="volunteer.html">Give an hour ' + arrow + '</a>', '<a class="btn btn--ghost" href="donate.html">Give in kind</a>')}
</main>`;

/* ---------------------------------------------------------------- about */
const about = `
<main id="main">
${pageHero('About', 'The courage to <em>begin again</em>.', 'Neev grew out of SAHAS India — a 1995 experiment in building a just society through small, shared acts rather than large, distant cheques.', `<div><strong>1995</strong><span>Founded in New Delhi</span></div><div><strong>LAN</strong><span>Our operating model</span></div><div><strong>3</strong><span>Original projects</span></div>`)}

<section class="section section--cream"><div class="container split">
  <div class="reveal"><div class="eyebrow">Our story</div><h2 class="section-title">Born from a <em>disillusionment</em>.</h2>
    <p class="lead">From the mid-seventies to the early nineties, Sunita Palita worked with national and international development organisations. She watched aid multiply and the gap between the privileged and the underprivileged widen anyway.</p>
    <p class="lead">She quit a high-paying job and, with a group of professionals from different disciplines, started SAHAS — Social Action for Human Aid & Solidarity — in New Delhi in 1995.</p>
    <p class="lead">The proposition was radical in its simplicity: build micro-ecosystems where those with plenty of material resources, knowledge, or time share just a little with those who have less. No grand donations. No saviour complex. Just responsibility, accountability and fraternity.</p>
    <div style="margin-top:30px"><a class="text-link" href="programs.html">See what grew from it ${arrow}</a></div>
  </div>
  <div class="reveal" style="--d:.12s">${figure(IMG.founder, 'Portrait of the founder', 'Sunita Palita · founder and president', 'figure--portrait')}</div>
</div></section>

<section class="section section--paper2"><div class="container">
  <div class="text-center reveal"><div class="eyebrow eyebrow--center">What we stand on</div><h2 class="section-title">Values you can <em>touch</em>.</h2><p class="section-sub">Not posters on a wall — the rules we try to work by, every day.</p></div>
  <div class="grid-3" style="margin-top:52px">
    <div class="mini-card reveal"><div class="mini-card__icon">✳</div><h3>Caring</h3><p>We begin with the person in front of us, not a statistic on a report.</p></div>
    <div class="mini-card reveal"><h3 class="sr-only">Sharing</h3><div class="mini-card__icon">↔</div><h3>Sharing</h3><p>Resources move sideways between neighbours, not only downwards from donors.</p></div>
    <div class="mini-card reveal"><div class="mini-card__icon">◎</div><h3>Responsibility</h3><p>Whoever gives is invited to visit, unannounced, and see the work.</p></div>
    <div class="mini-card reveal"><div class="mini-card__icon">✓</div><h3>Accountability</h3><p>Small contributions, openly recorded, with a named outcome for each.</p></div>
    <div class="mini-card reveal"><div class="mini-card__icon">⚖</div><h3>Liberty & justice</h3><p>An equitable society is not charity. It is the conditions for everyone to flourish.</p></div>
    <div class="mini-card reveal"><div class="mini-card__icon">♡</div><h3>Fraternity</h3><p>Vasudhaiva Kutumbakam — the world is one family. Our whole model rests on it.</p></div>
  </div>
</div></section>

<section class="section section--cream"><div class="container split split--top">
  <div class="reveal"><div class="eyebrow">The timeline</div><h2 class="section-title">Thirty years, <em>one thread</em>.</h2><p class="lead">A movement that kept adapting without ever changing its mind about who change belongs to.</p>
    ${figure(IMG.team, 'A team planning session', 'The network, in motion', 'figure--wide')}
  </div>
  <div class="timeline reveal" style="--d:.1s">
    <div class="tl-item"><div class="tl-year">Mid 1970s – early 1990s</div><h3>Years in the field</h3><p>Sunita works across national and international development organisations, and grows disillusioned with aid that enriches the system more than the people.</p></div>
    <div class="tl-item"><div class="tl-year">1995</div><h3>SAHAS is born</h3><p>Founded in New Delhi with three projects: NEEV (education), SATWIK (kitchens) and SWATI (tailoring). Everything runs on donations in kind.</p></div>
    <div class="tl-item"><div class="tl-year">1995 – 2009</div><h3>NEEV keeps children in school</h3><p>Over 250 children from marginalised families achieve academic parity in mainstream schools, with 100% scholarships covering fees, uniforms, books and transport.</p></div>
    <div class="tl-item"><div class="tl-year">2009</div><h3>The Right to Education Act</h3><p>RTE changes the landscape. NEEV's original school model completes its run; the learning and the network remain.</p></div>
    <div class="tl-item"><div class="tl-year">2015</div><h3>A verandah becomes headquarters</h3><p>The free-leased space is returned to its donor. SATWIK and SWATI move into the founder's home and keep going.</p></div>
    <div class="tl-item"><div class="tl-year">2020 – 2022</div><h3>Pledge a mask</h3><p>Work moves into women's homes. Around 50,000 reusable, WHO-aligned masks are stitched, creating income and protection at once.</p></div>
    <div class="tl-item"><div class="tl-year">2024 onward</div><h3>Start your own SAHAS</h3><p>A social-franchise vision: document the model, then help anyone, anywhere, begin a Neev of their own — with no strings attached.</p></div>
  </div>
</div></section>

<section class="section section--dark"><div class="container reveal" style="max-width:900px;text-align:center">
  <div class="eyebrow eyebrow--center">In her words</div>
  <blockquote style="font-family:var(--f-display);font-size:clamp(1.5rem,3vw,2.4rem);line-height:1.4;letter-spacing:-.03em;margin:0 0 28px">"True strength comes not from facing hardship alone, but from rising together. The resilience I admire belongs to the families I have worked beside."</blockquote>
  <div class="signature" style="color:var(--sun)">Sunita Palita</div>
</div></section>

<section class="section section--cream"><div class="container">
  <div class="reveal"><div class="eyebrow">The people</div><h2 class="section-title">A small team, <em>a wide network</em>.</h2><p class="section-sub">The formal team is deliberately lean. The real workforce is hundreds of neighbours who have given a thing, an hour or a skill.</p></div>
  <div class="grid-3" style="margin-top:44px">
    <div class="team-card reveal"><div class="team-avatar">SP</div><div><h3>Sunita Palita</h3><span>President & founder</span><p>Anthropologist, journalist and the architect of the LAN model.</p></div></div>
    <div class="team-card reveal"><div class="team-avatar">RR</div><div><h3>Rukmesh Rana</h3><span>Vice president</span><p>Keeps the network's commitments honest and its doors open.</p></div></div>
    <div class="team-card reveal"><div class="team-avatar">VK</div><div><h3>Vinod Kaul</h3><span>Secretary</span><p>Steward of records, resources and the long view.</p></div></div>
    <div class="team-card reveal"><div class="team-avatar">AR</div><div><h3>Ashok Rana</h3><span>Member</span><p>On-ground support across projects and partnerships.</p></div></div>
    <div class="team-card reveal"><div class="team-avatar">RV</div><div><h3>Rajni Varma</h3><span>Member</span><p>Community liaison and a patient listener.</p></div></div>
    <div class="team-card reveal"><div class="team-avatar">PP</div><div><h3>Preeti Pahwa</h3><span>Member</span><p>Programme support and the art of following through.</p></div></div>
  </div>
</div></section>

${ctaBand('The next chapter is unwritten.', 'SAHAS 1.0 documents the model so it can be shared. SAHAS 2.0 imagines a campus where many such ventures can grow together. You can help write both.', '<a class="btn btn--light" href="start-a-neev.html">Start a Neev ' + arrow + '</a>', '<a class="btn btn--ghost" href="contact.html">Talk to us</a>')}
</main>`;

/* ---------------------------------------------------------------- programs */
const programs = `
<main id="main">
${pageHero('Programs', 'Three ways to <em>begin</em>.', 'Each project was born from a real gap in a real neighbourhood — and each one was built with whatever the network could put in its hands.', `<div><strong>NEEV</strong><span>Education</span></div><div><strong>SATWIK</strong><span>Kitchens</span></div><div><strong>SWATI</strong><span>Tailoring</span></div>`)}

<section class="section section--cream"><div class="container">
  <div class="tabs reveal" role="tablist" aria-label="Programs">
    <button class="tab-btn active" data-tab="neev" role="tab" aria-selected="true">01 · NEEV</button>
    <button class="tab-btn" data-tab="satwik" role="tab" aria-selected="false">02 · SATWIK</button>
    <button class="tab-btn" data-tab="swati" role="tab" aria-selected="false">03 · SWATI</button>
  </div>

  <div class="tab-panel" data-panel="neev" role="tabpanel"><div class="split">
    <div class="reveal"><div class="eyebrow">Novel Endeavours in Educational Ventures</div><h2 class="section-title">School was never the <em>problem</em>. Access was.</h2>
      <p class="lead">NEEV integrated children from marginalised backgrounds into high-quality mainstream schools alongside their more privileged peers. Once admitted, a child's entire thirteen-year educational journey was covered — tuition, bus fare, uniform, books and other expenses.</p>
      <p class="lead">The children of daily-wage labourers, domestic workers, rickshaw pullers and factory workers didn't just enrol. They stayed, performed at parity, and went on to college at higher rates than their peers in government schools.</p>
      <ul class="toolkit" style="margin-top:28px"><li>Scholarships covering every school-related cost</li><li>Support through the full 13-year journey</li><li>A purpose-built learning space, donated and designed pro bono</li><li>100% of enrolled children sustained through the programme</li></ul>
    </div>
    <div class="reveal" style="--d:.1s">${figure(IMG.neev, 'Children learning in a NEEV-style classroom', 'NEEV · the first seed', 'figure--wide')}
      <div class="impact-preview" style="margin-top:20px"><div class="impact-preview__icon">🎓</div><div><strong>250+ children</strong><span>Academic parity across 14 years, until RTE changed the model in 2009.</span></div></div>
    </div>
  </div></div>

  <div class="tab-panel" data-panel="satwik" role="tabpanel" hidden><div class="split">
    <div class="reveal"><div class="eyebrow">SAHAS Trained Women in Kitchen</div><h2 class="section-title">The mothers became the <em>enterprise</em>.</h2>
      <p class="lead">SATWIK grew organically from NEEV. Mothers of enrolled children began using the school kitchen to cook nourishing meals — first for their own children, then for paying neighbours.</p>
      <p class="lead">It became a tiffin service delivering roughly 100 lunches and 100 dinners a day to the very homes where these women had once worked as cleaners and cooks. Later came a café, and then long-shelf-life health foods made from traditional recipes.</p>
      <ul class="toolkit" style="margin-top:28px"><li>Kitchen training and a real paying market</li><li>Head chef, teams and structure — run by the women</li><li>Transition to health foods when space was lost in 2015</li><li>An online shop route to wider markets</li></ul>
    </div>
    <div class="reveal" style="--d:.1s">${figure(IMG.satwik, 'Women cooking in a community kitchen', 'SATWIK · from tiffins to entrepreneurship', 'figure--wide')}
      <div class="impact-preview" style="margin-top:20px"><div class="impact-preview__icon">🍲</div><div><strong>200 meals a day</strong><span>At its height, the tiffin service fed the neighbourhood and paid its cooks.</span></div></div>
    </div>
  </div></div>

  <div class="tab-panel" data-panel="swati" role="tabpanel" hidden><div class="split">
    <div class="reveal"><div class="eyebrow">SAHAS Women and Tailoring Initiatives</div><h2 class="section-title">Skill was already there. <em>Dignity</em> was missing.</h2>
      <p class="lead">SWATI began by recognising stitching skills women already had, and then making them professional. Mentors were trained at the National Institute of Fashion Technology, Delhi, so learners could compete for work in boutiques and export houses.</p>
      <p class="lead">When lockdown arrived, machines and material moved into women's homes. The project produced around 50,000 reusable, WHO-aligned cotton masks, funded through a "pledge a mask" drive and distributed first to the most vulnerable.</p>
      <ul class="toolkit" style="margin-top:28px"><li>NIFT-trained mentors and structured skill input</li><li>Home-based production for cloth bags and table linen</li><li>Support with bulk and individual orders</li><li>A sustainable during-pandemic income stream</li></ul>
    </div>
    <div class="reveal" style="--d:.1s">${figure(IMG.swati, 'Handmade textile products', 'SWATI · stitched at home', 'figure--wide')}
      <div class="impact-preview" style="margin-top:20px"><div class="impact-preview__icon">🧵</div><div><strong>50,000 masks</strong><span>Reusable, environment-friendly and made to WHO guidance.</span></div></div>
    </div>
  </div></div>
</div></section>

<section class="section section--paper2"><div class="container">
  <div class="reveal"><div class="eyebrow">The common thread</div><h2 class="section-title">What every Neev project <em>teaches</em>.</h2></div>
  <div class="grid-3" style="margin-top:46px">
    <div class="mini-card reveal"><div class="mini-card__icon">01</div><h3>Start with what exists</h3><p>A room, a skill, a shopkeeper willing to give twelve boxes of tiles. The network begins with abundance already nearby.</p></div>
    <div class="mini-card reveal"><div class="mini-card__icon">02</div><h3>Ask for a little</h3><p>Contributions are kept small enough that anyone can part with them — and large enough, together, to build a school.</p></div>
    <div class="mini-card reveal"><div class="mini-card__icon">03</div><h3>Let ownership travel</h3><p>The goal is never to keep a project dependent. The goal is for a woman, a family, a neighbourhood to run it themselves.</p></div>
  </div>
</div></section>

<section class="section section--dark"><div class="container split">
  <div class="reveal"><div class="eyebrow">What comes next</div><h2 class="section-title">From one Neev to <em>many</em>.</h2><p class="lead">SAHAS 1.0 is the documentation phase: a free, open record of the model so others can learn it. SAHAS 2.0 is the long dream — a shared campus, multiple social enterprises, and a department whose only job is to help new neighbourhoods begin.</p><div class="btn-row" style="margin-top:28px"><a class="btn btn--sun" href="start-a-neev.html">Start a Neev ${arrow}</a></div></div>
  <div class="reveal" style="--d:.1s">${figure(IMG.workshop, 'A group planning together', 'The franchise is a conversation, not a contract', 'figure--wide')}</div>
</div></section>

${ctaBand('Every project started with someone saying yes.', 'The next one could be in your street. We will bring the playbook; you bring the willingness.', '<a class="btn btn--light" href="volunteer.html">Join us ' + arrow + '</a>', '<a class="btn btn--ghost" href="contact.html">Ask a question</a>')}
</main>`;

/* ---------------------------------------------------------------- impact */
const impact = `
<main id="main">
${pageHero('Impact', 'Change you can <em>count</em>.', 'We believe in open books. Here is what the network has made possible — and how we think about the numbers behind it.', `<div><strong>1995</strong><span>Work began</span></div><div><strong>29+</strong><span>Years of continuity*</span></div><div><strong>100%</strong><span>Scholarship coverage</span></div>`)}

<section class="section section--cream"><div class="container">
  <div class="grid-4">
    <div class="stat-block reveal"><strong data-count="250" data-suffix="+">0</strong><span>Children in mainstream school</span></div>
    <div class="stat-block reveal"><strong data-count="13">0</strong><span>Years of support per child</span></div>
    <div class="stat-block reveal"><strong data-count="500" data-suffix="+">0</strong><span>Families benefited</span></div>
    <div class="stat-block reveal"><strong data-count="50" data-suffix="k">0</strong><span>Masks distributed</span></div>
  </div>
  <p class="text-center reveal" style="font-family:var(--f-mono);font-size:.66rem;letter-spacing:.1em;color:var(--muted);margin-top:36px">Documented figures from the SAHAS India journey. Items marked * are illustrative for this concept site.</p>
</div></section>

<section class="section section--paper2"><div class="container split split--top">
  <div class="reveal"><div class="eyebrow">Resource flow</div><h2 class="section-title">Where a gift <em>goes</em>.</h2><p class="lead">A sample allocation model, shown to make the idea tangible. Actual allocations are decided with the community for each specific need.</p>
    <div class="bar-row" style="margin-top:34px"><div class="bar-row__top"><strong>Learning material & fees</strong><span>38%</span></div><div class="bar-track"><div class="bar-fill" data-bar="38"></div></div></div>
    <div class="bar-row"><div class="bar-row__top"><strong>Livelihood tools & training</strong><span>27%</span></div><div class="bar-track"><div class="bar-fill" data-bar="27"></div></div></div>
    <div class="bar-row"><div class="bar-row__top"><strong>Kitchen & raw material</strong><span>19%</span></div><div class="bar-track"><div class="bar-fill" data-bar="19"></div></div></div>
    <div class="bar-row"><div class="bar-row__top"><strong>Network, documentation & care</strong><span>16%</span></div><div class="bar-track"><div class="bar-fill" data-bar="16"></div></div></div>
  </div>
  <div class="reveal" style="--d:.1s">${figure(IMG.hands, 'Hands joined together', 'Shared responsibility, in practice', 'figure--wide')}
    <div class="quote-card" style="margin-top:-40px;margin-inline:20px;position:relative;z-index:2"><blockquote>"A contribution is not a transaction. It is an invitation to stay involved."</blockquote><cite><span class="dot"></span> The LAN principle</cite></div>
  </div>
</div></section>

<section class="section section--cream"><div class="container">
  <div class="reveal"><div class="eyebrow">An open ledger</div><h2 class="section-title">Sample <em>disclosure</em>.</h2><p class="section-sub">A real NGO should be able to show its work. This table is a template for the format we publish once live accounts are connected.</p></div>
  <div class="ledger-scroll reveal" role="region" tabindex="0" aria-label="Sample ledger — scroll horizontally to see all columns"><table class="ledger">
    <thead><tr><th>Period</th><th>Resources shared*</th><th>Families reached*</th><th>Primary focus</th><th>Status</th></tr></thead>
    <tbody>
      <tr><td>2019–20</td><td>₹18.4 lakh</td><td>82</td><td>Kitchen + tailoring</td><td>Illustrative</td></tr>
      <tr><td>2020–21</td><td>₹24.1 lakh</td><td>140</td><td>Mask drive + relief</td><td>Illustrative</td></tr>
      <tr><td>2021–22</td><td>₹21.7 lakh</td><td>118</td><td>Home-based livelihoods</td><td>Illustrative</td></tr>
      <tr><td>2022–23</td><td>₹26.9 lakh</td><td>161</td><td>Skills + market links</td><td>Illustrative</td></tr>
      <tr><td>2023–24</td><td>₹31.2 lakh</td><td>184</td><td>Documentation + franchise</td><td>Illustrative</td></tr>
    </tbody>
  </table></div>
  <p class="scroll-hint" aria-hidden="true">Swipe to see all columns →</p>
</div></section>

<section class="section section--dark"><div class="container">
  <div class="text-center reveal" style="max-width:760px;margin-inline:auto"><div class="eyebrow eyebrow--center">In their words</div><h2 class="section-title">The numbers have <em>names</em>.</h2></div>
  <div class="grid-3" style="margin-top:52px">
    <div class="quote-card reveal"><blockquote>"The first time I paid someone for my own stitching, I bought new bangles. Not necessities. Bangles."</blockquote><cite><span class="dot"></span> A SWATI artisan*</cite></div>
    <div class="quote-card reveal"><blockquote>"Never in my life did I think I would do seven years in a private school. Now my sister asks me for help with her homework."</blockquote><cite><span class="dot"></span> A NEEV alumna*</cite></div>
    <div class="quote-card reveal"><blockquote>"We used to work in their kitchens. Now they order lunch from us. Same street, different story."</blockquote><cite><span class="dot"></span> A SATWIK cook*</cite></div>
  </div>
</div></section>

${ctaBand('Transparency is a practice, not a badge.', 'Want the real numbers, the real ledger or a site visit? Ask. We would rather show you than sell you.', '<a class="btn btn--light" href="contact.html">Request details ' + arrow + '</a>', '<a class="btn btn--ghost" href="donate.html">Support the work</a>')}
</main>`;

/* ---------------------------------------------------------------- stories */
const storiesData = [
  { cat: 'Education', title: 'The girl who stayed in school when the fees ran out', meta: 'Education · 6 min read', img: IMG.child, excerpt: 'Her family had planned for her to leave after Class 5. A scholarship that covered fees, bus fare, uniform and books rewrote that plan — and then kept rewriting it for thirteen years.' },
  { cat: 'Livelihood', title: 'From cleaning kitchens to running one', meta: 'Livelihood · 5 min read', img: IMG.satwik, excerpt: 'The mothers of NEEV children started by cooking for their own kids. A hundred lunches and a hundred dinners later, they were the neighbourhood’s most trusted food business.' },
  { cat: 'Courage', title: '50,000 masks, stitched at home', meta: 'Courage · 7 min read', img: IMG.fabric, excerpt: 'When lockdown emptied the streets, SWATI moved into verandahs. The pledge-a-mask drive paid women to stitch and gave the most vulnerable protection.' },
  { cat: 'Community', title: 'The architect who gave a school for the price of a phone call', meta: 'Community · 4 min read', img: IMG.community, excerpt: 'A few pages of ideas, one conversation, and a pro bono design that would have cost a fortune. The LAN model was never about one big gift.' },
  { cat: 'Community', title: 'Twelve boxes of tiles, four taps, one hundred bricks', meta: 'Community · 5 min read', img: IMG.workshop, excerpt: 'We asked each shop for a fraction of what they had. That was the genius of it: nobody had to be a hero, and everybody became one.' },
  { cat: 'Education', title: 'Why we stopped calling it charity', meta: 'Education · 8 min read', img: IMG.teacher, excerpt: 'Equality gives everyone the same thing. Equity gives each person what they need to get to the same place. NEEV was built on the second idea.' }
];

const storiesCards = storiesData.map((s, i) => `<article class="story-card reveal" style="--d:${(i % 3) * 0.08}s" data-category="${s.cat}">
  <div class="story-card__media"><img src="${s.img}" alt="${s.title}" loading="lazy" data-fallback></div>
  <div class="story-card__body"><div class="story-card__meta"><span>${s.cat}</span><span>·</span><span>${s.meta.split('·')[1].trim()}</span></div><h3>${s.title}</h3><p>${s.excerpt}</p>
  <div class="story-card__foot"><a class="text-link" href="#story-dialog" data-story data-title="${s.title}" data-meta="${s.meta}" data-excerpt="${s.excerpt}">Read story ${arrow}</a><span>↗</span></div></div>
</article>`).join('');

const stories = `
<main id="main">
${pageHero('Stories', 'Notes from the <em>neighbourhood</em>.', 'Small moments, told carefully. These are illustrative field notes written for this concept site — the kind of stories a living Neev would publish every month.', `<div><strong>6</strong><span>Field notes</span></div><div><strong>4</strong><span>Themes</span></div>`)}

<section class="section section--cream"><div class="container">
  <div class="reveal" style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:38px">
    <button class="chip active" data-filter="all">All stories</button><button class="chip" data-filter="Education">Education</button><button class="chip" data-filter="Livelihood">Livelihood</button><button class="chip" data-filter="Courage">Courage</button><button class="chip" data-filter="Community">Community</button>
  </div>
  <div class="grid-3">${storiesCards}</div>
</div></section>

<section class="section section--dark"><div class="container cta-band" style="background:rgba(255,255,255,.04);border:1px solid var(--line-lt)">
  <div class="cta-band__inner"><div><h2>Have a story we should tell?</h2></div><div><p>If something changed in your neighbourhood because someone shared a little, we would love to hear it.</p><div class="btn-row" style="margin-top:22px"><a class="btn btn--sun" href="contact.html">Tell us ${arrow}</a></div></div></div>
</div></section>

<dialog id="story-dialog" aria-labelledby="story-dialog-title"><div class="dialog-card">
  <button class="dialog-close" aria-label="Close story">×</button>
  <div class="dialog-card__meta" id="story-dialog-meta"></div>
  <h2 id="story-dialog-title"></h2>
  <p id="story-dialog-body"></p>
  <p style="font-size:.82rem;color:var(--terra-dk)">Illustrative field note. Replace with a real story, names and consent before publishing.</p>
</div></dialog>
</main>`;

/* ---------------------------------------------------------------- donate */
const donate = `
<main id="main">
${pageHero('Donate', 'Give what you have. <em>Change what you can.</em>', 'SAHAS ran for decades on donations in kind — a pencil, a room, a skill. Today there are two ways to join the network.', `<div><strong>In kind</strong><span>The original way</span></div><div><strong>₹0</strong><span>Minimum to volunteer</span></div>`)}

<section class="section section--cream"><div class="container split split--top">
  <div class="reveal">
    <div class="eyebrow">Two ways to give</div><h2 class="section-title">Pick the door that <em>fits you</em>.</h2>
    <div class="grid-2" style="grid-template-columns:1fr;margin-top:34px">
      <div class="mini-card"><div class="mini-card__icon">📚</div><h3>Give in kind</h3><p>Books, uniforms, stationery, fabric, tools, a skill, an hour of your professional time. This is the LAN model in its purest form — and we will tell you exactly what is needed right now.</p><a class="text-link" href="contact.html">See current needs ${arrow}</a></div>
      <div class="mini-card"><div class="mini-card__icon">💛</div><h3>Fund a specific need</h3><p>For the rare cash requirement that cannot be donated as material, the network pools small contributions. No vague appeals — every amount is tied to a named need.</p></div>
    </div>
    <div class="quote-card" style="margin-top:26px"><blockquote>"Ask for twelve boxes of tiles, not a building. People will give twelve boxes."</blockquote><cite><span class="dot"></span> A LAN rule of thumb</cite></div>
  </div>

  <div class="form-card reveal" style="--d:.1s">
    <div class="eyebrow">Contribute</div><h3 style="font-family:var(--f-display);font-size:1.9rem;letter-spacing:-.03em;margin:0 0 8px">Fund a need</h3><p class="form-note" style="margin:0 0 26px">Demo form — no payment is processed. Connect a payment gateway before going live.</p>
    <form data-form data-success="Thank you. This demo form would now hand you to a secure payment page.">
      <label class="field-label" for="donation-amount" style="display:block;font-family:var(--f-mono);font-size:.68rem;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-bottom:10px">Choose an amount</label>
      <div class="amount-grid" id="amount-wrap" role="group" aria-label="Donation amount">
        <button type="button" class="amount-btn" data-amount="500">₹500</button>
        <button type="button" class="amount-btn" data-amount="1000">₹1,000</button>
        <button type="button" class="amount-btn" data-amount="2500">₹2,500</button>
        <button type="button" class="amount-btn" data-amount="5000">₹5,000</button>
      </div>
      <input type="hidden" id="donation-amount" name="amount" value="1000">
      <div class="field" style="margin-top:16px"><label for="custom-amount">Or enter your own amount (₹)</label><input id="custom-amount" type="number" min="1" placeholder="e.g. 750"></div>
      <div class="impact-preview" style="margin-top:22px"><div class="impact-preview__icon">✳</div><div><strong>Your impact</strong><span id="impact-preview-text">Choose an amount to see the difference it makes.</span></div></div>
      <div class="form-grid" style="margin-top:24px">
        <div class="field"><label for="d-name">Your name</label><input id="d-name" name="name" placeholder="Full name" required></div>
        <div class="field"><label for="d-email">Email</label><input id="d-email" type="email" name="email" placeholder="you@example.com" required></div>
        <div class="field field--full"><label for="d-note">A note for us (optional)</label><textarea id="d-note" name="note" placeholder="Tell us what matters to you…"></textarea></div>
      </div>
      <label class="check" style="margin:18px 0"><input type="checkbox" required><span>I understand this is a demo form and that no payment will be taken.</span></label>
      <button class="btn btn--primary btn--block" type="submit">Continue to secure payment ${arrow}</button>
    </form>
  </div>
</div></section>

<section class="section section--paper2"><div class="container split">
  <div class="reveal">${figure(IMG.community, 'People sharing resources around a table', 'Every gift becomes someone’s next step', 'figure--wide')}</div>
  <div class="reveal" style="--d:.1s"><div class="eyebrow">No vague appeals</div><h2 class="section-title">The question we always ask first.</h2><p class="lead">"What do you have that we actually need?" Sometimes it is a stack of books. Sometimes it is a contact at a manufacturing firm. Sometimes it is twenty minutes of your week.</p><p class="lead">If you would rather give time than money, there is a place for you.</p><div class="btn-row" style="margin-top:26px"><a class="btn btn--dark" href="volunteer.html">Volunteer instead ${arrow}</a></div></div>
</div></section>

${ctaBand('A small gift, given by many, becomes a school.', 'That was the model in 1995. It still is today.', '<a class="btn btn--light" href="contact.html">Offer something in kind ' + arrow + '</a>', '<a class="btn btn--ghost" href="impact.html">See the impact</a>')}
</main>`;

/* ---------------------------------------------------------------- volunteer */
const volunteer = `
<main id="main">
${pageHero('Volunteer', 'Show up. <em>That’s the whole secret.</em>', 'The LAN model was built by people who had a little time and a specific skill. There is a place here for yours.', `<div><strong>6</strong><span>Ways to help</span></div><div><strong>1 hour</strong><span>Enough to begin</span></div>`)}

<section class="section section--cream"><div class="container">
  <div class="reveal"><div class="eyebrow">Ways in</div><h2 class="section-title">You don't need a <em>uniform</em>.</h2><p class="section-sub">Pick what you are good at — or what you have always wanted to try.</p></div>
  <div class="grid-3" style="margin-top:46px">
    <div class="role-card reveal"><div class="role-card__top"><span class="role-card__no">01</span><span>✏️</span></div><h3>Teacher friend</h3><p>Spend an hour a week helping a child read, revise or believe in a subject that feels hard.</p></div>
    <div class="role-card reveal"><div class="role-card__top"><span class="role-card__no">02</span><span>🍲</span></div><h3>Kitchen companion</h3><p>Help source, portion or pack nourishing meals and health mixes for the SATWIK women.</p></div>
    <div class="role-card reveal"><div class="role-card__top"><span class="role-card__no">03</span><span>🧵</span></div><h3>Stitch mentor</h3><p>If you know tailoring, patterns or product finishing, your few hours can change an income.</p></div>
    <div class="role-card reveal"><div class="role-card__top"><span class="role-card__no">04</span><span>🤝</span></div><h3>Network builder</h3><p>Know a shop, a manufacturer, a studio or a generous institution? Make one introduction.</p></div>
    <div class="role-card reveal"><div class="role-card__top"><span class="role-card__no">05</span><span>📷</span></div><h3>Storyteller</h3><p>Write, photograph or film a story with consent — so the model can travel further.</p></div>
    <div class="role-card reveal"><div class="role-card__top"><span class="role-card__no">06</span><span>💻</span></div><h3>Tech ally</h3><p>Help with the shop, the site, a spreadsheet or the documentation of thirty years of work.</p></div>
  </div>
</div></section>

<section class="section section--paper2"><div class="container contact-grid">
  <div class="reveal">
    <div class="eyebrow">How it works</div><h2 class="section-title">Three steps, <em>no ceremony</em>.</h2>
    <div class="timeline" style="margin-top:34px">
      <div class="tl-item"><div class="tl-year">Step one</div><h3>Tell us what you have</h3><p>Time, skill, contacts, material — fill the form and be specific or wonderfully vague. Both work.</p></div>
      <div class="tl-item"><div class="tl-year">Step two</div><h3>We find the fit</h3><p>Someone from the network calls, listens, and matches you to a real, live need.</p></div>
      <div class="tl-item"><div class="tl-year">Step three</div><h3>You show up</h3><p>Once, weekly, or for a single afternoon. Consistency is lovely; willingness is enough.</p></div>
    </div>
    ${figure(IMG.volunteer, 'People working together', 'The network in action', 'figure--wide')}
  </div>
  <div class="form-card reveal" style="--d:.1s">
    <div class="eyebrow">Come aboard</div><h3 style="font-family:var(--f-display);font-size:1.9rem;letter-spacing:-.03em;margin:0 0 8px">Volunteer with Neev</h3><p class="form-note" style="margin:0 0 26px">Demo form — submissions are not stored anywhere.</p>
    <form data-form data-success="Welcome aboard. This demo form would now reach our volunteer coordinator.">
      <div class="form-grid">
        <div class="field"><label for="v-name">Your name</label><input id="v-name" name="name" placeholder="Full name" required></div>
        <div class="field"><label for="v-email">Email</label><input id="v-email" type="email" name="email" placeholder="you@example.com" required></div>
        <div class="field"><label for="v-city">City</label><input id="v-city" name="city" placeholder="New Delhi"></div>
        <div class="field"><label for="v-skill">What can you offer?</label><select id="v-skill" name="skill" required><option value="">Choose one…</option><option>Teaching / tutoring</option><option>Cooking / food</option><option>Tailoring / craft</option><option>Networking / partnerships</option><option>Writing / photography / film</option><option>Tech / design</option><option>Something else</option></select></div>
        <div class="field field--full"><label for="v-time">When are you usually free?</label><input id="v-time" name="time" placeholder="e.g. Saturday mornings, weekday evenings"></div>
        <div class="field field--full"><label for="v-note">Anything else we should know?</label><textarea id="v-note" name="note" placeholder="Tell us a little about yourself…"></textarea></div>
      </div>
      <label class="check" style="margin:18px 0"><input type="checkbox" required><span>I am happy for Neev Sahas to contact me about volunteering.</span></label>
      <button class="btn btn--primary btn--block" type="submit">Send my details ${arrow}</button>
    </form>
  </div>
</div></section>

<section class="section section--dark"><div class="container text-center" style="max-width:820px">
  <div class="eyebrow eyebrow--center">Why people stay</div>
  <blockquote style="font-family:var(--f-display);font-size:clamp(1.5rem,3vw,2.3rem);line-height:1.4;letter-spacing:-.03em;margin:0 0 24px">"I came to drop off books. I stayed because a child asked me to come back next week."</blockquote>
  <p style="color:#b9c9be;margin:0">A volunteer's first month*</p>
</div></section>

${ctaBand('The network is only as wide as the people in it.', 'Bring a friend. Bring a skill. Bring nothing but an open afternoon — that counts too.', '<a class="btn btn--light" href="contact.html">Talk to a human ' + arrow + '</a>', '<a class="btn btn--ghost" href="donate.html">Give in kind</a>')}
</main>`;

/* ---------------------------------------------------------------- start a neev */
const start = `
<main id="main">
${pageHero('Start a Neev', 'Start a Neev in <em>your</em> neighbourhood.', 'The most radical thing about SAHAS was that it was never meant to stay one organisation. It was meant to be copied.', `<div><strong>No fee</strong><span>No strings attached</span></div><div><strong>Open</strong><span>Playbook and support</span></div>`)}

<section class="section section--cream"><div class="container split">
  <div class="reveal"><div class="eyebrow">SAHAS 1.0</div><h2 class="section-title">A social franchise with <em>no strings</em>.</h2>
    <p class="lead">The plan is disarmingly simple: document thirty years of the LAN model in text, film and audio — make it free — and then stand beside anyone who wants to try it in their own street.</p>
    <p class="lead">No franchise fee. No branding contract. No reporting to a head office. Just the accumulated experience of what worked, what did not, and a network that answers your calls.</p>
    <p class="lead">SAHAS becomes an umbrella: many small, locally owned Neevs, each solving the problem its own neighbours actually have.</p>
    <div class="btn-row" style="margin-top:28px"><a class="btn btn--dark" href="contact.html">Apply to begin ${arrow}</a></div>
  </div>
  <div class="reveal" style="--d:.1s">${figure(IMG.workshop, 'A group mapping out a plan together', 'Start small. Stay specific.', 'figure--wide')}</div>
</div></section>

<section class="section section--paper2"><div class="container">
  <div class="text-center reveal"><div class="eyebrow eyebrow--center">The path</div><h2 class="section-title">Five steps from <em>idea to action</em>.</h2></div>
  <div class="grid-4 steps steps--five" style="margin-top:58px">
    <div class="step reveal"><div class="step__num">01</div><h3>Notice</h3><p>Walk your street. What is missing — books, meals, skills, income, a safe place to learn?</p></div>
    <div class="step reveal"><div class="step__num">02</div><h3>Map</h3><p>Write down who nearby has a little of what is missing. Shopkeepers, professionals, parents.</p></div>
    <div class="step reveal"><div class="step__num">03</div><h3>Ask small</h3><p>Request a fraction, not a fortune. Twelve boxes. Four taps. One afternoon.</p></div>
    <div class="step reveal"><div class="step__num">04</div><h3>Begin</h3><p>Start with one child, one woman, one table. Let the first result be visible.</p></div>
    <div class="step reveal"><div class="step__num">05</div><h3>Call us</h3><p>We stay available for the life of your initiative — with notes, contacts and hard-won advice.</p></div>
  </div>
</div></section>

<section class="section section--cream"><div class="container split split--top">
  <div class="reveal"><div class="eyebrow">The toolkit</div><h2 class="section-title">What you <em>get</em>.</h2><p class="lead">Everything we can put in your hands, free of cost, so you can avoid the mistakes we already made.</p>
    <ul class="toolkit" style="margin-top:28px"><li>The full LAN model documentation</li><li>Templates for needs mapping and donor conversations</li><li>Programme blueprints from NEEV, SATWIK and SWATI</li><li>Introductions to our resource network where relevant</li><li>Long-term mentoring, not a one-off workshop</li><li>Permission to use the name "Neev" with credit</li></ul>
  </div>
  <div class="form-card reveal" style="--d:.1s">
    <div class="eyebrow">Expression of interest</div><h3 style="font-family:var(--f-display);font-size:1.8rem;letter-spacing:-.03em;margin:0 0 8px">I want to start one</h3><p class="form-note" style="margin:0 0 24px">Demo form — tell us where you would begin.</p>
    <form data-form data-success="Wonderful. This demo form would now reach the franchise support desk.">
      <div class="form-grid">
        <div class="field"><label for="s-name">Your name</label><input id="s-name" name="name" placeholder="Full name" required></div>
        <div class="field"><label for="s-email">Email</label><input id="s-email" type="email" name="email" placeholder="you@example.com" required></div>
        <div class="field"><label for="s-city">Neighbourhood / city</label><input id="s-city" name="city" placeholder="e.g. Saket, New Delhi" required></div>
        <div class="field"><label for="s-focus">First focus</label><select id="s-focus" name="focus" required><option value="">Choose one…</option><option>Children's education</option><option>Women's livelihoods</option><option>Food and kitchens</option><option>Skills and tailoring</option><option>Something else</option></select></div>
        <div class="field field--full"><label for="s-idea">What have you noticed in your neighbourhood?</label><textarea id="s-idea" name="idea" placeholder="Tell us what you see…" required></textarea></div>
      </div>
      <label class="check" style="margin:18px 0"><input type="checkbox" required><span>I understand this model relies on shared resources and community ownership.</span></label>
      <button class="btn btn--primary btn--block" type="submit">Send my interest ${arrow}</button>
    </form>
  </div>
</div></section>

<section class="section section--dark"><div class="container text-center" style="max-width:820px">
  <div class="eyebrow eyebrow--center">SAHAS 2.0</div>
  <blockquote style="font-family:var(--f-display);font-size:clamp(1.5rem,3vw,2.3rem);line-height:1.4;letter-spacing:-.03em;margin:0 0 24px">"Imagine a campus where a dozen such ventures share a kitchen, a workshop, a library — and a single belief that the world is one family."</blockquote>
  <p style="color:#b9c9be;margin:0">The long dream*</p>
</div></section>

${ctaBand('Someone has to go first. Why not here?', 'The model is free. The need is real. The only missing ingredient is a person who cares enough to begin.', '<a class="btn btn--light" href="contact.html">Let’s talk ' + arrow + '</a>', '<a class="btn btn--ghost" href="about.html">Read the story</a>')}
</main>`;

/* ---------------------------------------------------------------- contact */
const contact = `
<main id="main">
${pageHero('Contact', 'Let’s talk <em>possible</em>.', 'A question, a resource, a story, a site visit — the network starts with a conversation.', `<div><strong>New Delhi</strong><span>Home base</span></div><div><strong>+91 98102 69851</strong><span>Phone</span></div>`)}

<section class="section section--cream"><div class="container contact-grid">
  <div class="reveal">
    <div class="eyebrow">Find us</div><h2 class="section-title">Come by, <em>or write</em>.</h2>
    <ul class="contact-list">
      <li><div class="contact-list__icon">📍</div><div><strong>Office</strong><span>4th Floor, Building Number 66, Jyoti Building, Nehru Place, New Delhi – 110019, India</span></div></li>
      <li><div class="contact-list__icon">✉️</div><div><strong>Email</strong><a href="mailto:sahasindia.org@gmail.com">sahasindia.org@gmail.com</a></div></li>
      <li><div class="contact-list__icon">📞</div><div><strong>Phone</strong><a href="tel:+919810269851">+91 98102 69851</a></div></li>
      <li><div class="contact-list__icon">🕊️</div><div><strong>Note</strong><span>Projects currently run from a home verandah. Please call before visiting.</span></div></li>
    </ul>
    <div class="map-card" style="margin-top:34px"><div class="map-card__pin"><strong>Nehru Place, New Delhi</strong><span>Our home base since 1995</span></div></div>
  </div>
  <div class="form-card reveal" style="--d:.1s">
    <div class="eyebrow">Write to us</div><h3 style="font-family:var(--f-display);font-size:1.9rem;letter-spacing:-.03em;margin:0 0 8px">Hello, Neev.</h3><p class="form-note" style="margin:0 0 26px">Demo form — nothing is stored. Use the email above for real correspondence.</p>
    <form data-form data-success="Thank you for writing. This demo form would now deliver your note to our team.">
      <div class="form-grid">
        <div class="field"><label for="c-name">Your name</label><input id="c-name" name="name" placeholder="Full name" required></div>
        <div class="field"><label for="c-email">Email</label><input id="c-email" type="email" name="email" placeholder="you@example.com" required></div>
        <div class="field field--full"><label for="c-subject">What is this about?</label><select id="c-subject" name="subject" required><option value="">Choose one…</option><option>Giving in kind</option><option>Volunteering</option><option>Starting a Neev</option><option>Press / story</option><option>Something else</option></select></div>
        <div class="field field--full"><label for="c-message">Message</label><textarea id="c-message" name="message" placeholder="Tell us what is on your mind…" required></textarea></div>
      </div>
      <label class="check" style="margin:18px 0"><input type="checkbox" required><span>I agree to be contacted about this enquiry.</span></label>
      <button class="btn btn--primary btn--block" type="submit">Send message ${arrow}</button>
    </form>
  </div>
</div></section>

<section class="section section--dark"><div class="container split">
  <div class="reveal"><div class="eyebrow">Follow along</div><h2 class="section-title">The work, <em>as it happens</em>.</h2><p class="lead">We share field notes, needs and small wins on social media. Come say hello.</p><div class="btn-row" style="margin-top:26px"><a class="btn btn--sun" href="https://www.instagram.com/sahas.india/" target="_blank" rel="noopener">Instagram ${arrow}</a><a class="btn btn--ghost" href="https://www.facebook.com/sahasindia.org" target="_blank" rel="noopener">Facebook</a><a class="btn btn--ghost" href="https://www.youtube.com/channel/UCw8GQVFRzeDlKdoBiE333Vg" target="_blank" rel="noopener">YouTube</a></div></div>
  <div class="reveal" style="--d:.1s">${figure(IMG.team, 'The network meeting', 'Conversations are how it all starts', 'figure--wide')}</div>
</div></section>
</main>`;

/* ---------------------------------------------------------------- legal */
const legal = `
<main id="main">
${pageHero('Policies', 'The fine print, <em>plainly</em>.', 'A concept site needs honest policies too. These are starter templates — replace them with your organisation’s reviewed legal text before launch.', `<div><strong>4</strong><span>Policies</span></div><div><strong>Demo</strong><span>Template content</span></div>`)}

<section class="section section--cream"><div class="container" style="max-width:900px">
  <div class="accordion reveal">
    <div class="acc-item open"><button class="acc-trigger" aria-expanded="true"><span class="acc-trigger__left"><span class="acc-trigger__idx">01</span><h3>Privacy policy</h3></span><span class="acc-icon" aria-hidden="true" style="position:relative"></span></button><div class="acc-panel"><div class="acc-panel__inner"><div><p>We collect only what you choose to share through forms on this concept site: your name, email, and any message you write. Nothing is stored or transmitted to a server — the forms are demonstrations only.</p><p>When this site is connected to real systems, we will explain exactly what is collected, why, how long it is kept, and who can access it. We will never sell personal information.</p></div><ul><li>Forms are currently demo-only</li><li>No analytics or tracking cookies are used</li><li>Fonts and images load from third-party CDNs</li></ul></div></div></div>
    <div class="acc-item"><button class="acc-trigger" aria-expanded="false"><span class="acc-trigger__left"><span class="acc-trigger__idx">02</span><h3>Terms of use</h3></span><span class="acc-icon" aria-hidden="true" style="position:relative"></span></button><div class="acc-panel"><div class="acc-panel__inner"><div><p>This website is a concept and design demonstration for Neev Sahas, a SAHAS India initiative. Text, figures and stories marked with an asterisk are illustrative and must be verified before publication.</p><p>Photography is used as placeholder imagery under the source platform's licence and should be replaced with consented images from your own community.</p></div><ul><li>Do not reproduce unverified claims as fact</li><li>Obtain consent before publishing stories or portraits</li><li>Link back with credit if you adapt the concept</li></ul></div></div></div>
    <div class="acc-item"><button class="acc-trigger" aria-expanded="false"><span class="acc-trigger__left"><span class="acc-trigger__idx">03</span><h3>Refund & donation policy</h3></span><span class="acc-icon" aria-hidden="true" style="position:relative"></span></button><div class="acc-panel"><div class="acc-panel__inner"><div><p>No payments are processed on this concept site. When a real payment gateway is connected, donations will be tied to a named need and recorded in a public ledger.</p><p>Requests for correction or refund of a mistaken contribution will be handled directly and promptly, with a written acknowledgement.</p></div><ul><li>Every amount tied to a specific need</li><li>A written receipt for every contribution</li><li>Refund requests answered within 7 working days*</li></ul></div></div></div>
    <div class="acc-item"><button class="acc-trigger" aria-expanded="false"><span class="acc-trigger__left"><span class="acc-trigger__idx">04</span><h3>Shipping & in-kind goods</h3></span><span class="acc-icon" aria-hidden="true" style="position:relative"></span></button><div class="acc-panel"><div class="acc-panel__inner"><div><p>In-kind contributions are coordinated directly with the network — we tell you what is needed, and you tell us what you can give. There is no checkout or shipping process on this concept site.</p><p>Where physical products from SATWIK or SWATI are sold online, shipping, packaging and delivery terms will be stated clearly on the product page.</p></div><ul><li>Needs confirmed before you give</li><li>Drop-off and pickup coordinated locally</li><li>Product shipping terms shown at checkout*</li></ul></div></div></div>
  </div>
</div></section>

${ctaBand('Questions deserve real answers.', 'If something on this site is unclear, write to us. Clarity is part of the work.', '<a class="btn btn--light" href="contact.html">Contact us ' + arrow + '</a>')}
</main>`;

/* ---------------------------------------------------------------- gallery */
const galleryCategories = ['all', ...Array.from(new Set(manifest.map(m => m.category)))];
const realCount = manifest.filter(m => m.local.startsWith('assets/img/sahas')).length;

const galleryItems = manifest.map((m, i) => `<figure class="gallery-item reveal" style="--d:${(i % 3) * 0.06}s" data-category="${esc(m.category)}">
  <button class="gallery-item__btn" type="button" data-image="${esc(m.local)}" data-title="${esc(m.title)}" data-desc="${esc(m.description)}" data-credit="${esc(m.credit)}" data-license="${esc(m.license)}" data-source="${esc(m.source)}" aria-label="View ${esc(m.title)}">
    <img src="${esc(m.local)}" alt="${esc(m.title)}" loading="lazy" data-fallback>
    <span class="gallery-item__over"><span>${esc(m.title)}</span><small>${esc(m.category)}</small></span>
  </button>
</figure>`).join('');

const gallery = `
<main id="main">
${pageHero('Gallery', 'An image library for <em>Neev</em>.', `${manifest.length} real images from SAHAS India's own website and published interview — including the NEEV emblem. Click any image for its caption and source.`, `<div><strong>${manifest.length}</strong><span>Real images</span></div><div><strong>${galleryCategories.length - 1}</strong><span>Themes</span></div>`)}

<section class="section section--cream"><div class="container">
  <div class="reveal" style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:34px">
    ${galleryCategories.map(c => `<button class="chip${c === 'all' ? ' active' : ''}" data-gallery-filter="${esc(c)}">${esc(c === 'all' ? 'All images' : c)}</button>`).join('')}
  </div>
  <div class="gallery-grid">${galleryItems}</div>
</div></section>

<section class="section section--dark"><div class="container split">
  <div class="reveal"><div class="eyebrow">About this library</div><h2 class="section-title">Every image has a <em>story</em>.</h2><p class="lead">These photographs come from SAHAS India's own website and a published interview. They are the real faces, rooms and products behind NEEV, SATWIK and SWATI — no stock photography anywhere on this site.</p><p class="lead">A few archive images arrived without captions. If you know what they show, add the real title and names in the manifest and the gallery will update on the next build.</p><div class="btn-row" style="margin-top:26px"><a class="btn btn--sun" href="assets/img/CREDITS.md">Read the credits ${arrow}</a></div></div>
  <div class="reveal" style="--d:.1s"><div class="quote-card"><blockquote>"The most powerful image on this site will be one you take yourself, with permission, next week."</blockquote><cite><span class="dot"></span> A note to the team</cite></div></div>
</div></section>

${ctaBand('Need something specific?', 'Tell us what the story needs — a classroom, a kitchen, a workshop, a portrait — and we will help you source or make it.', '<a class="btn btn--light" href="contact.html">Request an image ' + arrow + '</a>', '<a class="btn btn--ghost" href="stories.html">See the stories</a>')}

<dialog id="gallery-dialog" aria-labelledby="gallery-dialog-title"><div class="gallery-dialog__inner">
  <button class="dialog-close gallery-dialog__close" aria-label="Close image">×</button>
  <img id="gallery-dialog-img" src="" alt="">
  <div class="gallery-dialog__meta">
    <h2 id="gallery-dialog-title"></h2>
    <p id="gallery-dialog-desc"></p>
    <p class="credit">Credit / licence: <span id="gallery-dialog-credit"></span></p>
    <p class="credit">Source: <a id="gallery-dialog-source" href="#" target="_blank" rel="noopener">View original ↗</a></p>
  </div>
</div></dialog>
</main>`;

/* ---------------------------------------------------------------- write */
const pages = [
  ['index.html', 'Home — roots of change, wings of courage', 'Neev is a SAHAS India initiative built on shared resources, dignity and self-reliance. Explore our programs, impact and stories.', home],
  ['about.html', 'Our story', 'How Sunita Palita founded SAHAS India in 1995 and built a neighbourhood network of sharing, dignity and self-reliance.', about],
  ['programs.html', 'Our programs', 'NEEV, SATWIK and SWATI — three grassroots programs in education, kitchens and tailoring that grew from one shared idea.', programs],
  ['impact.html', 'Our impact', 'Documented outcomes, a sample open ledger and the human stories behind three decades of grassroots work.', impact],
  ['stories.html', 'Field notes', 'Illustrative stories from the neighbourhood — education, livelihoods, community and everyday courage.', stories],
  ['gallery.html', 'Image library', 'Twenty-four local images: real SAHAS archive photography plus curated placeholders, with captions and credits.', gallery],
  ['donate.html', 'Give in kind or fund a need', 'Two ways to join the Neev network: donate resources in kind, or pool a small contribution for a specific need.', donate],
  ['volunteer.html', 'Volunteer', 'Six ways to give your time and skill to a neighbourhood network — from teaching to storytelling to tech.', volunteer],
  ['start-a-neev.html', 'Start a Neev', 'The social franchise model: a free playbook and lifelong support to start your own Neev, with no strings attached.', start],
  ['contact.html', 'Contact', 'Find the Neev Sahas office in Nehru Place, New Delhi, and get in touch by phone, email or message.', contact],
  ['legal.html', 'Policies', 'Starter privacy, terms, refund and in-kind goods policies for the Neev concept website.', legal]
];

pages.forEach(([file, title, desc, body]) => {
  fs.writeFileSync(path.join(OUT, file), shell(title, desc, body), 'utf8');
  console.log('wrote ' + file);
});
console.log('Done — ' + pages.length + ' pages generated.');
