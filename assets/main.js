(function () {
  "use strict";

  // Fill in the public LinkedIn URL here; the row stays hidden while this is empty.
  var LINKEDIN_URL = "https://www.linkedin.com/in/mohakchaturvedi/";

  document.getElementById("year").textContent = new Date().getFullYear();

  // Email is stored base64-encoded and only decoded on interaction, to avoid trivial scraping.
  var emailLink = document.getElementById("email-link");
  function revealEmail() {
    var addr = atob(emailLink.getAttribute("data-e"));
    emailLink.textContent = addr;
    emailLink.setAttribute("href", "mailto:" + addr);
  }
  emailLink.addEventListener("click", function (ev) {
    if (emailLink.getAttribute("href") === "#contact") {
      ev.preventDefault();
      revealEmail();
    }
  });
  emailLink.addEventListener("focus", revealEmail, { once: true });

  if (LINKEDIN_URL) {
    var row = document.getElementById("linkedin-row");
    var a = document.getElementById("linkedin-link");
    a.href = LINKEDIN_URL;
    a.textContent = LINKEDIN_URL.replace(/^https?:\/\/(www\.)?/, "");
    row.hidden = false;
  }

  // Research table, rendered from data/research.json with DOM APIs (no innerHTML).
  var tbody = document.querySelector("#research-table tbody");

  function cell(text, cls) {
    var td = document.createElement("td");
    if (cls) td.className = cls;
    td.textContent = text;
    return td;
  }

  function render(items) {
    tbody.replaceChildren();
    if (!items.length) {
      var tr0 = document.createElement("tr");
      var td0 = cell("No advisories listed yet.", "dim");
      td0.colSpan = 5;
      tr0.appendChild(td0);
      tbody.appendChild(tr0);
      return;
    }
    items.forEach(function (it) {
      var tr = document.createElement("tr");

      var idTd = document.createElement("td");
      idTd.className = "mono";
      var link = document.createElement("a");
      link.textContent = it.ghsa;
      link.href = it.url || "https://github.com/advisories/" + encodeURIComponent(it.ghsa);
      link.rel = "noopener";
      idTd.appendChild(link);
      tr.appendChild(idTd);

      tr.appendChild(cell(it.title));

      var sev = document.createElement("td");
      var span = document.createElement("span");
      var s = String(it.severity || "").toLowerCase();
      span.className = "sev " + s;
      span.textContent = s;
      sev.appendChild(span);
      tr.appendChild(sev);

      tr.appendChild(cell(it.cve || "—", "mono"));
      tr.appendChild(cell(it.published || "", "mono"));
      tbody.appendChild(tr);
    });
  }

  fetch("data/research.json", { cache: "no-cache" })
    .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
    .then(render)
    .catch(function () {
      tbody.replaceChildren();
      var tr = document.createElement("tr");
      var td = cell("Couldn't load the list. See github.com/Mohawwkk instead.", "dim");
      td.colSpan = 5;
      tr.appendChild(td);
      tbody.appendChild(tr);
    });
})();
