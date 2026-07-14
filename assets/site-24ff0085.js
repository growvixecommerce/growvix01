// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), index * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
reveals.forEach((reveal) => observer.observe(reveal));

// Mobile menu toggle
function toggleMenu() {
  const links = document.querySelector('.nav-links');
  const cta = document.querySelector('.nav-cta');
  if (links.style.display === 'flex') {
    links.style.display = '';
    cta.style.display = '';
  } else {
    links.style.cssText = 'display:flex;flex-direction:column;position:fixed;top:72px;left:0;right:0;background:#111;padding:24px 5vw;gap:20px;border-bottom:1px solid rgba(255,255,255,0.08);z-index:99';
    cta.style.cssText = 'display:inline-block;margin:0 5vw 24px;position:fixed;top:calc(72px + 180px);left:0;z-index:99';
  }
}

// Form submit
function handleSubmit() {
  const button = document.querySelector('.submit-btn');
  button.textContent = '✓ Message Sent! We will reach out within 24 hours.';
  button.style.background = '#1a7a4a';
  button.disabled = true;
}

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      document.querySelector('.nav-links').style.cssText = '';
      document.querySelector('.nav-cta').style.cssText = '';
    }
  });
});
