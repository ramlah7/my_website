document.addEventListener('DOMContentLoaded', () => {

    /* -------------------------------------------------------------------------- */
    /*                               LIGHTBOX LOGIC                               */
    /* -------------------------------------------------------------------------- */

    // 1. Create the Modal Overlay if it doesn't exist
    // Requirements: position: fixed, z-index: 10000, background: rgba(0,0,0,0.9), backdrop-filter: blur(8px)
    let lightbox = document.getElementById('lightbox-modal');
    if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.id = 'lightbox-modal';
        lightbox.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            z-index: 10000;
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            display: none;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;

        // Inner HTML for Image and Close Button
        lightbox.innerHTML = `
            <div style="position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;">
                <span id="glb-close" style="position: absolute; top: 30px; right: 30px; color: #fff; font-size: 40px; cursor: pointer; user-select: none; z-index: 10001;">&times;</span>
                <img id="glb-img" src="" style="max-width: 90%; max-height: 90%; object-fit: contain; cursor: zoom-out; border-radius: 4px; box-shadow: 0 0 30px rgba(0,0,0,0.5);">
            </div>
        `;
        document.body.appendChild(lightbox);
    }

    const lightboxImg = document.getElementById('glb-img');
    const closeBtn = document.getElementById('glb-close');

    // 2. Global Event Listener for Image Clicks
    document.addEventListener('click', (e) => {
        // Check if the clicked element is an IMG tag
        if (e.target.tagName === 'IMG' && e.target.id !== 'glb-img') {
            e.preventDefault();
            e.stopPropagation();

            // Set source and show modal
            lightboxImg.src = e.target.src;
            lightboxImg.alt = e.target.alt || 'Enlarged Image';

            lightbox.style.display = 'flex';
            // Slight delay to allow display:flex to apply before opacity transition
            setTimeout(() => {
                lightbox.style.opacity = '1';
            }, 10);
            document.body.style.overflow = 'hidden';
        }

        // Close event logic (if clicking overlay or close button)
        if (e.target.id === 'lightbox-modal' || e.target.id === 'glb-close' || e.target.id === 'glb-img') {
            closeLightbox();
        }
    });

    function closeLightbox() {
        lightbox.style.opacity = '0';
        setTimeout(() => {
            lightbox.style.display = 'none';
            document.body.style.overflow = '';
        }, 300);
    }

    // Keyboard Close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
    });

    /* -------------------------------------------------------------------------- */
    /*                             OTHER UI LOGIC                                 */
    /* -------------------------------------------------------------------------- */

    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTopButton = document.querySelector('.back-to-top');

    function updateActiveNavLink() {
        const scrollPosition = window.scrollY + 200;
        let current = '';

        sections.forEach(section => {
            if (scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.clientHeight) {
                current = section.getAttribute('id');
            }
        });

        if (current) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').includes(current)) {
                    link.classList.add('active');
                }
            });
        }

        if (backToTopButton) {
            if (window.scrollY > 300) {
                backToTopButton.classList.add('visible');
            } else {
                backToTopButton.classList.remove('visible');
            }
        }
    }

    window.addEventListener('scroll', updateActiveNavLink);

    if (backToTopButton) {
        backToTopButton.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});

