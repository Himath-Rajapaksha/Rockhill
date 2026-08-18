/* ================================================================
   Rockhill Reception Hall — main interactions
   ================================================================ */

(function () {
  "use strict";

  /* ---------- Header scroll state ---------- */
  const header = document.getElementById("site-header");

  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");

  function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  toggle.addEventListener("click", function () {
    setMenu(!nav.classList.contains("open"));
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });

  window.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setMenu(false);
    }
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------- Form validation helpers ---------- */
  function setFieldError(field, message) {
    const errorBox = document.querySelector(
      '[data-error-for="' + field.id + '"]'
    );
    if (message) {
      field.classList.add("invalid");
      if (errorBox) errorBox.textContent = message;
    } else {
      field.classList.remove("invalid");
      if (errorBox) errorBox.textContent = "";
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validateField(field) {
    const value = field.value.trim();

    if (field.required && value === "") {
      setFieldError(field, "This field is required.");
      return false;
    }
    if (field.type === "email" && value !== "" && !isValidEmail(value)) {
      setFieldError(field, "Please enter a valid email address.");
      return false;
    }
    setFieldError(field, "");
    return true;
  }

  /* ---------- Contact form ---------- */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm) {
    const fields = contactForm.querySelectorAll("input, select, textarea");

    fields.forEach(function (field) {
      field.addEventListener("blur", function () {
        validateField(field);
      });
      field.addEventListener("input", function () {
        if (field.classList.contains("invalid")) {
          validateField(field);
        }
      });
      field.addEventListener("change", function () {
        if (field.classList.contains("invalid")) {
          validateField(field);
        }
      });
    });

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      let firstInvalid = null;
      fields.forEach(function (field) {
        if (!validateField(field) && !firstInvalid) {
          firstInvalid = field;
        }
      });

      if (firstInvalid) {
        formStatus.textContent = "Please fill in the highlighted fields.";
        formStatus.className = "form-status error";
        firstInvalid.focus();
        return;
      }

      const button = contactForm.querySelector('button[type="submit"]');
      const original = button.textContent;
      button.disabled = true;
      button.textContent = "Sending...";

      /* ------------------------------------------------------------
         TODO: wire this to a form backend / email service.
         For now the submission is simulated client-side.
         ------------------------------------------------------------ */
      const payload = Object.fromEntries(new FormData(contactForm).entries());

      setTimeout(function () {
        button.disabled = false;
        button.textContent = original;
        formStatus.className = "form-status success";
        formStatus.textContent =
          "Thank you! Your request is on its way \u2014 we'll be in touch within one business day.";
        contactForm.reset();
      }, 900);

      console.info("Inquiry payload (demo only):", payload);
    });
  }

  /* ---------- Package link prefills the inquiry form ---------- */
  const eventType = document.getElementById("event-type");

  document.querySelectorAll(".package-link").forEach(function (link) {
    link.addEventListener("click", function () {
      const value = link.getAttribute("data-package");
      if (eventType && value) {
        eventType.value = value;
      }
    });
  });

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
