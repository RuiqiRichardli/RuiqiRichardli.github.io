(function () {
  var header = document.querySelector("[data-header]");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav a"));
  var revealItems = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  var sections = navLinks
    .map(function (link) {
      var href = link.getAttribute("href");
      if (!href || href.charAt(0) !== "#") {
        return null;
      }
      var target = document.querySelector(href);
      return target ? { link: link, target: target } : null;
    })
    .filter(Boolean);

  function syncHeader() {
    if (!header) {
      return;
    }
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  }

  function syncNav() {
    if (!sections.length) {
      return;
    }
    var current = sections[0];
    sections.forEach(function (item) {
      if (item.target.getBoundingClientRect().top <= 140) {
        current = item;
      }
    });
    navLinks.forEach(function (link) {
      link.classList.toggle("is-active", current && link === current.link);
    });
  }

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  syncHeader();
  syncNav();
  window.addEventListener("scroll", function () {
    syncHeader();
    syncNav();
  });
})();