/* ===== Interactive portfolio layer v2 ===== */
(function () {
  if (window.__ramlahPortfolioInteractive) return;
  window.__ramlahPortfolioInteractive = true;
  var body = document.body;
  if (!document.getElementById('cursor-aura')) {
    var aura = document.createElement('div'); aura.id = 'cursor-aura'; aura.className = 'cursor-aura';
    var dot = document.createElement('div'); dot.id = 'cursor-dot'; dot.className = 'cursor-dot';
    var progress = document.createElement('div'); progress.id = 'scroll-progress';
    body.appendChild(aura); body.appendChild(dot); body.appendChild(progress);
    var x = innerWidth / 2, y = innerHeight / 2, ax = x, ay = y;
    function tick() { ax += (x - ax) * .16; ay += (y - ay) * .16; aura.style.transform = 'translate3d(' + ax + 'px,' + ay + 'px,0) translate(-50%,-50%)'; dot.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) translate(-50%,-50%)'; requestAnimationFrame(tick); }
    document.addEventListener('pointermove', function (e) { x = e.clientX; y = e.clientY; aura.style.opacity = '1'; dot.style.opacity = '1'; body.classList.add('cursor-ready'); document.documentElement.style.setProperty('--mx', (x / innerWidth * 100) + '%'); document.documentElement.style.setProperty('--my', (y / innerHeight * 100) + '%'); }, { passive: true });
    document.addEventListener('pointerover', function (e) { if (e.target.closest && e.target.closest('a,button,.project-section,.experience-card,.badge-card,img')) body.classList.add('cursor-hover'); }, { passive: true });
    document.addEventListener('pointerout', function (e) { if (e.target.closest && e.target.closest('a,button,.project-section,.experience-card,.badge-card,img')) body.classList.remove('cursor-hover'); }, { passive: true });
    function scrollBar() { var max = document.documentElement.scrollHeight - innerHeight; progress.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%'; }
    addEventListener('scroll', scrollBar, { passive: true }); scrollBar(); tick();
  }
  var items = document.querySelectorAll('header, .section, .project-section, .experience-card, .badge-card, .research-card, .extra-card');
  items.forEach(function (item, index) { item.classList.add('reveal-item'); item.style.setProperty('--reveal-delay', Math.min(index * .035, .45) + 's'); });
  if ('IntersectionObserver' in window) { var observer = new IntersectionObserver(function (entries) { entries.forEach(function (entry) { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }); }, { threshold: .08 }); items.forEach(function (item) { observer.observe(item); }); } else { items.forEach(function (item) { item.classList.add('is-visible'); }); }
  document.querySelectorAll('.project-section, .experience-card, .research-card, .extra-card, .badge-card').forEach(function (card) { card.addEventListener('pointermove', function (e) { var r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height; card.style.setProperty('--tilt-x', ((.5 - py) * 4).toFixed(2) + 'deg'); card.style.setProperty('--tilt-y', ((px - .5) * 4).toFixed(2) + 'deg'); card.style.setProperty('--card-x', (px * 100) + '%'); card.style.setProperty('--card-y', (py * 100) + '%'); card.classList.add('is-tilting'); }, { passive: true }); card.addEventListener('pointerleave', function () { card.classList.remove('is-tilting'); }); });
  var title = document.querySelector('.header-info h1');
  if (title && !document.querySelector('.hero-typing')) { var line = document.createElement('p'); line.className = 'hero-typing'; title.insertAdjacentElement('afterend', line); var words = ['AI / DEEP LEARNING / RESEARCH', 'COMPUTER VISION / RAG / TRUSTWORTHY AI', 'BUILDING SYSTEMS THAT EXPLAIN THEMSELVES']; var wi = 0, ci = 0, deleting = false; function type() { var word = words[wi]; line.textContent = word.slice(0, ci) + (ci % 2 ? '▌' : ''); if (!deleting && ci < word.length) { ci++; setTimeout(type, 62); } else if (!deleting) { deleting = true; setTimeout(type, 1450); } else if (ci > 0) { ci--; setTimeout(type, 26); } else { deleting = false; wi = (wi + 1) % words.length; setTimeout(type, 380); } } type(); }
  var root = document.querySelector('#projects');
  if (root && !root.querySelector('.project-filter')) { var cards = Array.prototype.slice.call(root.querySelectorAll('.project-section')); cards.forEach(function (card) { var id = (card.id || '').toLowerCase(), text = card.textContent.toLowerCase(); card.dataset.category = id.indexOf('vlaudit') >= 0 || id.indexOf('cnorm') >= 0 ? 'research' : (text.indexOf('computer vision') >= 0 || text.indexOf('neural network') >= 0 || text.indexOf('spoofing') >= 0 || text.indexOf('face') >= 0 || text.indexOf('gesture') >= 0 ? 'ai' : 'systems'); }); var filters = document.createElement('div'); filters.className = 'project-filter'; [['all','Everything'],['research','Research'],['ai','AI / ML'],['systems','Software & systems']].forEach(function (item, index) { var b = document.createElement('button'); b.type = 'button'; b.dataset.filter = item[0]; b.textContent = item[1]; if (!index) b.classList.add('is-active'); filters.appendChild(b); }); root.insertBefore(filters, cards[0]); filters.addEventListener('click', function (e) { var button = e.target.closest('button'); if (!button) return; filters.querySelectorAll('button').forEach(function (b) { b.classList.toggle('is-active', b === button); }); var selected = button.dataset.filter; cards.forEach(function (card) { card.classList.toggle('is-filtered', selected !== 'all' && card.dataset.category !== selected); }); }); }
})();


/* Safe reveal fallback: content must remain visible even if an observer is unavailable. */
setTimeout(function () {
  document.querySelectorAll('.reveal-item').forEach(function (item) { item.classList.add('is-visible'); });
}, 120);


/* ===== Shell theme content + interaction layer ===== */
(function () {
  if (document.documentElement.dataset.shellEnhancement === '1') return;
  document.documentElement.dataset.shellEnhancement = '1';
  var body = document.body;
  var path = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  body.classList.add('shell-theme');

  function first(selector) { return document.querySelector(selector); }
  function all(selector) { return Array.prototype.slice.call(document.querySelectorAll(selector)); }
  function addOnce(id, parent, html, position) {
    if (document.getElementById(id) || !parent) return;
    var wrapper = document.createElement('div');
    wrapper.id = id;
    wrapper.innerHTML = html;
    if (position === 'before') parent.parentNode.insertBefore(wrapper.firstElementChild, parent);
    else parent.appendChild(wrapper.firstElementChild);
  }

  /* A small command-style utility row keeps the page memorable without hurting clarity. */
  var nav = first('nav, .nav-links, .navigation');
  if (nav && !first('.theme-toggle')) {
    var toggle = document.createElement('button');
    toggle.className = 'theme-toggle';
    toggle.type = 'button';
    toggle.textContent = 'shell:interactive';
    toggle.setAttribute('aria-label', 'Toggle quiet portfolio theme');
    nav.appendChild(toggle);
    toggle.addEventListener('click', function () {
      var quiet = body.getAttribute('data-mode') === 'quiet';
      body.setAttribute('data-mode', quiet ? 'shell' : 'quiet');
      toggle.textContent = quiet ? 'shell:interactive' : 'shell:quiet';
    });
  }

  if (path === 'index.html' || path === '') {
    var hero = first('.header-info, .hero-content, .hero, header');
    if (hero && !first('.command-hud')) {
      var hud = document.createElement('div');
      hud.className = 'command-hud';
      hud.innerHTML = '<span><b>focus</b> trustworthy AI</span><span><b>stack</b> Python · PyTorch · FastAPI</span><span><b>next</b> Master’s → PhD</span>';
      hero.appendChild(hud);
    }
    var main = first('main');
    if (main && !document.getElementById('research-profile-strip')) {
      var strip = document.createElement('section');
      strip.id = 'research-profile-strip';
      strip.className = 'section research-strip';
      strip.innerHTML = '<p class="eyebrow">PROFILE SIGNALS // QUICK READ</p><h2>Research-minded. Systems-capable. Community-oriented.</h2><p>I am building a foundation in deep learning, neural networks, computer vision, RAG and trustworthy AI while continuing to strengthen the theory behind the systems I implement.</p><div class="cards-grid"><article class="extra-card"><p class="project-meta">02</p><h3>Ongoing research tracks</h3><p>VLAudit and C-NORM-RAG are active research-led projects. Both are in progress and not yet published.</p></article><article class="extra-card"><p class="project-meta">2027</p><h3>BS Computer Science</h3><p>COMSATS University Islamabad, Wah Campus · expected July 2027 · current CGPA 3.34/4.00.</p></article><article class="extra-card"><p class="project-meta">4× reported</p><h3>Efficient deployment</h3><p>OmniCap internship work explored faster local Whisper inference using ONNX, CTranslate2 and INT8 quantisation.</p></article></div>';
      insertionParent.insertBefore(strip, profileHeading || insertionParent.firstElementChild);
    }
  }

  if (path === 'experience.html') {
    var experienceMain = first('main') || first('.main-content') || body;
    var internship = '<section id="rafenthic-internship" class="experience-card internship-card"><p class="project-meta">AI/ML INTERNSHIP · JULY–SEPTEMBER 2026</p><h3>Rafenthic (Private) Limited — OmniCap</h3><p>Worked in a project-based AI team on OmniCap, an automated captioning and multilingual speech pipeline for video platforms. My work connected model experimentation with a practical FastAPI service and browser-facing caption delivery.</p><ul><li>Studied Whisper baselines and worked with non-native speech data, including the practical problems caused by accents, code-switching and noisy audio.</li><li>Contributed to an audio-to-text and translation workflow and the mechanism that overlays context-aware captions inside the user interface.</li><li>Explored deployment optimisation with ONNX, CTranslate2 and INT8 quantisation; the project record reports approximately 4× faster inference with less than 2% reported accuracy degradation.</li><li>University supervisor: Ma’am Maha Rasheed. The internship project remains a strong bridge between my software-engineering background and current interest in efficient deep learning systems.</li></ul><div class="tech-stack"><span>Whisper</span><span>PyTorch</span><span>FastAPI</span><span>ONNX</span><span>CTranslate2</span><span>INT8</span></div><p><a class="button" href="projects.html#omnicap">See OmniCap in selected work →</a></p></section>';
    if (!document.getElementById('rafenthic-internship')) {
      var existing = first('.experience-card, .internship-card');
      if (existing && existing.parentNode) existing.parentNode.insertBefore(document.createRange().createContextualFragment(internship), existing);
      else experienceMain.insertAdjacentHTML('beforeend', internship);
    }
    if (!document.getElementById('research-practice-note')) {
      experienceMain.insertAdjacentHTML('beforeend', '<section id="research-practice-note" class="section"><p class="eyebrow">RESEARCH PRACTICE</p><h2>From literature review to reproducible systems</h2><p>Alongside coursework and internships, I have conducted literature reviews for both VLAudit and C-NORM-RAG, translating papers into requirements, evaluation questions, data contracts and implementation plans.</p></section>');
    }
  }

  if (path === 'projects.html') {
    var projectRoot = first('main') || first('#projects') || body;
    var anchor = all('h2, h1').find(function (h) { return /research direction/i.test(h.textContent); });
    if (false && !document.getElementById('portfolio-archive')) {
      var archive = document.createElement('section');
      archive.id = 'portfolio-archive';
      archive.className = 'section';
      archive.innerHTML = '<p class="eyebrow">PROJECT ARCHIVE // EARLIER BUILDS RETAINED</p><h2>More systems I have built</h2><p>These earlier builds remain part of my portfolio because they show the range behind my current research direction: security, interfaces, web systems, hardware and applied problem solving.</p><div class="cards-grid"><article class="extra-card"><p class="project-meta">SECURITY / PROTOTYPE</p><h3>RedactedVault</h3><p>Security-focused prototype exploring protected storage, encryption and biometric verification workflows.</p><div class="tech-stack"><span>Security</span><span>Encryption</span><span>OpenCV</span></div></article><article class="extra-card"><p class="project-meta">VOICE SECURITY / ARCHIVE</p><h3>VoiceShieldAI</h3><p>Audio-security build exploring spoof detection and protection against cloned speech. Visual evidence from the project archive is retained below.</p><div class="project-images"><img src="projects/VoiceShieldAI/voiceshield1.png" alt="VoiceShieldAI evidence 1"><img src="projects/VoiceShieldAI/voiceshield2.png" alt="VoiceShieldAI evidence 2"><img src="projects/VoiceShieldAI/voiceshield3.png" alt="VoiceShieldAI evidence 3"></div></article><article class="extra-card"><p class="project-meta">HCI / INTERFACE DESIGN</p><h3>Library Management System</h3><p>Interface and usability project built around library workflows, user journeys and screen-level interaction design.</p><div class="tech-stack"><span>HCI</span><span>Figma</span><span>User flows</span></div></article><article class="extra-card"><p class="project-meta">WEB APPLICATION</p><h3>Live News</h3><p>Earlier web-development build retained as evidence of my progression from application construction toward AI and research systems.</p><div class="tech-stack"><span>Web</span><span>APIs</span><span>UI</span></div></article><article class="extra-card"><p class="project-meta">EMBEDDED / IOT</p><h3>Night Light Bulb</h3><p>Hardware-oriented build retained from my earlier project archive, reflecting hands-on experimentation beyond software-only work.</p><div class="tech-stack"><span>Embedded</span><span>Physical computing</span></div></article></div>';
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(archive, anchor.parentNode);
      else projectRoot.appendChild(archive);
    }
    var cards = all('article, .project-section, .extra-card'); var omni = cards.find(function (card) { return /OmniCap/i.test(card.textContent); }); if (omni && !omni.id) omni.id = 'omnicap';
    cards.forEach(function (card) {
      if (card.dataset.shellBound) return;
      card.dataset.shellBound = '1';
      card.addEventListener('pointermove', function (e) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', ((e.clientX - rect.left) / rect.width * 100) + '%');
        card.style.setProperty('--spot-y', ((e.clientY - rect.top) / rect.height * 100) + '%');
      }, { passive: true });
    });
    var inClass = cards.find(function (card) { return /InClass Alert/i.test(card.textContent); });
    if (inClass && !inClass.querySelector('.project-images')) {
      inClass.insertAdjacentHTML('beforeend', '<div class="project-images"><img src="projects/InClassAlert/1.png" alt="InClass Alert evidence 1"><img src="projects/InClassAlert/2.png" alt="InClass Alert evidence 2"></div>');
    }
  }

  /* Cursor spotlight and a restrained keyboard interaction. */
  document.addEventListener('pointermove', function (event) {
    document.documentElement.style.setProperty('--spot-x', event.clientX + 'px');
    document.documentElement.style.setProperty('--spot-y', event.clientY + 'px');
  }, { passive: true });
  document.addEventListener('keydown', function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      var contact = document.querySelector('a[href*="contact.html"]');
      if (contact) contact.focus();
    }
  });
})();


