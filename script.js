// ============================================================
// TYPEWRITER EFFECT
// ============================================================
const texts = ['Frontend Developer', 'UI/UX Enthusiast', 'Creative Coder', 'Web Designer'];
let textIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById('typed-text');

function typeWriter() {
  const current = texts[textIdx];
  if (!deleting) {
    typedEl.textContent = current.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeWriter, 1600);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      textIdx = (textIdx + 1) % texts.length;
    }
  }
  setTimeout(typeWriter, deleting ? 60 : 90);
}
typeWriter();

// ============================================================
// HAMBURGER MENU
// ============================================================
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu when a nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ============================================================
// NAVBAR SCROLL STYLE + ACTIVE LINK
// ============================================================
const navbar   = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  // Scrolled class
  navbar.classList.toggle('scrolled', window.scrollY > 20);

  // Scroll-to-top button
  const scrollBtn = document.getElementById('scrollTop');
  scrollBtn.classList.toggle('visible', window.scrollY > 400);

  // Active nav highlight
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  navItems.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === '#' + current) a.classList.add('active');
  });
});

// ============================================================
// SCROLL REVEAL
// ============================================================
const revealEls = document.querySelectorAll('.scroll-reveal');
const observer  = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger cards in grid
      const delay = entry.target.closest('.projects-grid, .services-grid')
        ? [...entry.target.parentElement.children].indexOf(entry.target) * 100
        : 0;
      setTimeout(() => entry.target.classList.add('revealed'), delay);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// ============================================================
// PROJECT MODAL
// ============================================================
function openProjectModal() {
  document.getElementById('modalOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

function addProject() {
  const title   = document.getElementById('projTitle').value.trim();
  const tag     = document.getElementById('projTag').value.trim();
  const desc    = document.getElementById('projDesc').value.trim();
  const github  = document.getElementById('projGithub').value.trim();
  const live    = document.getElementById('projLive').value.trim();
  const icon    = document.getElementById('projIcon').value;

  if (!title) { alert('Please enter a project title!'); return; }

  const card = document.createElement('div');
  card.className = 'project-card';
  card.innerHTML = `
    <div class="project-img">
      <div class="project-placeholder"><i class="${icon}"></i></div>
    </div>
    <div class="project-info">
      <span class="project-tag">${tag || 'Project'}</span>
      <h3>${title}</h3>
      <p>${desc || 'No description provided.'}</p>
      <div class="project-links">
        ${github ? `<a href="${github}" target="_blank" class="proj-btn"><i class="fa-brands fa-github"></i> Code</a>` : ''}
        ${live   ? `<a href="${live}"   target="_blank" class="proj-btn live"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live</a>` : ''}
      </div>
    </div>`;

  // Insert before "Add" card
  const addCard = document.getElementById('addProjectCard');
  addCard.parentElement.insertBefore(card, addCard);

  // Animate in
  requestAnimationFrame(() => {
    card.classList.add('scroll-reveal');
    requestAnimationFrame(() => card.classList.add('revealed'));
  });

  // Reset form
  ['projTitle','projTag','projDesc','projGithub','projLive'].forEach(id => document.getElementById(id).value = '');
  closeProjectModal();
}

// Close modal on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeProjectModal();
});