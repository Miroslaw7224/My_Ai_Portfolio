/* Nawigacja migawek demo Monolitha: bez frameworka, bez zapisu danych. */
(function () {
  var CARD = {
    kokpit: "kokpit.html",
    kalendarz: "kalendarz.html",
    zadania: "zadania.html",
    projekty: "projekty-atlas-crm.html",
    notatki: "notatki.html",
    plotno: "plotno.html",
    arsenal: "arsenal.html",
    mapa: "nexus.html",
    kodeks: "kodeks.html",
  };
  var KEYS = { Digit1: "kokpit", Digit2: "kalendarz", Digit3: "zadania", Digit4: "projekty", Digit5: "notatki", Digit6: "plotno", Digit7: "arsenal", Digit8: "mapa", Digit9: "kodeks" };
  function go(url) {
    if (url) window.location.href = url;
  }
  var tip, timer;
  function outside() {
    if (!tip) {
      tip = document.createElement("div");
      tip.className = "demo-tip";
      tip.setAttribute("role", "status");
      document.body.appendChild(tip);
    }
    tip.textContent = "Ta część działa tylko w pełnej aplikacji.";
    tip.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(function () {
      tip.hidden = true;
    }, 2500);
  }
  document.addEventListener(
    "click",
    function (e) {
      var t = e.target;
      if (!t.closest) return;
      if (t.closest("[data-demo-off]")) {
        e.preventDefault();
        e.stopPropagation();
        outside();
        return;
      }
      var card = t.closest("[data-card-id]");
      if (card) {
        e.preventDefault();
        go(CARD[card.getAttribute("data-card-id")]);
        return;
      }
      var link = t.closest("[data-demo-href]");
      if (link) {
        e.preventDefault();
        go(link.getAttribute("data-demo-href"));
        return;
      }
      if (t.closest('a[href="#"]')) e.preventDefault();
    },
    true
  );
  document.addEventListener("dblclick", function (e) {
    var el = e.target.closest && e.target.closest("[data-demo-dbl]");
    if (el) go(el.getAttribute("data-demo-dbl"));
  });
  document.addEventListener("keydown", function (e) {
    if (!e.altKey || e.ctrlKey || e.metaKey) return;
    var id = KEYS[e.code];
    if (id) {
      e.preventDefault();
      go(CARD[id]);
    }
  });
})();