/* Late DOM patch: the original pages use a compact legacy structure, so add the profile strip after the full document exists. */
window.addEventListener('load', function () {
  var pageName = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (pageName === 'index.html' || pageName === '') {
    var heading = Array.prototype.slice.call(document.querySelectorAll('h2')).find(function (h) { return /profile summary/i.test(h.textContent); });
    if (heading && !document.getElementById('research-profile-strip')) {
      var strip = document.createElement('section');
      strip.id = 'research-profile-strip';
      strip.className = 'section research-strip';
      strip.innerHTML = '<p class="eyebrow">PROFILE SIGNALS // QUICK READ</p><h2>Research-minded. Systems-capable. Community-oriented.</h2><p>I am building a foundation in deep learning, neural networks, computer vision, RAG and trustworthy AI while continuing to strengthen the theory behind the systems I implement.</p><div class="cards-grid"><article class="extra-card"><p class="project-meta">02</p><h3>Ongoing research tracks</h3><p>VLAudit and C-NORM-RAG are active research-led projects. Both are in progress and not yet published.</p></article><article class="extra-card"><p class="project-meta">2027</p><h3>BS Computer Science</h3><p>COMSATS University Islamabad, Wah Campus · expected July 2027 · current CGPA 3.34/4.00.</p></article><article class="extra-card"><p class="project-meta">4× reported</p><h3>Efficient deployment</h3><p>OmniCap internship work explored faster local Whisper inference using ONNX, CTranslate2 and INT8 quantisation.</p></article></div>';
      heading.parentNode.insertBefore(strip, heading);
    }
  }
});


