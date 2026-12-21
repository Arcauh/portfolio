/* Portfolio — Alexandre Barniaudy : interactions */
(function () {
  "use strict";

  /* ---------- Menu burger ---------- */
  var burger = document.querySelector(".burger");
  var menu = document.getElementById("mobile-menu");
  var closeBtn = menu ? menu.querySelector(".menu-close") : null;

  function openMenu() {
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    burger.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
    if (closeBtn) closeBtn.focus();
  }

  function closeMenu() {
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    burger.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
    burger.focus();
  }

  if (burger && menu) {
    burger.addEventListener("click", openMenu);
    if (closeBtn) closeBtn.addEventListener("click", closeMenu);
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { document.body.classList.remove("menu-open"); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) closeMenu();
    });
    // Si on repasse en version PC, on referme le menu
    window.matchMedia("(min-width: 861px)").addEventListener("change", function (mq) {
      if (mq.matches && menu.classList.contains("is-open")) closeMenu();
    });
  }

  /* ---------- Bouton « < retour » ---------- */
  document.querySelectorAll("[data-back]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var sameSite = document.referrer && new URL(document.referrer).origin === location.origin;
      if (sameSite && history.length > 1) history.back();
      else location.href = btn.getAttribute("data-back");
    });
  });

  /* ---------- Images manquantes → placeholder jaune ---------- */
  function markMissing(img) {
    var box = img.closest("[data-media]") || img.parentElement;
    box.classList.add("is-missing");
    box.setAttribute("data-missing", img.getAttribute("alt") || "Image à venir");
  }

  document.querySelectorAll("[data-media] img").forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) markMissing(img);
    else img.addEventListener("error", function () { markMissing(img); });
  });

  /* ---------- Apparition au scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Année du footer ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
