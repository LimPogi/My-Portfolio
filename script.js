(function () {
  "use strict";

  const root = document.documentElement;

  /* ---------- Theme toggle ---------- */
  const toggle = document.getElementById("themeToggle");

  function showTheme(theme) {
    const isDark = theme === "dark";
    root.setAttribute("data-bs-theme", theme);
    toggle.querySelector("i").className = isDark ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
    toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  }

  showTheme(root.getAttribute("data-bs-theme"));

  toggle.addEventListener("click", function () {
    const next = root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    showTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) { /* storage blocked */ }
  });

  /* ---------- Highlight the section being read ---------- */
  const links = document.querySelectorAll("#navbar .nav-link");
  const sections = Array.from(links, (link) => document.querySelector(link.getAttribute("href")));
  let queued = false;

  function updateNav() {
    queued = false;
    const atBottom = window.innerHeight + window.scrollY >= root.scrollHeight - 2;
    let current = null;

    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= window.innerHeight * 0.35) current = section;
    });
    if (atBottom) current = sections[sections.length - 1];

    links.forEach(function (link) {
      const active = current !== null && link.getAttribute("href") === "#" + current.id;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  window.addEventListener("scroll", function () {
    if (!queued) {
      queued = true;
      requestAnimationFrame(updateNav);
    }
  }, { passive: true });
  updateNav();

  /* ---------- Close the mobile menu after choosing a link ---------- */
  const menu = document.getElementById("navbar");

  links.forEach(function (link) {
    link.addEventListener("click", function () {
      if (menu.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  /* ---------- Copy email ---------- */
  const status = document.getElementById("copyStatus");

  document.getElementById("copyEmail").addEventListener("click", async function () {
    try {
      await navigator.clipboard.writeText("cirolimjoco@gmail.com");
      status.textContent = "Email copied.";
    } catch (e) {
      status.textContent = "Couldn't copy. Select the address above and copy it.";
    }
  });

  document.getElementById("currentYear").textContent = new Date().getFullYear();
})();