/* ===== Gallery navigation layer ===== */
(function () {
  var galleryImages = [];
  var galleryIndex = 0;

  function getGroup(img) {
    var group = img.closest('.slideshow, .gallery, .image-gallery, .project-gallery, .credentials-grid, .extra-grid');
    if (!group) return [img];
    return Array.from(group.querySelectorAll('img'));
  }

  function ensureControls() {
    var modal = document.getElementById('lightbox-modal');
    if (!modal || document.getElementById('glb-prev')) return;
    var frame = modal.firstElementChild;
    var prev = document.createElement('button');
    prev.id = 'glb-prev';
    prev.type = 'button';
    prev.setAttribute('aria-label', 'Previous image');
    prev.innerHTML = '&#10094;';
    var next = document.createElement('button');
    next.id = 'glb-next';
    next.type = 'button';
    next.setAttribute('aria-label', 'Next image');
    next.innerHTML = '&#10095;';
    frame.appendChild(prev);
    frame.appendChild(next);
  }

  function updateImage() {
    var modal = document.getElementById('lightbox-modal');
    var image = document.getElementById('glb-img');
    var prev = document.getElementById('glb-prev');
    var next = document.getElementById('glb-next');
    if (!modal || !image || !galleryImages.length) return;
    var source = galleryImages[galleryIndex];
    image.src = source.src;
    image.alt = source.alt || 'Portfolio image';
    if (prev) prev.hidden = galleryImages.length < 2;
    if (next) next.hidden = galleryImages.length < 2;
  }

  function move(delta) {
    if (galleryImages.length < 2) return;
    galleryIndex = (galleryIndex + delta + galleryImages.length) % galleryImages.length;
    updateImage();
  }

  document.addEventListener('click', function (event) {
    var image = event.target;
    if (image && image.tagName === 'IMG' && image.id !== 'glb-img') {
      galleryImages = getGroup(image);
      galleryIndex = galleryImages.indexOf(image);
      if (galleryIndex < 0) galleryIndex = 0;
      ensureControls();
      updateImage();
    }
    if (image && image.id === 'glb-prev') move(-1);
    if (image && image.id === 'glb-next') move(1);
  });

  document.addEventListener('keydown', function (event) {
    var modal = document.getElementById('lightbox-modal');
    if (!modal || modal.style.display !== 'flex') return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
  });
})();
