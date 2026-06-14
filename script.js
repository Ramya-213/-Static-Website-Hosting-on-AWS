/**
 * PROJECT 1: Static Website - JavaScript
 * CodTech Cloud Computing Internship
 * 
 * Features:
 * - Smooth scroll navigation
 * - Scroll-triggered fade-in animations
 * - Active nav link highlighting
 */

// ---- Smooth Scroll for nav links ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- Scroll Fade-In Animation ----
// Uses IntersectionObserver to animate elements into view
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

// Observe all cards and steps
document.querySelectorAll('.card, .step').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// ---- Add fade-in CSS dynamically ----
const style = document.createElement('style');
style.textContent = `
  .fade-in { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .fade-in.visible { opacity: 1; transform: translateY(0); }
`;
document.head.appendChild(style);

// ---- Active Nav Link on Scroll ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--accent)' : '';
  });
});

console.log('✅ Project 1: Static Website Hosting loaded successfully');
console.log('🌐 Hosted on: AWS S3 + CloudFront CDN');