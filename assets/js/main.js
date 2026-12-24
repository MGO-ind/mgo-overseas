// Progressive enhancement only. The site reads and works without this file.
(function () {
  var root = document.documentElement;
  root.classList.add("js");

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        toggle.focus();
      }
    });
  }

  // Keep the footer year current
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  // Section reveal, once, skipped when the user prefers reduced motion
  var items = document.querySelectorAll(".reveal");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -10% 0px" });
  items.forEach(function (el) { io.observe(el); });
})();

// Quote builder on contact.html: composes text to copy. It sends nothing.
(function () {
  var form = document.getElementById("quote");
  if (!form) return;
  var out = document.getElementById("q-out");
  var sel = document.getElementById("q-grade");
  var g = new URLSearchParams(location.search).get("grade");
  if (g) {
    var want = g.trim().toLowerCase();
    for (var i = 0; i < sel.options.length; i++) {
      if (sel.options[i].text.toLowerCase() === want) { sel.selectedIndex = i; break; }
    }
  }
  function v(id) { return document.getElementById(id).value.trim(); }
  function render() {
    out.textContent = "Quote request for MGO Overseas\n" +
      "Product: " + v("q-grade") + "\n" +
      "Volume: " + (v("q-vol") || "-") + "\n" +
      "Delivery: " + (v("q-dest") || "-") + "\n" +
      "Needed by: " + (v("q-date") || "-") + "\n" +
      "Company: " + (v("q-co") || "-") + "\n" +
      "Documents: " + v("q-docs");
  }
  form.addEventListener("input", render);
  form.addEventListener("change", render);
  render();
  var btn = document.getElementById("q-copy");
  btn.addEventListener("click", function () {
    var t = out.textContent;
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () {
      btn.textContent = "Copied";
      setTimeout(function () { btn.textContent = "Copy request"; }, 1800);
    }).catch(function () {
      var r = document.createRange(); r.selectNodeContents(out);
      var s = getSelection(); s.removeAllRanges(); s.addRange(r);
    });
  });
})();
