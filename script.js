const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Restore saved theme when available.
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  root.setAttribute("data-theme", savedTheme);
}

function updateThemeIcon() {
  const currentTheme = root.getAttribute("data-theme") || "dark";
  themeToggle.textContent = currentTheme === "dark" ? "☀" : "☾";
}

updateThemeIcon();

themeToggle.addEventListener("click", () => {
  const currentTheme = root.getAttribute("data-theme") || "dark";
  const nextTheme = currentTheme === "dark" ? "light" : "dark";

  root.setAttribute("data-theme", nextTheme);
  localStorage.setItem("portfolio-theme", nextTheme);
  updateThemeIcon();
});

// Mobile menu toggle.
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navLinks.classList.toggle("show");
});

// Close mobile menu after selecting a link.
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Animate sections when they enter the viewport.
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");

        // Fill skill progress bars only after section is visible.
        if (entry.target.id === "skills") {
          document.querySelectorAll(".progress span").forEach((bar) => {
            bar.style.width = bar.style.getPropertyValue("--value") || "0";
          });
        }
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealElements.forEach((element) => revealObserver.observe(element));

// Update footer year dynamically.
document.getElementById("year").textContent = new Date().getFullYear();
