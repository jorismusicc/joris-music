// Jahr im Footer, Song-Details und Newsletter-Platzhalter.
// Bewusst klein gehalten — hier steckt keine Logik, die gepflegt werden muss.

(function () {
  "use strict";

  /* ---------- Jahr im Footer ---------- */

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Song-Details ---------- */

  var dialog = document.getElementById("song-dialog");
  var dialogTitle = document.getElementById("song-dialog-title");
  var dialogBody = document.getElementById("song-dialog-body");

  if (dialog && dialogTitle && dialogBody && typeof dialog.showModal === "function") {
    var triggers = document.querySelectorAll(".track");

    Array.prototype.forEach.call(triggers, function (button) {
      button.addEventListener("click", function () {
        var item = button.closest("li");
        var detail = item ? item.querySelector(".track-detail") : null;
        if (!detail) return;

        dialogTitle.textContent = button.getAttribute("data-title") || "";
        dialogBody.innerHTML = detail.innerHTML;
        dialog.showModal();
      });
    });

    // Schließen-Button
    var closeBtn = dialog.querySelector("[data-close]");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        dialog.close();
      });
    }

    // Klick neben den Dialog schließt ihn ebenfalls
    dialog.addEventListener("click", function (event) {
      if (event.target !== dialog) return;
      var rect = dialog.getBoundingClientRect();
      var inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) dialog.close();
    });
  }

  /* ---------- Newsletter ---------- */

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
