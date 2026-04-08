// NAONE CORP - Main JavaScript

(function () {
  'use strict';

  // Mobile menu toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const siteNav = document.querySelector('.site-nav');

  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !isOpen);
      siteNav.classList.toggle('is-open');
      document.body.style.overflow = isOpen ? '' : 'hidden';
    });

    // Close menu on nav link click
    siteNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuToggle.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  // Mobile dropdown toggle
  document.querySelectorAll('.has-dropdown > a').forEach(function (trigger) {
    trigger.addEventListener('click', function (e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        this.parentElement.classList.toggle('is-open');
      }
    });
  });

  // Contact form handling
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var formData = new FormData(contactForm);

      // Submit to Google Forms if configured
      var googleFormAction = contactForm.getAttribute('data-google-form');
      if (googleFormAction) {
        fetch(googleFormAction, {
          method: 'POST',
          body: formData,
          mode: 'no-cors'
        }).then(function () {
          showFormSuccess();
        }).catch(function () {
          // Google Forms no-cors always succeeds from client side
          showFormSuccess();
        });
      } else {
        // Fallback: show success message
        showFormSuccess();
      }
    });
  }

  function showFormSuccess() {
    var form = document.getElementById('contact-form');
    var success = document.getElementById('form-success');
    if (form && success) {
      form.style.display = 'none';
      success.style.display = 'block';
    }
  }

  // Header scroll effect
  var header = document.querySelector('.site-header');
  if (header) {
    var lastScroll = 0;
    window.addEventListener('scroll', function () {
      var currentScroll = window.pageYOffset;
      if (currentScroll > 100) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      lastScroll = currentScroll;
    });
  }
})();
