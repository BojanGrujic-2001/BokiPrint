/*
 * BokiPrint – the only JavaScript on the site.
 * 1. Mobile nav toggle
 * 2. ?proizvod= / ?usluga= prefill on the contact form
 * 3. Inquiry form -> opens the visitor's email app (mailto)
 *
 * Loaded in <head> without defer so the "js" class is set before the page
 * renders (no flash of the open mobile menu). Everything else waits for
 * DOMContentLoaded.
 */

// Business email: keep in sync with the visible mailto: links on every page.
var EMAIL = "[EMAIL]";

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", function () {
  setupNavToggle();
  setupInquiryForm();
});

// ---------- 1. Mobile nav toggle ----------
function setupNavToggle() {
  var button = document.querySelector(".nav-toggle");
  var nav = document.getElementById("glavni-meni");
  if (!button || !nav) {
    return;
  }

  button.addEventListener("click", function () {
    var isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    button.setAttribute("aria-label", isOpen ? "Otvori meni" : "Zatvori meni");
    nav.classList.toggle("is-open", !isOpen);
  });
}

// ---------- 2 + 3. Inquiry form ----------
function setupInquiryForm() {
  var form = document.getElementById("upit-forma");
  if (!form) {
    return;
  }

  prefillFromUrl(form);

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var ime = form.elements["ime"].value.trim();
    var vrsta = form.elements["vrsta"].value;

    var fields = [
      ["Ime", ime],
      ["Email", form.elements["email"].value.trim()],
      ["Telefon / Viber", form.elements["telefon"].value.trim()],
      ["Vrsta upita", vrsta],
      ["Proizvod", form.elements["proizvod"].value.trim()],
      ["Link do fajla ili fotografija", form.elements["link"].value.trim()]
    ];

    var lines = [];
    fields.forEach(function (field) {
      if (field[1] !== "") {
        lines.push(field[0] + ": " + field[1]);
      }
    });
    lines.push("");
    lines.push("Poruka:");
    lines.push(form.elements["poruka"].value.trim());

    var subject = "Upit: " + vrsta + " – " + ime;
    var body = lines.join("\r\n");

    window.location.href =
      "mailto:" + EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  });
}

function prefillFromUrl(form) {
  var params = new URLSearchParams(window.location.search);
  var proizvod = params.get("proizvod");
  var usluga = params.get("usluga");

  if (proizvod) {
    form.elements["proizvod"].value = proizvod;
    form.elements["vrsta"].value = "Gotov proizvod";
  } else if (usluga === "modelovanje") {
    form.elements["vrsta"].value = "3D modelovanje + štampa";
  }
}
