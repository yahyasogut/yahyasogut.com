(function () {
  var floor = document.getElementById("floor");
  var dossier = document.getElementById("durum");
  var stamp = document.getElementById("stamp");
  var fallback = document.getElementById("fallback");
  var activeId = null;
  var previewId = null;
  var agents = [];

  var units = {
    scanner: { unit: "Piyasa", shirt: "#2c4a6e", talk: "right", line: "24 aday hazır" },
    signal: { unit: "Sinyal", shirt: "#355848", talk: "left", line: "Kapıya bakıyorum" },
    risk: { unit: "Risk", shirt: "#5c4032", talk: "right", line: "Geçiş kapalı" },
    news: { unit: "Haber", shirt: "#3d4d68", talk: "left", line: "Öncelikli kart" },
    lab: { unit: "Strateji", shirt: "#4a5564", talk: "right", line: "4 saat tutarlı" },
    derivatives: { unit: "Türev", shirt: "#3c5348", talk: "left", line: "Harita hazır" }
  };

  function workerSvg(shirt) {
    return (
      '<svg viewBox="0 0 120 148" aria-hidden="true">' +
        '<rect x="18" y="112" width="84" height="22" rx="4" fill="#e4c79a"/>' +
        '<rect x="18" y="128" width="84" height="6" rx="2" fill="#c4a06a"/>' +
        '<rect x="36" y="96" width="48" height="30" rx="4" fill="#f7fbff" stroke="#d5e3f0"/>' +
        '<rect x="42" y="102" width="28" height="3" rx="1" fill="#d7e4f2"/>' +
        '<rect x="42" y="108" width="18" height="3" rx="1" fill="#e7eef6"/>' +
        '<path d="M30 86h60l10 28H20z" fill="' + shirt + '"/>' +
        '<path d="M44 84h32l-6 16H50z" fill="#fff"/>' +
        '<path d="M60 90l4 8-4 16-4-16z" fill="#c9842a"/>' +
        '<path d="M30 92c-14 8-16 20-8 28" fill="none" stroke="' + shirt + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M90 92c14 8 16 20 8 28" fill="none" stroke="' + shirt + '" stroke-width="7" stroke-linecap="round"/>' +
        '<rect x="52" y="70" width="16" height="16" rx="5" fill="#f0c9ae"/>' +
        '<circle cx="60" cy="52" r="18" fill="#f0c9ae"/>' +
        '<path d="M44 50c1-18 32-18 33 0-2-12-8-16-16.5-16S46 38 44 50z" fill="#2a2118"/>' +
        '<circle cx="53" cy="54" r="1.4" fill="#3d2912"/>' +
        '<circle cx="67" cy="54" r="1.4" fill="#3d2912"/>' +
      "</svg>"
    );
  }

  function personMarkup(agent) {
    var look = units[agent.id] || { unit: "Birim", shirt: "#3d4d68", talk: "right", line: agent.statusLabel };
    return (
      '<span class="person talk-' + look.talk + '">' +
        '<span class="bubble">' + escapeHtml(look.line) + "</span>" +
        workerSvg(look.shirt) +
      "</span>"
    );
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shownId() {
    return previewId || activeId;
  }

  function markRooms() {
    var current = shownId();
    floor.querySelectorAll(".room").forEach(function (room) {
      var id = room.getAttribute("data-id");
      room.classList.toggle("is-shown", id === current);
      room.setAttribute("aria-pressed", id === activeId ? "true" : "false");
    });
  }

  function renderDossier() {
    var agent = agents.find(function (item) { return item.id === shownId(); });
    if (!agent) return;
    var locked = activeId === agent.id && !previewId;
    var look = units[agent.id] || { shirt: "#3d4d68" };
    dossier.innerHTML =
      '<div class="who">' + workerSvg(look.shirt) +
      '<div><p class="kicker">' + escapeHtml(agent.role) + (locked ? " · sabit" : "") + "</p>" +
      "<h2>" + escapeHtml(agent.name) + "</h2>" +
      '<p class="when">Son kayıt ' + escapeHtml(agent.updated) + "</p>" +
      '<span class="chip st-' + escapeHtml(agent.status) + '"><i></i>' + escapeHtml(agent.statusLabel) + "</span></div></div>" +
      '<p class="summary">' + escapeHtml(agent.summary) + "</p>" +
      '<ul class="points">' +
      agent.points.map(function (point) { return "<li>" + escapeHtml(point) + "</li>"; }).join("") +
      "</ul>";
  }

  function paintRooms() {
    floor.innerHTML = agents.map(function (agent) {
      var look = units[agent.id] || { unit: "Birim" };
      var pressed = agent.id === activeId ? "true" : "false";
      var shown = agent.id === shownId() ? " is-shown" : "";
      return (
        '<button class="room' + shown + '" type="button" data-id="' + escapeHtml(agent.id) + '" aria-pressed="' + pressed + '" aria-label="' + escapeHtml(look.unit + " birimi, " + agent.name) + '">' +
          '<span class="unit">' + escapeHtml(look.unit) + "</span>" +
          personMarkup(agent) +
          '<span class="plant" aria-hidden="true"></span>' +
          '<span class="badge"><span class="name">' + escapeHtml(agent.name) + "</span>" +
          '<span class="chip st-' + escapeHtml(agent.status) + '"><i></i>' + escapeHtml(agent.statusLabel) + "</span></span>" +
          '<span class="lamp" aria-hidden="true"></span></button>'
      );
    }).join("");
  }

  function show(id, pin) {
    if (id === shownId() && (!pin || id === activeId)) {
      if (pin) previewId = null;
      return;
    }
    if (pin) {
      activeId = id;
      previewId = null;
    } else {
      previewId = id;
    }
    markRooms();
    renderDossier();
  }

  function bind() {
    floor.addEventListener("click", function (event) {
      var room = event.target.closest(".room");
      if (!room) return;
      show(room.getAttribute("data-id"), true);
    });
    floor.addEventListener("focusin", function (event) {
      var room = event.target.closest(".room");
      if (!room) return;
      show(room.getAttribute("data-id"), false);
    });
    floor.addEventListener("mouseover", function (event) {
      var room = event.target.closest(".room");
      if (!room || floor.contains(event.relatedTarget) && event.relatedTarget.closest(".room") === room) return;
      show(room.getAttribute("data-id"), false);
    });
    floor.addEventListener("mouseleave", function () {
      if (!previewId) return;
      previewId = null;
      markRooms();
      renderDossier();
    });
    floor.addEventListener("keydown", function (event) {
      var rooms = Array.prototype.slice.call(floor.querySelectorAll(".room"));
      var index = rooms.indexOf(document.activeElement);
      if (index < 0) return;
      var columns = window.matchMedia("(max-width: 680px)").matches ? 1 : 2;
      var next = index;
      if (event.key === "ArrowRight") next = Math.min(rooms.length - 1, index + 1);
      if (event.key === "ArrowLeft") next = Math.max(0, index - 1);
      if (event.key === "ArrowDown") next = Math.min(rooms.length - 1, index + columns);
      if (event.key === "ArrowUp") next = Math.max(0, index - columns);
      if (next !== index) {
        event.preventDefault();
        rooms[next].focus();
      }
    });
  }

  function start(data) {
    agents = data.agents;
    activeId = agents[0].id;
    if (stamp) stamp.textContent = "Son kayıt " + data.updatedLabel + ". Kaynak: " + data.source + ". Yatırım tavsiyesi değildir. Emir gönderilmedi.";
    if (fallback) fallback.remove();
    paintRooms();
    bind();
    markRooms();
    renderDossier();
  }

  fetch("agents.json")
    .then(function (response) { if (!response.ok) throw new Error("missing"); return response.json(); })
    .then(start)
    .catch(function () {
      dossier.querySelector(".summary").textContent = "Ajan kayıtları yüklenemedi. agents.json bu klasörde durmalı.";
    });
})();
