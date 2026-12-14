/**
 * For Alina — Romantic Website
 * Password gate, chapter navigation, particles, transitions
 */

(function () {
  "use strict";

  const PASSWORD = "0807";
  const TOTAL_CHAPTERS = 9; // 0–8

  // DOM
  const passwordScreen = document.getElementById("password-screen");
  const passwordForm = document.getElementById("password-form");
  const passwordInput = document.getElementById("password-input");
  const passwordError = document.getElementById("password-error");
  const app = document.getElementById("app");
  const chapters = document.querySelectorAll(".chapter");
  const navDots = document.getElementById("nav-dots");
  const navHome = document.getElementById("nav-home");
  const particlesEl = document.getElementById("particles");

  let currentChapter = 0;
  let isTransitioning = false;

  // ---------- Password ----------
  passwordForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const value = passwordInput.value.trim();

    if (value === PASSWORD) {
      passwordError.hidden = true;
      unlockSite();
    } else {
      passwordError.hidden = false;
      passwordInput.value = "";
      passwordInput.focus();
    }
  });

  function unlockSite() {
    passwordScreen.classList.add("hidden");
    app.hidden = false;
    app.classList.add("reveal");
    buildNavDots();
    createParticles();
    goToChapter(0, true);
    // Focus management
    setTimeout(function () {
      const firstBtn = document.querySelector('.chapter[data-chapter="0"] .btn');
      if (firstBtn) firstBtn.focus();
    }, 600);
  }

  // ---------- Navigation Dots ----------
  function buildNavDots() {
    navDots.innerHTML = "";
    for (let i = 0; i < TOTAL_CHAPTERS; i++) {
      const dot = document.createElement("button");
      dot.className = "nav-dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", "Go to chapter " + i);
      dot.dataset.goto = String(i);
      dot.addEventListener("click", function () {
        goToChapter(i);
      });
      navDots.appendChild(dot);
    }
  }

  function updateDots(index) {
    const dots = navDots.querySelectorAll(".nav-dot");
    dots.forEach(function (dot, i) {
      dot.classList.toggle("active", i === index);
    });
  }

  // ---------- Chapter Navigation ----------
  function goToChapter(index, instant) {
    if (isTransitioning && !instant) return;
    if (index < 0 || index >= TOTAL_CHAPTERS) return;
    if (index === currentChapter && !instant) return;

    isTransitioning = true;

    const prev = document.querySelector(".chapter.active");
    const next = document.querySelector('.chapter[data-chapter="' + index + '"]');

    if (!next) {
      isTransitioning = false;
      return;
    }

    if (prev && prev !== next) {
      prev.classList.remove("active");
    }

    // Scroll chapter to top
    next.scrollTop = 0;

    next.classList.add("active");
    currentChapter = index;
    updateDots(index);

    // Use View Transitions API when available
    if (document.startViewTransition && !instant && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      try {
        document.startViewTransition(function () {
          // state already updated
        });
      } catch (_) {
        // fallback already applied via CSS
      }
    }

    const duration = instant ? 50 : 580;
    setTimeout(function () {
      isTransitioning = false;
    }, duration);
  }

  // Delegate all data-goto buttons
  document.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-goto]");
    if (!btn) return;
    const target = parseInt(btn.dataset.goto, 10);
    if (!isNaN(target)) {
      goToChapter(target);
    }
  });

  navHome.addEventListener("click", function () {
    goToChapter(0);
  });

  // Keyboard support
  document.addEventListener("keydown", function (e) {
    if (app.hidden) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      goToChapter(Math.min(currentChapter + 1, TOTAL_CHAPTERS - 1));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      goToChapter(Math.max(currentChapter - 1, 0));
    }
  });

  // ---------- Particles ----------
  function createParticles() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const count = window.innerWidth < 600 ? 12 : 22;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "particle";
      p.style.left = Math.random() * 100 + "%";
      p.style.width = p.style.height = 2 + Math.random() * 4 + "px";
      p.style.animationDuration = 12 + Math.random() * 18 + "s";
      p.style.animationDelay = Math.random() * 12 + "s";
      p.style.opacity = 0.15 + Math.random() * 0.3;
      particlesEl.appendChild(p);
    }
  }

  // ---------- Init ----------
  // Ensure password input is focused on load
  if (passwordInput) {
    passwordInput.focus();
  }

  // Prevent form resubmit on back
  if (window.history && window.history.replaceState) {
    window.history.replaceState(null, "", window.location.href);
  }
})();
