/**
 * Python Programming Study Hub — Shared JavaScript
 * Theme toggle, mobile navigation, smooth scroll helpers
 * Made By Alfred Ramzy (Alfredo)
 */
(function () {
  'use strict';

  const THEME_KEY = 'edu-theme';

  /* ===== Theme Toggle ===== */
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.textContent = theme === 'dark' ? '☀️' : '🌙';
      btn.setAttribute('aria-label', theme === 'dark' ? 'وضع فاتح' : 'وضع داكن');
    });
  }

  const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
  setTheme(savedTheme);

  document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme');
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  });

  /* ===== Home Mobile Nav ===== */
  var homeToggle = document.getElementById('homeNavToggle');
  var homeLinks = document.querySelector('.home-nav__links');

  if (homeToggle && homeLinks) {
    homeToggle.addEventListener('click', function () {
      var isOpen = homeLinks.classList.toggle('open');
      homeToggle.setAttribute('aria-expanded', isOpen);
    });

    homeLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        homeLinks.classList.remove('open');
        homeToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ===== Smooth scroll for anchor links on home page ===== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ===== Intersection observer for card animations ===== */
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.lecture-card, .feature-card').forEach(function (el) {
      observer.observe(el);
    });
  }
})();
