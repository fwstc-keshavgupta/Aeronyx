document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const yearEl = document.getElementById("year");
  const contactForm = document.getElementById("contactForm");
  const serviceSelect = document.getElementById("service");
  const formStatus = document.getElementById("formStatus");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Sticky navbar shadow on scroll
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 12);
  });

  // Mobile menu toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Pre-select division/vertical when clicking an inquiry CTA
  document.querySelectorAll(".inquire-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const service = btn.getAttribute("data-service");
      if (service && serviceSelect) {
        serviceSelect.value = service;
      }
    });
  });

  // Scroll reveal animations
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  // Contact form handling
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim();
      const service = serviceSelect.value;
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !service || !message) {
        formStatus.textContent = "Please fill in all required fields.";
        formStatus.className = "form-status error";
        return;
      }

      formStatus.textContent = `Thank you, ${name}. Your inquiry for ${service} has been received.`;
      formStatus.className = "form-status success";
      contactForm.reset();
    });
  }
});
