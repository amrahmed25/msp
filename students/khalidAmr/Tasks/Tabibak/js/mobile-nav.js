(function () {
  "use strict";
  const navs = document.querySelectorAll("body > nav");
  if (!navs.length) return;

  const inPages = /\/pages\//.test(window.location.pathname);
  const homeHref = inPages ? "../index.html" : "index.html";
  const specialtiesHref = inPages ? "../index.html#specialties" : "#specialties";
  const loggedIn = sessionStorage.getItem("tabibakLoggedIn") === "true";
  const loginHref = loggedIn ? (inPages ? "profile.html" : "pages/profile.html") : (inPages ? "login.html" : "pages/login.html");
  const loginLabel = loggedIn ? "👤 البروفايل" : "تسجيل الدخول";

  navs.forEach(function (nav, index) {
    if (nav.dataset.mobileNavReady === "true") return;
    nav.dataset.mobileNavReady = "true";
    nav.classList.add("tabibak-mobile-nav");

    let row = nav.querySelector(".flex.items-center.justify-between");
    if (!row) {
      row = nav.querySelector("div.flex");
    }
    if (!row) return;
    row.classList.add("mobile-nav-row");

    const button = document.createElement("button");
    button.type = "button";
    button.className = "mobile-nav-toggle";
    button.setAttribute("aria-label", "فتح قائمة التنقل");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", "tabibak-mobile-menu-" + index);
    button.innerHTML = '<span aria-hidden="true">☰</span>';

    // Put the menu button into the navbar row without replacing existing elements.
    row.appendChild(button);

    const panel = document.createElement("div");
    panel.className = "mobile-nav-panel";
    panel.id = "tabibak-mobile-menu-" + index;
    panel.innerHTML = `
      <a href="${homeHref}">الرئيسية</a>
      <a href="${specialtiesHref}">التخصصات</a>
      <a href="${inPages ? "doctors.html" : "pages/doctors.html"}">الأطباء</a>
      <a href="${inPages ? "about.html" : "pages/about.html"}">عن Tabibak</a>
      <a href="${inPages ? "contact.html" : "pages/contact.html"}">تواصل معنا</a>
      <a href="${loginHref}">${loginLabel}</a>
    `;
    nav.appendChild(panel);

    function setMenuOpen(isOpen) {
      panel.classList.toggle("is-open", isOpen);
      // Explicit display and fixed positioning avoid delayed first-tap repaint issues on mobile.
      if (isOpen) {
        const navRect = nav.getBoundingClientRect();
        panel.style.top = Math.max(0, navRect.bottom) + "px";
        panel.style.display = "block";
      } else {
        panel.style.display = "none";
      }
      button.setAttribute("aria-expanded", String(isOpen));
      button.setAttribute("aria-label", isOpen ? "إغلاق قائمة التنقل" : "فتح قائمة التنقل");
      button.innerHTML = isOpen ? '<span aria-hidden="true">×</span>' : '<span aria-hidden="true">☰</span>';
    }

    button.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      setMenuOpen(!panel.classList.contains("is-open"));
    });

    panel.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenuOpen(false);
    });

    document.addEventListener("click", function (event) {
      if (!nav.contains(event.target) && !panel.contains(event.target)) setMenuOpen(false);
    });

    window.addEventListener("resize", function () {
      if (panel.classList.contains("is-open")) {
        panel.style.top = Math.max(0, nav.getBoundingClientRect().bottom) + "px";
      }
    });
  });
})();
