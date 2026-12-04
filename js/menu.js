/* Menu principal: hambúrguer no telemóvel e submenu «Setores». Sem dependências. */
(function () {
  "use strict";
  function iniciar() {
    var toggle = document.getElementById("menu-toggle");
    var nav = document.getElementById("menu-principal");
    var topo = document.querySelector("header.topo");
    if (!toggle || !nav || !topo) return;

    function abrirMenu(abrir) {
      topo.classList.toggle("menu-aberto", abrir);
      toggle.setAttribute("aria-expanded", abrir ? "true" : "false");
      toggle.setAttribute("aria-label", abrir ? "Fechar o menu" : "Abrir o menu");
    }
    toggle.addEventListener("click", function () {
      abrirMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    var sub = nav.querySelector(".sub-btn");
    function abrirSub(abrir) {
      if (!sub) return;
      sub.setAttribute("aria-expanded", abrir ? "true" : "false");
      sub.parentNode.classList.toggle("sub-aberto", abrir);
    }
    if (sub) {
      sub.addEventListener("click", function (e) {
        e.stopPropagation();
        abrirSub(sub.getAttribute("aria-expanded") !== "true");
      });
      document.addEventListener("click", function (e) {
        if (!sub.parentNode.contains(e.target)) abrirSub(false);
      });
      sub.parentNode.addEventListener("focusout", function (e) {
        if (e.relatedTarget && !sub.parentNode.contains(e.relatedTarget)) abrirSub(false);
      });
    }
    nav.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("a")) { abrirMenu(false); abrirSub(false); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var subAberto = sub && sub.getAttribute("aria-expanded") === "true";
      var menuAberto = toggle.getAttribute("aria-expanded") === "true";
      if (subAberto) { abrirSub(false); sub.focus(); }
      else if (menuAberto) { abrirMenu(false); toggle.focus(); }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 896) abrirMenu(false);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
