/* =========================================================
   PREMIUM PORTFOLIO JAVASCRIPT
   Modern • Smooth • Responsive
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  initLoader();
  initNavbar();
  initMobileMenu();
  initScrollProgress();
  initTypingEffect();
  initThemeToggle();
  initActiveLinks();
  initContactForm();
  initYear();

});

/* =========================================================
   LOADER
   ========================================================= */

function initLoader() {

  const loader = document.getElementById("loader");

  if (!loader) return;

  window.addEventListener("load", () => {

    setTimeout(() => {

      loader.style.opacity = "0";
      loader.style.visibility = "hidden";

    }, 500);

  });

}

/* =========================================================
   NAVBAR SCROLL EFFECT
   ========================================================= */

function initNavbar() {

  const navbar = document.getElementById("navbar");

  if (!navbar) return;

  window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

      navbar.classList.add("scrolled");

    } else {

      navbar.classList.remove("scrolled");

    }

  });

}

/* =========================================================
   MOBILE MENU
   ========================================================= */

function initMobileMenu() {

  const hamburger = document.querySelector(".hamburger");
  const mobileNav = document.querySelector(".mobile-nav");

  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener("click", () => {

    hamburger.classList.toggle("active");
    mobileNav.classList.toggle("active");

  });

  document.querySelectorAll(".mobile-nav a").forEach(link => {

    link.addEventListener("click", () => {

      hamburger.classList.remove("active");
      mobileNav.classList.remove("active");

    });

  });

}

/* =========================================================
   SCROLL PROGRESS BAR
   ========================================================= */

function initScrollProgress() {

  const progressBar = document.getElementById("progress-bar");

  if (!progressBar) return;

  window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = (scrollTop / docHeight) * 100;

    progressBar.style.width = progress + "%";

  });

}

/* =========================================================
   TYPING EFFECT
   ========================================================= */

function initTypingEffect() {

  const text = document.getElementById("typed-text");

  if (!text) return;

  const words = [
    "Frontend Developer",
    "Web Designer",
    "Android Developer",
    "Creative Coder"
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function type() {

    const currentWord = words[wordIndex];

    if (deleting) {

      text.textContent =
        currentWord.substring(0, charIndex - 1);

      charIndex--;

    } else {

      text.textContent =
        currentWord.substring(0, charIndex + 1);

      charIndex++;

    }

    let speed = deleting ? 60 : 100;

    if (!deleting && charIndex === currentWord.length) {

      speed = 1200;
      deleting = true;

    }

    if (deleting && charIndex === 0) {

      deleting = false;

      wordIndex =
        (wordIndex + 1) % words.length;

      speed = 400;

    }

    setTimeout(type, speed);

  }

  type();

}

/* =========================================================
   THEME TOGGLE
   ========================================================= */

function initThemeToggle() {

  const toggle = document.getElementById("theme-toggle");
  const icon = document.getElementById("theme-icon");

  if (!toggle) return;

  const savedTheme =
    localStorage.getItem("portfolio-theme");

  if (savedTheme === "dark") {

    document.documentElement.setAttribute(
      "data-theme",
      "dark"
    );

    if (icon) icon.textContent = "☀️";

  } else {

    document.documentElement.setAttribute(
      "data-theme",
      "light"
    );

    if (icon) icon.textContent = "🌙";

  }

  toggle.addEventListener("click", () => {

    const html = document.documentElement;

    if (html.getAttribute("data-theme") === "dark") {

      html.setAttribute("data-theme", "light");

      localStorage.setItem(
        "portfolio-theme",
        "light"
      );

      if (icon) icon.textContent = "🌙";

    } else {

      html.setAttribute("data-theme", "dark");

      localStorage.setItem(
        "portfolio-theme",
        "dark"
      );

      if (icon) icon.textContent = "☀️";

    }

  });

}

/* =========================================================
   ACTIVE NAV LINKS
   ========================================================= */

function initActiveLinks() {

  const sections = document.querySelectorAll("section[id]");
  const links = document.querySelectorAll(
    ".nav-links a, .mobile-nav a"
  );

  window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

      const top = section.offsetTop - 200;
      const height = section.clientHeight;

      if (
        pageYOffset >= top &&
        pageYOffset < top + height
      ) {

        current = section.getAttribute("id");

      }

    });

    links.forEach(link => {

      link.classList.remove("active");

      if (
        link.getAttribute("href") === `#${current}`
      ) {

        link.classList.add("active");

      }

    });

  });

}


const EMAILJS_PUBLIC_KEY = "Yubxwklif_vPLgjkB";
const EMAILJS_SERVICE_ID = "service_ngpe0cv";
const EMAILJS_TEMPLATE_ID = "template_ar29c0c";

function initContactForm() {

  const form = document.getElementById("contact-form");

  if (!form) return;

  // Initialize EmailJS once
  if (window.emailjs && EMAILJS_PUBLIC_KEY) {
    try { emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY }); }
    catch (e) { console.warn("EmailJS init failed:", e); }
  }

  form.addEventListener("submit", async function(e) {

    e.preventDefault();

    // Prevent empty submissions
    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !subject || !message) {
      showNotification("Please fill in all fields ❌");
      return;
    }

    if (!window.emailjs) {
      showNotification("Email service not loaded ❌");
      return;
    }

    const btn = form.querySelector("button[type=submit]");
    const originalText = btn ? btn.textContent : "";
    if (btn) { btn.disabled = true; btn.textContent = "Sending..."; }

    try {

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { name, email, subject, message }
      );

      showNotification("Message Sent Successfully 💜");
      form.reset();

    } catch (error) {

      showNotification("Failed to send message ❌");

      console.log(error);

    }

    if (btn) { btn.disabled = false; btn.textContent = originalText; }

  });

}

/* =========================================================
   CUSTOM NOTIFICATION
   ========================================================= */

function showNotification(message) {

  const oldToast =
    document.querySelector(".toast");

  if (oldToast) {
    oldToast.remove();
  }

  const toast =
    document.createElement("div");

  toast.className = "toast";

  toast.innerText = message;

  document.body.appendChild(toast);

  setTimeout(() => {

    toast.classList.add("show-toast");

  }, 100);

  setTimeout(() => {

    toast.classList.remove("show-toast");

    setTimeout(() => {

      toast.remove();

    }, 400);

  }, 3000);

}

/* =========================================================
   YEAR AUTO UPDATE
   ========================================================= */

function initYear() {

  const year = document.getElementById("year");

  if (year) {

    year.textContent =
      new Date().getFullYear();

  }

}