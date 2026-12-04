// Joris Music — kleine Interaktionen. Kein Framework, kein Build.

(function () {
  "use strict";

  // Jahr im Footer
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Spotlight folgt der Maus (nur auf Geräten mit Zeiger)
  var spotlight = document.getElementById("spotlight");
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (spotlight && finePointer && !reduceMotion) {
    var targetX = window.innerWidth / 2;
    var targetY = window.innerHeight * 0.3;
    var x = targetX;
    var y = targetY;
    var raf = null;

    var render = function () {
      x += (targetX - x) * 0.09;
      y += (targetY - y) * 0.09;
      spotlight.style.setProperty("--mx", x + "px");
      spotlight.style.setProperty("--my", y + "px");
      raf = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.4
        ? requestAnimationFrame(render)
        : null;
    };

    window.addEventListener("pointermove", function (event) {
      targetX = event.clientX;
      targetY = event.clientY;
      if (raf === null) raf = requestAnimationFrame(render);
    }, { passive: true });
  }

  // Formular: reiner Platzhalter, noch kein Backend
  var form = document.getElementById("notify-form");
  var note = document.getElementById("form-note");
  var email = document.getElementById("email");

  if (form && note && email) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var value = email.value.trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

      note.classList.remove("ok", "err");

      if (!valid) {
        note.textContent = "Bitte eine gültige E-Mail-Adresse eingeben.";
        note.classList.add("err");
        email.focus();
        return;
      }

      // TODO: Hier später einen echten Dienst anbinden (z. B. Cloudflare Worker + D1/KV).
      note.textContent = "Danke! Der Eintrag ist noch ein Platzhalter — kein Backend verbunden.";
      note.classList.add("ok");
      form.reset();
    });
  }
})();
