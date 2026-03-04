/* ============================================================
   script.js — HDPE Landing Page Interactive Functionality
   ============================================================ */

/* ---- Sticky Announcement Header ---- */
const stickyHeader = document.getElementById('sticky-header');
const mainNav      = document.getElementById('main-nav');

function updateSticky() {
  const scrollY = window.scrollY;
  const heroH   = document.querySelector('.hero').offsetHeight;

  if (scrollY > heroH) {
    stickyHeader.classList.add('visible');
    mainNav.classList.add('pushed');
  } else {
    stickyHeader.classList.remove('visible');
    mainNav.classList.remove('pushed');
  }
}
window.addEventListener('scroll', updateSticky, { passive: true });


/* ---- Mobile Hamburger Menu ---- */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
}


/* ---- Image Carousel ---- */
const slides = [
  'HDPE Pressure Pipe — PE100 Grade',
  'HDPE Coil — 200m Roll',
  'Electrofusion Fittings',
  'Field Installation — Butt Fusion',
  'Manufacturing Floor — Quality Control'
];

const colors = [
  'linear-gradient(135deg,#1a2a40,#253d6b)',
  'linear-gradient(135deg,#1e3a2f,#2d5a45)',
  'linear-gradient(135deg,#3a2d1a,#5a4a2d)',
  'linear-gradient(135deg,#2d1a3a,#4a2d5a)',
  'linear-gradient(135deg,#1a1a3a,#2d2d5a)'
];

let currentSlide = 0;

function setSlide(idx) {
  currentSlide = idx;

  const carouselImg = document.getElementById('carouselImg');
  const zoomImg     = document.getElementById('zoomImg');

  carouselImg.textContent    = slides[idx];
  carouselImg.style.background = colors[idx];
  zoomImg.textContent        = slides[idx];
  zoomImg.style.background   = colors[idx];

  document.querySelectorAll('.carousel-thumb').forEach((thumb, i) => {
    thumb.classList.toggle('active', i === idx);
  });
}

function carouselNext() {
  setSlide((currentSlide + 1) % slides.length);
}

function carouselPrev() {
  setSlide((currentSlide - 1 + slides.length) % slides.length);
}

/* Auto-play every 4 seconds */
setInterval(carouselNext, 4000);

/* Zoom lens on hover */
const carouselMain = document.getElementById('carouselMain');
const zoomLens     = document.getElementById('zoomLens');

carouselMain.addEventListener('mousemove', (e) => {
  const rect = carouselMain.getBoundingClientRect();
  const x    = e.clientX - rect.left;
  const y    = e.clientY - rect.top;

  zoomLens.style.left    = x + 'px';
  zoomLens.style.top     = y + 'px';
  zoomLens.style.display = 'block';

  const pctX = x / rect.width;
  const pctY = y / rect.height;
  const zImg = document.getElementById('zoomImg');
  zImg.style.left = (-pctX * 200) + '%';
  zImg.style.top  = (-pctY * 200) + '%';
});

carouselMain.addEventListener('mouseleave', () => {
  zoomLens.style.display = 'none';
});


/* ---- FAQ Accordion ---- */
function toggleFaq(btn) {
  const item   = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');

  /* Close all items first */
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

  /* Open clicked item only if it was closed */
  if (!isOpen) item.classList.add('open');
}


/* ---- Manufacturing Process Tabs ---- */
const mfgData = {
  extrusion: {
    title: 'High-Grade Raw Material &amp; Extrusion',
    desc: 'We source only virgin-grade PE100 and PE80 resin from certified global suppliers, ensuring consistent MFI and density. Continuous extrusion lines operate at ±0.1mm dimensional tolerance.',
    bullets: [
      'PE100 grade resin with consistent MFI ≤ 0.3 g/10min',
      'UV stabilized carbon black at 2.5% loading',
      'Batch traceability from resin to finished product',
      'Incoming material QC by certified lab technicians'
    ]
  },
  testing: {
    title: 'Rigorous In-Line &amp; Offline Testing',
    desc: 'Every pipe undergoes dimensional verification, hydrostatic pressure testing, and visual inspection before leaving the production floor. Third-party lab testing supports batch certification.',
    bullets: [
      'Hydrostatic strength test at 20°C per ISO 1167',
      'OD and wall thickness verified by laser gauges',
      '100% visual inspection for surface defects',
      'Full batch test certificates provided on request'
    ]
  },
  finishing: {
    title: 'Cutting, Marking &amp; Finishing',
    desc: 'Precision cutting and printing ensures every pipe is clearly labelled with diameter, SDR, pressure class, and batch code. Coiling is performed by servo-controlled winders for tight, uniform rolls.',
    bullets: [
      'Laser inkjet marking for permanent identification',
      'Clean-cut ends for perfect fusion joints',
      'Servo-controlled coiling with constant tension',
      'Protective end caps for shipping'
    ]
  },
  dispatch: {
    title: 'Packaging, Warehousing &amp; Dispatch',
    desc: 'Modern warehouses across 8 regional hubs ensure rapid dispatch. GPS-tracked logistics partners ensure on-time delivery with real-time shipment monitoring for every order.',
    bullets: [
      '8 regional warehouses across India',
      'GPS-tracked delivery fleet',
      'Real-time shipment tracking portal',
      'Dedicated key-account managers for bulk buyers'
    ]
  }
};

function setMfgTab(btn, key) {
  document.querySelectorAll('.mfg-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');

  const data = mfgData[key];
  document.getElementById('mfgTitle').innerHTML  = data.title;
  document.getElementById('mfgDesc').textContent  = data.desc;

  const bulletsEl = document.getElementById('mfgBullets');
  bulletsEl.innerHTML = data.bullets
    .map(text => `<div class="mfg-bullet">${text}</div>`)
    .join('');
}


/* ---- Modal Open / Close ---- */
function openModal(id) {
  document.getElementById('modal-' + id).classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById('modal-' + id).classList.remove('active');
  document.body.style.overflow = '';
}

/* Close modal when clicking the backdrop */
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
});

/* Close modals on Escape key */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(overlay => {
      overlay.classList.remove('active');
    });
    document.body.style.overflow = '';
  }
});


/* ---- Datasheet Modal — Enable submit only with valid email ---- */
const dsEmail  = document.getElementById('ds-email');
const dsSubmit = document.getElementById('ds-submit');

dsEmail.addEventListener('input', () => {
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dsEmail.value);
  dsSubmit.disabled      = !valid;
  dsSubmit.style.opacity = valid ? '1'       : '0.5';
  dsSubmit.style.cursor  = valid ? 'pointer' : 'not-allowed';
});

function handleDatasheet() {
  alert('Thank you! The catalogue has been sent to ' + dsEmail.value);
  closeModal('datasheet');

  /* Reset field and button state */
  dsEmail.value          = '';
  dsSubmit.disabled      = true;
  dsSubmit.style.opacity = '0.5';
  dsSubmit.style.cursor  = 'not-allowed';
}
