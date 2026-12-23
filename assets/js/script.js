"use strict";

const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");
if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener("click", () => {
    const active = sidebar.classList.toggle("active");
    sidebarBtn.setAttribute("aria-expanded", String(active));
  });
}

const navLinks = [...document.querySelectorAll("[data-nav-link]")];
const pages = [...document.querySelectorAll("[data-page]")];
const hero = document.querySelector(".hero-section");
let currentPage = "about";

function animatePage(page) {
  page.classList.remove("page-enter");
  void page.offsetWidth;
  page.classList.add("page-enter");
}

function showPage(target, source = "nav") {
  const pageName = String(target || "").toLowerCase().trim();
  const nextPage = pages.find((page) => page.dataset.page === pageName);
  if (!nextPage) return;

  const changed = currentPage !== pageName;
  currentPage = pageName;

  pages.forEach((page) => {
    const active = page === nextPage;
    page.classList.toggle("active", active);
    if (active) animatePage(page);
  });
  navLinks.forEach((link) => link.classList.toggle("active", link.dataset.target === pageName));

  // Reveal the content with a small scroll only when the user is still on the hero.
  // Once the user is inside the content area, switching tabs never moves the page.
  if (hero) {
    const heroBottom = hero.getBoundingClientRect().bottom + window.scrollY;
    const heroIsOnScreen = window.scrollY < heroBottom - 120;

    if (source === "hero" || (source === "nav" && heroIsOnScreen)) {
      requestAnimationFrame(() => {
        const targetTop = hero.getBoundingClientRect().bottom + window.scrollY - 72;
        window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
      });
    }
  }
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => showPage(link.dataset.target, "nav"));
});

document.querySelectorAll("[data-page-target]").forEach((button) => {
  button.addEventListener("click", () => showPage(button.dataset.pageTarget, "hero"));
});

// Typewriter effect for the surname on first load.
const typingName = document.querySelector("[data-typing]");
if (typingName && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const text = typingName.dataset.typing || "";
  let i = 0;
  const type = () => {
    typingName.textContent = text.slice(0, i);
    if (i < text.length) {
      i += 1;
      setTimeout(type, 105);
    }
  };
  setTimeout(type, 450);
} else if (typingName) {
  typingName.textContent = typingName.dataset.typing || "";
}

const form = document.querySelector("[data-form]");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const name = form.elements.fullname.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:Bmekhattabi@gmail.com?subject=${subject}&body=${body}`;
  });
}
