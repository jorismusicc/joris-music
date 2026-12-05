// Minimal: Jahr im Footer + Newsletter-Platzhalter.
// Mehr braucht diese Seite nicht.

(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var form = document.getElementById("subscribe-form");
  var note = document.getElementById("form-note");
  var input = document.getElementById("email");

  if (!form || !note || !input) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var value = input.value.trim();
    var valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

    note.classList.remove("ok", "err");

    if (!valid) {
      note.textContent = "Bitte eine gültige E-Mail-Adresse eingeben.";
      note.classList.add("err");
      input.focus();
      return;
    }

    // Kein Backend angebunden: hier später einen Dienst eintragen
    // (z. B. Cloudflare Worker, Buttondown, Mailchimp).
    note.textContent = "Danke! Der Eintrag wird noch nicht gespeichert — Newsletter-Dienst fehlt noch.";
    note.classList.add("ok");
    form.reset();
  });
})();
