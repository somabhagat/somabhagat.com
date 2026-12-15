(function () {
  var body = document.body;
  var base = (body && body.getAttribute("data-base")) || ".";
  var activeNav = (body && body.getAttribute("data-nav")) || "";

  var linkedinIcon =
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<rect width="24" height="24" rx="4" fill="#0A66C2" />' +
    '<path fill="#ffffff" d="M7.5 9.5H5v9h2.5v-9zM6.25 5.25a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM19 13.1c0-2.4-1.3-3.85-3.4-3.85-1.55 0-2.3.85-2.65 1.45V9.5H10.5v9H13v-4.7c0-1.25.25-2.45 1.8-2.45 1.5 0 1.7 1.4 1.7 2.55v4.6H19v-5.4z" />' +
    "</svg>";

  var freelanceIcon =
    '<img src="' + base + '/assets/images/icons/freelancede.svg" alt="Freelance.de" />';

  var xingIcon =
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path fill="#006567" d="M4.2 7.2h3.3l2.2 3.8-3.1 5.3H3.3l3.1-5.3-2.2-3.8z" />' +
    '<path fill="#B0D200" d="M14.7 3h3.6l-5.6 9.8L17 21h-3.6l-4.3-8.2L14.7 3z" />' +
    "</svg>";

  var githubIcon =
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path fill="#181717" fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />' +
    "</svg>";

  function socialLink(href, label, icon) {
    return (
      '<a class="social-icon-link" href="' + href + '" target="_blank" rel="noopener noreferrer" aria-label="' + label + '" title="' + label + '" data-umami-event="Social - ' + label + '">' +
      icon +
      "</a>"
    );
  }

  var headerSocial =
    socialLink("https://www.linkedin.com/in/soma-bhagat/", "LinkedIn", linkedinIcon) +
    socialLink("https://www.freelance.de/freelancer/soma_bhagat", "Freelance.de", freelanceIcon) +
    socialLink("https://www.xing.com/profile/Soma_Bhagat/", "XING", xingIcon);

  var footerSocial =
    headerSocial +
    socialLink("https://github.com/somabhagat", "GitHub", githubIcon);

  function navClass(key) {
    return activeNav === key ? ' class="is-active"' : "";
  }

  var headerTarget = document.getElementById("site-header");
  if (headerTarget) {
    headerTarget.outerHTML =
      '<header class="site-header">' +
      '<div class="site-header-inner">' +
      '<a class="site-brand" href="' + base + '/index.html">' +
      '<span class="site-brand-name">Soma Bhagat</span>' +
      "</a>" +
      '<div class="site-nav-group">' +
      '<nav class="site-nav" aria-label="Primary">' +
      '<a href="' + base + '/index.html"' + navClass("home") + ">Home</a>" +
      '<a href="' + base + '/allblogs.html"' + navClass("blogs") + ">Blogs</a>" +
      '<a href="' + base + '/about.html"' + navClass("about") + ">About</a>" +
      '<a href="mailto:bhagatsoma@gmail.com" data-umami-event="Contact Email">Contact</a>' +
      "</nav>" +
      '<div class="nav-social" aria-label="Social profiles">' +
      headerSocial +
      "</div>" +
      "</div>" +
      "</div>" +
      "</header>";
  }

  var footerTarget = document.getElementById("site-footer");
  if (footerTarget) {
    footerTarget.outerHTML =
      '<footer class="site-footer">' +
      '<div class="site-footer-inner">' +
      "<div>" +
      '<p class="footer-brand">Soma Bhagat</p>' +
      '<p class="footer-note">Payments Product Expert · Independent analysis for informational purposes only; views are my own.</p>' +
      "</div>" +
      '<div class="footer-links">' +
      '<a href="' + base + '/index.html">Home</a>' +
      '<a href="' + base + '/allblogs.html">Blogs</a>' +
      '<a href="' + base + '/about.html">About</a>' +
      '<a href="mailto:bhagatsoma@gmail.com" data-umami-event="Contact Email">Contact</a>' +
      '<span class="footer-social" aria-label="Profiles">' +
      footerSocial +
      "</span>" +
      "</div>" +
      "</div>" +
      "</footer>";
  }

  var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var now = new Date();
  var currentYM = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0");
  var currentLabel = months[now.getMonth()] + " " + now.getFullYear();

  document.querySelectorAll("[data-release-date]").forEach(function (el) {
    var releaseYM = (el.getAttribute("data-release-date") || "").slice(0, 7);
    if (!releaseYM) return;
    if (currentYM >= releaseYM) {
      var parts = releaseYM.split("-");
      el.textContent =
        el.getAttribute("data-release-label") ||
        (months[parseInt(parts[1], 10) - 1] + " " + parts[0]);
    } else {
      el.textContent = currentLabel;
    }
  });

  var host = window.location.hostname;
  if (host === "somabhagat.com" || host === "www.somabhagat.com") {
    var umami = document.createElement("script");
    umami.defer = true;
    umami.src = "https://cloud.umami.is/script.js";
    umami.setAttribute("data-website-id", "9683ceec-7e28-4272-a7d5-b9de6fe90150");
    document.head.appendChild(umami);
  }
})();
