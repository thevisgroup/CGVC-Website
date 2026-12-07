// Menu behaviour for _layouts/conference.html
(function () {
  var toggle = document.querySelector(".cv-bar__toggle");
  var menu = document.getElementById("cv-menu");
  var drops = Array.prototype.slice.call(document.querySelectorAll(".cv-drop"));

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Close" : "Menu";
    });
  }

  // Only one dropdown open at a time
  drops.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (d.open) drops.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  function closeAll() { drops.forEach(function (d) { d.open = false; }); }

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".cv-drop")) closeAll();
    if (e.target.closest(".cv-drop__panel a") && menu) {
      menu.classList.remove("is-open");
      if (toggle) { toggle.setAttribute("aria-expanded", "false"); toggle.textContent = "Menu"; }
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      var openDrop = drops.filter(function (d) { return d.open; })[0];
      closeAll();
      if (openDrop) openDrop.querySelector("summary").focus();
    }
  });

  // Open external links in a new tab (matches the rest of the site)
  Array.prototype.forEach.call(document.querySelectorAll("a[href]"), function (a) {
    if (a.hostname && a.hostname !== location.hostname) {
      a.target = "_blank";
      a.rel = "noopener";
    }
  });
})();
