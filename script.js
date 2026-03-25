// ===== Progress Bar =====
const progressBar = document.getElementById('progressBar');
const readingBadge = document.getElementById('readingBadge');
const readingTimeEl = document.getElementById('readingTime');
const nav = document.getElementById('nav');

function updateProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = Math.min((scrollTop / docHeight) * 100, 100);
  progressBar.style.width = progress + '%';

  // Update reading time estimate
  const remaining = Math.max(1, Math.ceil((1 - progress / 100) * 8));
  if (progress > 2 && progress < 98) {
    readingTimeEl.textContent = `~${remaining} min left`;
    readingBadge.classList.add('visible');
  } else if (progress >= 98) {
    readingTimeEl.textContent = 'Done!';
    readingBadge.classList.add('visible');
  } else {
    readingBadge.classList.remove('visible');
  }

  // Nav visibility
  if (scrollTop > window.innerHeight * 0.5) {
    nav.classList.add('visible', 'scrolled');
  } else {
    nav.classList.remove('visible', 'scrolled');
  }
}

// ===== Scroll Animations (Intersection Observer) =====
function setupAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  document.querySelectorAll('.fade-up').forEach((el) => {
    observer.observe(el);
  });
}

// ===== Smooth Scroll for Nav Links =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== Init =====
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('load', () => {
  updateProgress();
  setupAnimations();
});
