(function () {
    "use strict";

    const loggedIn = sessionStorage.getItem("tabibakLoggedIn") === "true";
    const inPagesFolder = /\/pages\//.test(window.location.pathname);
    const profileHref = inPagesFolder ? "profile.html" : "pages/profile.html";

    document.querySelectorAll('a[href$="login.html"]').forEach(function (link) {
        if (!loggedIn) return;
        link.href = profileHref;
        link.textContent = "👤 البروفايل";
        link.setAttribute("aria-label", "الانتقال إلى الملف الشخصي");
        link.classList.remove("bg-blue-600", "hover:bg-blue-700");
        link.classList.add("bg-blue-50", "text-blue-700", "hover:bg-blue-100");
    });
})();