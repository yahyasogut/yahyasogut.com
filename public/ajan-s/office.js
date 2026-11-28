(function () {
  "use strict";
  var cv = document.getElementById("kat"), g = cv.getContext("2d");
  var LW = 900, LH = 600, OX = 372, OY = 180, WH = 150, NX = 14, NY = 10;
  var $ = function (id) { return document.getElementById(id); };
  function esc(v) { return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function P(x, y, z) { return [OX + (x - y) * 32, OY + (x + y) * 16 - (z || 0)]; }

  var ST = { done: "#17754a", wait: "#b07a00", hold: "#c0392f", watch: "#2f62c9" };
  var INK = "#151e2d", FONT = '"Archivo", system-ui, sans-serif';

  /* Çalışanların görünümü, masası ve günlük turu. Tur adımları:
     otur(sn, poz) · git(x, y) · dur(sn, poz, {on: önüne bakar, yon: -1/1, olay}) */
  var KIM = {
    scanner: { ceket: "#2c4a6e", sac: "#2a2118", ten: "#e9c2a2", masa: [2.2, 2.6], koltuk: [3.1, 2.15],
      tur: [["otur", 5, "yaz"], ["git", 4.5, 2.15, "tasi"], ["git", 4.5, 4.05, "tasi"], ["git", 6.3, 4.05, "tasi"],
            ["dur", 1.2, "birak", { on: false, yon: 1, olay: "dosya" }], ["git", 1.7, 4.05], ["git", 1.7, 5.0],
            ["dur", 3, "kahve", { on: true, yon: 1 }], ["git", 1.7, 4.05], ["git", 4.5, 4.05], ["git", 4.5, 2.15], ["git", 3.1, 2.15]],
      soz: { otur: "Aday listesini toparlıyor", git: "Yürüyor", tasi: "24 adaylık listeyi sinyal masasına götürüyor", birak: "Listeyi sinyal masasının tepsisine bırakıyor", kahve: "Kahve molasında" } },
    signal: { ceket: "#2f6b55", sac: "#5a3a22", ten: "#d9a982", masa: [6.6, 2.6], koltuk: [7.5, 2.15],
      tur: [["otur", 6, "yaz"], ["git", 7.5, 1.25], ["git", 6.3, 1.25], ["dur", 2.4, "dusun", { on: false, yon: 1 }],
            ["git", 9.0, 1.25], ["dur", 2.4, "dusun", { on: false, yon: -1 }], ["git", 7.5, 1.25], ["git", 7.5, 2.15]],
      soz: { otur: "Mumları okuyor, karar: BEKLE", git: "Piyasa ekranının önünde volta atıyor", dusun: "Piyasa ekranına bakıp bekliyor" } },
    risk: { ceket: "#8a3b2e", sac: "#1c1c1e", ten: "#e9c2a2", masa: null, koltuk: null, bas: [12.7, 1.75],
      tur: [["dur", 4, "nobet", { on: true, yon: -1 }], ["dur", 1.6, "dur", { on: true, yon: -1 }], ["git", 11.0, 1.75], ["git", 11.0, 2.5],
            ["dur", 2.6, "not", { on: true, yon: 1 }], ["git", 11.0, 1.75], ["git", 12.7, 1.75]],
      soz: { nobet: "Emir çıkışının önünde nöbette", dur: "Geçiş yok işareti veriyor", git: "Kural panosuna gidip geliyor", not: "Risk kurallarını kontrol ediyor" } },
    news: { ceket: "#3d4d9a", sac: "#6b4a2b", ten: "#c9946c", masa: [1.9, 6.4], koltuk: [2.8, 5.95],
      tur: [["otur", 7, "hizli"], ["git", 1.5, 5.95, "tasi"], ["git", 0.75, 5.95, "tasi"], ["git", 0.75, 7.0, "tasi"],
            ["dur", 1.4, "as", { on: false, yon: -1, olay: "kart" }], ["git", 0.75, 5.95], ["git", 2.8, 5.95]],
      soz: { otur: "X hesaplarını izliyor", hizli: "X hesaplarını izliyor", git: "Yürüyor", tasi: "Yeni kartı panoya götürüyor", as: "Kartı panoya iğneliyor" } },
    derivatives: { ceket: "#22707a", sac: "#3a2a1c", ten: "#e2b796", masa: [4.9, 6.4], koltuk: [5.8, 5.95],
      tur: [["otur", 8, "kahve"], ["git", 7.1, 5.95], ["git", 7.1, 7.0], ["git", 7.5, 7.0], ["dur", 3.2, "goster", { on: false, yon: 1 }],
            ["git", 7.1, 7.0], ["git", 7.1, 5.95], ["git", 5.8, 5.95]],
      soz: { otur: "Harita bitti, notlarını gözden geçiriyor", kahve: "Harita bitti, notlarını gözden geçiriyor", git: "Isı haritasına yürüyor", goster: "Fonlama ısı haritasına bakıyor" } },
    lab: { ceket: "#565c68", sac: "#8a8f96", ten: "#e9c2a2", masa: null, koltuk: null, bas: [13.0, 6.8],
      tur: [["dur", 6, "ciz", { on: false, yon: -1, olay: "tahta" }], ["dur", 2.2, "sun", { on: true, yon: -1 }], ["git", 13.0, 8.0], ["dur", 1.8, "dusun", { on: false, yon: -1 }], ["git", 13.0, 6.8]],
      soz: { ciz: "Tahtaya 4 saat ve 1 saat eğrilerini çiziyor", sun: "Sonucu gösteriyor: 4 saat daha tutarlı", git: "Tahtaya uzaktan bakıyor", dusun: "Tahtaya uzaktan bakıyor" } }
  };

  var ajanlar = [], secili = null, oynuyor = true, zaman = 0;
  var dunya = { dosya: 1, kart: 3, tahta: 0, mum: [], mumT: 0 };
  (function () { var v = 50; for (var i = 0; i < 16; i++) { var o = v; v += (Math.sin(i * 1.7) * 9 + Math.cos(i * 0.6) * 5); dunya.mum.push([o, v]); } })();

  /* ---------- çizim yardımcıları ---------- */
  function poly(pts, fill, stroke, lw) {
    g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
    g.closePath();
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 1; g.stroke(); }
  }
  function kutu(x, y, w, d, z0, h, ust, sol, sag) {
    var z1 = z0 + h;
    poly([P(x, y + d, z0), P(x + w, y + d, z0), P(x + w, y + d, z1), P(x, y + d, z1)], sol);
    poly([P(x + w, y, z0), P(x + w, y + d, z0), P(x + w, y + d, z1), P(x + w, y, z1)], sag);
    poly([P(x, y, z1), P(x + w, y, z1), P(x + w, y + d, z1), P(x, y + d, z1)], ust);
  }
  function rr(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  /* Duvar düzlemleri: (u = duvar boyunca piksel, z = yükseklik) */
  function sagDuvar(fn) { g.save(); g.transform(1, 0.5, 0, -1, OX, OY); g.beginPath(); g.rect(0, 0, NX * 32, WH); g.clip(); fn(); g.restore(); }
  function solDuvar(fn) { g.save(); g.transform(-1, 0.5, 0, -1, OX, OY); g.beginPath(); g.rect(0, 0, NY * 32, WH); g.clip(); fn(); g.restore(); }
  function yuz(y0, fn) { g.save(); g.transform(1, 0.5, 0, -1, OX - y0 * 32, OY + y0 * 16); fn(); g.restore(); }
  function zeminT(fn) { g.save(); g.transform(32, 16, -32, 16, OX, OY); fn(); g.restore(); }
  function yaziDuz(fn) { g.save(); g.scale(1, -1); fn(); g.restore(); }

  function rnd(seed) { var s = seed; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }

  function manzara(uzunluk, seed, t) {
    var gr = g.createLinearGradient(0, WH, 0, 0);
    gr.addColorStop(0, "#8ec6ea"); gr.addColorStop(1, "#e4f3fb");
    g.fillStyle = gr; g.fillRect(0, 0, uzunluk, WH);
    /* bulutlar */
    g.fillStyle = "rgba(255,255,255,.85)";
    for (var c = 0; c < 3; c++) {
      var u = ((t * (5 + c * 2) + c * 190 + seed * 40) % (uzunluk + 160)) - 80, z = 108 + c * 12;
      g.beginPath(); g.ellipse(u, z, 34, 8, 0, 0, 7); g.ellipse(u + 22, z + 6, 20, 7, 0, 0, 7); g.ellipse(u - 20, z + 4, 18, 6, 0, 0, 7); g.fill();
    }
    var r = rnd(seed), x = -8;
    while (x < uzunluk) { var w = 16 + r() * 22, h = 24 + r() * 50; g.fillStyle = "#c3d9e7"; g.fillRect(x, 0, w, h); x += w + 2; }
    x = -4;
    while (x < uzunluk) {
      var bw = 20 + r() * 26, bh = 30 + r() * 78; g.fillStyle = "#9fbccf"; g.fillRect(x, 0, bw, bh);
      g.fillStyle = "#e2eef5";
      for (var zy = 6; zy < bh - 6; zy += 9) for (var xx = x + 4; xx < x + bw - 5; xx += 7) if (r() > .5) g.fillRect(xx, zy, 3.4, 4.6);
      x += bw + 4 + r() * 8;
    }
  }
  function cam(uzunluk) {
    g.fillStyle = "rgba(255,255,255,.14)"; g.fillRect(0, 0, uzunluk, WH);
    g.fillStyle = "rgba(255,255,255,.22)";
    for (var k = 0; k < 3; k++) { var u0 = 60 + k * 150; g.beginPath(); g.moveTo(u0, 0); g.lineTo(u0 + 26, 0); g.lineTo(u0 + 86, WH); g.lineTo(u0 + 60, WH); g.fill(); }
    g.fillStyle = "#5d7386";
    for (var u = 0; u <= uzunluk; u += 64) g.fillRect(u - 1.5, 0, 3, WH);
    g.fillRect(0, WH - 5, uzunluk, 5); g.fillRect(0, 0, uzunluk, 6);
    g.fillRect(0, 96, uzunluk, 2);
  }

  function duvarlar(t) {
    /* sağ arka duvar (y = 0) */
    sagDuvar(function () {
      manzara(NX * 32, 3, t); cam(NX * 32);
      /* piyasa ekranı */
      var u0 = 5.6 * 32, w = 3.9 * 32;
      g.fillStyle = "#0e1622"; g.fillRect(u0, 34, w, 84);
      g.fillStyle = "#16212f"; g.fillRect(u0 + 4, 38, w - 8, 76);
      var n = dunya.mum.length, cw = (w - 20) / n;
      for (var i = 0; i < n; i++) {
        var m = dunya.mum[i], lo = Math.min(m[0], m[1]), hi = Math.max(m[0], m[1]), up = m[1] >= m[0];
        g.fillStyle = up ? "#7fd6a6" : "#f58b80";
        var zz = 44 + (lo - 20) * 0.62, hh = Math.max(2, (hi - lo) * 0.62);
        g.fillRect(u0 + 10 + i * cw + cw * 0.42, zz - 4, 1.2, hh + 8);
        g.fillRect(u0 + 10 + i * cw + cw * 0.15, zz, cw * 0.6, hh);
      }
      g.strokeStyle = "#f0c35a"; g.lineWidth = 1.4; g.beginPath();
      for (var j = 0; j < n; j++) { var mm = dunya.mum[j], z2 = 44 + ((mm[0] + mm[1]) / 2 - 16) * 0.62; if (j) g.lineTo(u0 + 10 + j * cw + cw / 2, z2); else g.moveTo(u0 + 10 + j * cw + cw / 2, z2); }
      g.stroke();
      g.save(); g.translate(u0 + w - 10, 104); yaziDuz(function () { g.font = "700 11px " + FONT; g.textAlign = "right"; g.fillStyle = "#f0c35a"; g.fillText("BEKLE", 0, 0); }); g.restore();
      /* emir çıkışı kapısı */
      var d0 = 12.05 * 32, dw = 1.5 * 32;
      g.fillStyle = "#3d4a5c"; g.fillRect(d0 - 4, 0, dw + 8, 104);
      g.fillStyle = "#c9d6e2"; g.fillRect(d0, 0, dw, 98);
      g.fillStyle = "rgba(255,255,255,.5)"; g.fillRect(d0 + 4, 4, dw / 2 - 6, 90); g.fillRect(d0 + dw / 2 + 2, 4, dw / 2 - 6, 90);
      g.fillStyle = "#3d4a5c"; g.fillRect(d0 + dw / 2 - 1.5, 0, 3, 98); g.fillRect(d0 + dw / 2 - 8, 44, 4, 14); g.fillRect(d0 + dw / 2 + 4, 44, 4, 14);
      g.fillStyle = "#151e2d"; g.fillRect(d0 - 4, 104, dw + 8, 20);
      g.save(); g.translate(d0 + dw / 2, 110); yaziDuz(function () { g.font = "700 10px " + FONT; g.textAlign = "center"; g.fillStyle = "#fff"; g.fillText("Emir çıkışı", -4, 0); }); g.restore();
      var yan = 0.55 + 0.45 * Math.sin(t * 3);
      g.fillStyle = "rgba(240,70,60," + yan.toFixed(2) + ")"; g.beginPath(); g.arc(d0 + dw + 0, 114, 4, 0, 7); g.fill();
    });
    /* sol arka duvar (x = 0) */
    solDuvar(function () {
      manzara(NY * 32, 8, t * 0.8); cam(NY * 32);
      /* haber panosu */
      var u0 = 5.9 * 32, w = 2.6 * 32;
      g.fillStyle = "#8a6a45"; g.fillRect(u0 - 3, 33, w + 6, 78);
      g.fillStyle = "#d9b98a"; g.fillRect(u0, 36, w, 72);
      var renk = ["#ffffff", "#ffe08a", "#cfe3ff", "#ffd0c8"];
      for (var k = 0; k < dunya.kart; k++) {
        var cx = u0 + 8 + (k % 4) * 19, cz = 84 - Math.floor(k / 4) * 24;
        g.fillStyle = renk[k % 4]; g.fillRect(cx, cz, 15, 18);
        g.fillStyle = "#c0392f"; g.beginPath(); g.arc(cx + 7.5, cz + 15, 1.8, 0, 7); g.fill();
        g.fillStyle = "rgba(21,30,45,.45)"; g.fillRect(cx + 3, cz + 4, 9, 1.4); g.fillRect(cx + 3, cz + 8, 7, 1.4);
      }
    });
    /* köşe direği */
    var a = P(0, 0, 0), b = P(0, 0, WH);
    g.strokeStyle = "#4c6073"; g.lineWidth = 4; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
  }

  function zemin(t) {
    /* taban levhası */
    poly([P(0, NY), P(NX, NY), P(NX, NY, -16), P(0, NY, -16)], "#b9c1cc");
    poly([P(NX, 0), P(NX, NY), P(NX, NY, -16), P(NX, 0, -16)], "#a9b2bf");
    poly([P(0, 0), P(NX, 0), P(NX, NY), P(0, NY)], "#f6f7f9");
    zeminT(function () {
      g.fillStyle = "#e7edf9"; g.fillRect(1.4, 1.5, 12.0, 3.4);
      g.fillStyle = "#f1eee6"; g.fillRect(1.4, 5.5, 12.0, 3.0);
      g.strokeStyle = "rgba(21,30,45,.06)"; g.lineWidth = 0.03;
      g.beginPath();
      for (var i = 1; i < NX; i++) { g.moveTo(i, 0); g.lineTo(i, NY); }
      for (var j = 1; j < NY; j++) { g.moveTo(0, j); g.lineTo(NX, j); }
      g.stroke();
      /* karar hattı zemin çizgisi */
      g.strokeStyle = "#2247d6"; g.lineWidth = 0.09; g.setLineDash([0.34, 0.22]); g.lineDashOffset = -t * 0.5; g.lineCap = "butt";
      g.beginPath(); g.moveTo(3.7, 4.45); g.lineTo(12.7, 4.45); g.lineTo(12.7, 2.3); g.stroke();
      g.setLineDash([]);
      g.fillStyle = "#c0392f"; g.fillRect(12.05, 2.02, 1.5, 0.12);
      g.fillStyle = "rgba(34,71,214,.75)"; g.font = "700 0.34px " + FONT; g.textBaseline = "middle";
      g.fillText("Karar hattı", 1.6, 4.47);
      g.fillStyle = "rgba(90,74,40,.7)"; g.fillText("Zemin ve araştırma", 1.65, 8.2);
    });
  }

  /* ---------- nesneler ---------- */
  function masaCiz(x, y, durum, t, hizli) {
    kutu(x + 0.08, y + 0.1, 0.1, 0.7, 0, 20, "#b58c5d", "#b58c5d", "#a47a4c");
    kutu(x + 1.62, y + 0.1, 0.1, 0.7, 0, 20, "#b58c5d", "#b58c5d", "#a47a4c");
    kutu(x, y, 1.8, 0.9, 20, 3, "#ecd3ae", "#cfa873", "#bd945f");
    /* dizüstü: arkası bize dönük, ekran ışığı çalışana vuruyor */
    kutu(x + 0.62, y + 0.25, 0.6, 0.4, 23, 1.5, "#cfd6de", "#aab3bd", "#9aa4af");
    var a = P(x + 0.62, y + 0.62, 24.5), b = P(x + 1.22, y + 0.62, 24.5), c = P(x + 1.22, y + 0.7, 41), d = P(x + 0.62, y + 0.7, 41);
    poly([a, b, c, d], "#3b4654");
    var puls = hizli ? 0.6 + 0.4 * Math.sin(t * 7) : 0.9;
    g.fillStyle = ST[durum]; g.globalAlpha = puls; g.beginPath(); g.arc((a[0] + c[0]) / 2, (a[1] + c[1]) / 2, 2.6, 0, 7); g.fill(); g.globalAlpha = 1;
    /* kupa */
    var k = P(x + 1.5, y + 0.3, 23); g.fillStyle = "#fff"; rr(k[0] - 3, k[1] - 7, 6, 7, 1.5); g.fill();
  }
  function koltukCiz(x, y) {
    var s = P(x, y, 0);
    g.fillStyle = "rgba(21,30,45,.14)"; g.beginPath(); g.ellipse(s[0], s[1], 11, 5.5, 0, 0, 7); g.fill();
    g.strokeStyle = "#2b3442"; g.lineWidth = 2.4; g.beginPath(); g.moveTo(s[0], s[1]); g.lineTo(s[0], s[1] - 11); g.stroke();
    g.fillStyle = "#2b3442"; g.beginPath(); g.ellipse(s[0], s[1] - 12, 9.5, 4.8, 0, 0, 7); g.fill();
    rr(s[0] - 9, s[1] - 36, 18, 24, 6); g.fillStyle = "#394556"; g.fill();
  }
  function saksi(x, y, t) {
    kutu(x - 0.2, y - 0.2, 0.4, 0.4, 0, 14, "#b98a5a", "#a87947", "#96693a");
    var s = P(x, y, 14), sal = Math.sin(t * 1.3 + x) * 2;
    g.fillStyle = "#3f8a61";
    [[-9, -16, -0.5], [9, -17, 0.5], [0, -24, 0], [-5, -27, -0.25], [6, -28, 0.3]].forEach(function (l, i) {
      g.save(); g.translate(s[0], s[1]); g.rotate(l[2] + sal * 0.012 * (i % 2 ? 1 : -1)); g.beginPath(); g.ellipse(l[0] * 0.5, l[1] * 0.6, 4.5, 13, 0, 0, 7); g.fill(); g.restore();
    });
  }
  function kahveKosesi(t) {
    kutu(0.35, 4.75, 0.9, 0.7, 0, 26, "#e9edf2", "#c8d0da", "#b7c0cc");
    kutu(0.5, 4.9, 0.4, 0.4, 26, 18, "#2b3442", "#222a36", "#1b222c");
    var s = P(0.95, 5.1, 30);
    g.fillStyle = "#c0392f"; g.fillRect(s[0] - 1, s[1] - 6, 3, 3);
    for (var i = 0; i < 3; i++) {
      var f = (t * 0.5 + i / 3) % 1, b = P(0.7, 5.3, 46 + f * 22);
      g.fillStyle = "rgba(255,255,255," + (0.7 * (1 - f)).toFixed(2) + ")"; g.beginPath(); g.arc(b[0] + Math.sin(f * 6 + i) * 3, b[1], 2 + f * 3, 0, 7); g.fill();
    }
  }
  function tepsi() {
    kutu(6.05, 3.62, 0.6, 0.4, 0, 16, "#dfe4ea", "#c2cad4", "#b2bbc7");
    for (var i = 0; i < dunya.dosya; i++) kutu(6.1, 3.67, 0.5, 0.3, 16 + i * 3, 2.4, i % 2 ? "#f4d77a" : "#f2c94c", "#d9ae2f", "#c79c22");
    var s = P(6.35, 3.82, 16 + dunya.dosya * 3 + 14);
    g.font = "700 10px " + FONT; g.textAlign = "center"; g.textBaseline = "middle";
    var w = g.measureText("24 aday").width + 12;
    rr(s[0] - w / 2, s[1] - 9, w, 17, 4); g.fillStyle = "#151e2d"; g.fill(); g.fillStyle = "#fff"; g.fillText("24 aday", s[0], s[1]);
  }
  function kuralPanosu() {
    /* risk kuralları: ayaklı pano */
    kutu(10.55, 2.95, 0.9, 0.08, 0, 58, "#3d4a5c", "#3d4a5c", "#2f3a49");
    yuz(3.03, function () {
      var u = 10.55 * 32; g.fillStyle = "#ffffff"; g.fillRect(u + 2, 16, 25, 40);
      g.fillStyle = "#c0392f"; g.fillRect(u + 5, 48, 19, 4);
      g.fillStyle = "rgba(21,30,45,.55)"; [40, 34, 28, 22].forEach(function (z, i) { g.fillRect(u + 5, z, i % 2 ? 15 : 19, 2); });
    });
  }
  function bariyer(t) {
    kutu(11.95, 1.05, 0.12, 0.12, 0, 24, "#3d4a5c", "#3d4a5c", "#2f3a49");
    kutu(13.5, 1.05, 0.12, 0.12, 0, 24, "#3d4a5c", "#3d4a5c", "#2f3a49");
    yuz(1.13, function () {
      var u0 = 12.0 * 32, w = 1.56 * 32;
      for (var i = 0; i < 6; i++) { g.fillStyle = i % 2 ? "#fff" : "#c0392f"; g.fillRect(u0 + i * w / 6, 18, w / 6 + 0.5, 6); }
    });
  }
  function isiHaritasi(t) {
    kutu(7.75, 6.2, 1.5, 0.1, 0, 12, "#3d4a5c", "#3d4a5c", "#2f3a49");
    kutu(7.65, 6.2, 1.7, 0.1, 12, 62, "#10161f", "#10161f", "#0b1016");
    yuz(6.3, function () {
      var u0 = 7.65 * 32 + 4, r = rnd(17);
      for (var a = 0; a < 5; a++) for (var b = 0; b < 6; b++) {
        var v = r(), par = 0.55 + 0.45 * Math.sin(t * (0.6 + v) + v * 20);
        g.fillStyle = v > 0.5 ? "rgba(127,214,166," + (0.25 + 0.7 * v * par).toFixed(2) + ")" : "rgba(245,139,128," + (0.25 + 0.9 * (1 - v) * par * 0.8).toFixed(2) + ")";
        g.fillRect(u0 + b * 7.8, 18 + a * 10.4, 6.6, 9);
      }
    });
  }
  function tahta() {
    kutu(10.5, 6.05, 0.1, 0.1, 0, 20, "#8b95a3", "#8b95a3", "#7a8492"); kutu(12.6, 6.05, 0.1, 0.1, 0, 20, "#8b95a3", "#8b95a3", "#7a8492");
    kutu(10.4, 6.05, 2.4, 0.1, 20, 66, "#d5dbe3", "#d5dbe3", "#c2cad4");
    yuz(6.15, function () {
      var u0 = 10.4 * 32 + 4, w = 2.4 * 32 - 8;
      g.fillStyle = "#ffffff"; g.fillRect(u0, 24, w, 58);
      g.strokeStyle = "rgba(21,30,45,.25)"; g.lineWidth = 1; g.beginPath(); g.moveTo(u0 + 6, 76); g.lineTo(u0 + 6, 30); g.lineTo(u0 + w - 6, 30); g.stroke();
      var A = [[0, 6], [0.14, 10], [0.28, 9], [0.44, 20], [0.6, 24], [0.78, 33], [1, 40]], B = [[0, 12], [0.14, 7], [0.3, 14], [0.46, 6], [0.62, 11], [0.8, 5], [1, 8]];
      function egri(pts, oran, renk, kesik) {
        g.strokeStyle = renk; g.lineWidth = 2; g.setLineDash(kesik ? [3, 3] : []); g.beginPath();
        var son = oran * (pts.length - 1);
        for (var i = 0; i < pts.length; i++) {
          if (i > son + 1) break;
          var p = pts[i];
          if (i > son) { var q = pts[i - 1], f = son - (i - 1); p = [q[0] + (p[0] - q[0]) * f, q[1] + (p[1] - q[1]) * f]; }
          var u = u0 + 8 + p[0] * (w - 18), z = 32 + p[1];
          if (i) g.lineTo(u, z); else g.moveTo(u, z);
        }
        g.stroke(); g.setLineDash([]);
      }
      var o = Math.min(1, dunya.tahta);
      egri(A, Math.min(1, o * 1.6), "#17754a", false); egri(B, Math.max(0, Math.min(1, o * 1.6 - 0.6)), "#56637a", true);
      if (o > 0.7) { g.save(); g.translate(u0 + w - 6, 74); yaziDuz(function () { g.font = "700 9px " + FONT; g.textAlign = "right"; g.fillStyle = "#17754a"; g.fillText("4 saat", 0, 0); }); g.restore(); }
      if (o > 0.95) { g.save(); g.translate(u0 + w - 6, 47); yaziDuz(function () { g.font = "600 9px " + FONT; g.textAlign = "right"; g.fillStyle = "#56637a"; g.fillText("1 saat", 0, 0); }); g.restore(); }
    });
  }
  function robot(t) {
    var u = (t * 0.55) % 2, x = 2.5 + (u < 1 ? u : 2 - u) * 9.5, s = P(x, 9.2, 0);
    g.fillStyle = "rgba(21,30,45,.15)"; g.beginPath(); g.ellipse(s[0], s[1] + 1, 13, 6.5, 0, 0, 7); g.fill();
    g.fillStyle = "#2b3442"; g.beginPath(); g.ellipse(s[0], s[1] - 3, 12, 6, 0, 0, 7); g.fill();
    g.fillStyle = "#56637a"; g.beginPath(); g.ellipse(s[0], s[1] - 5, 12, 6, 0, 0, 7); g.fill();
    g.fillStyle = "#7fd6a6"; g.beginPath(); g.arc(s[0] + (u < 1 ? 5 : -5), s[1] - 5, 1.8, 0, 7); g.fill();
  }

  /* ---------- çalışan ---------- */
  function kisiCiz(a, t) {
    var k = a.kim, s = P(a.x, a.y, 0), sx = s[0], sy = s[1], yon = a.yon, on = a.on, poz = a.poz, BY = 1.28;
    g.save(); g.translate(sx, sy); g.scale(BY, BY); g.translate(-sx, -sy);
    var yuru = a.yuruyor, faz = a.faz;
    if (a.id === secili) { g.strokeStyle = "#2247d6"; g.lineWidth = 2; g.beginPath(); g.ellipse(sx, sy, 17, 8.5, 0, 0, 7); g.stroke(); }
    if (!a.oturuyor) { g.fillStyle = "rgba(21,30,45,.18)"; g.beginPath(); g.ellipse(sx, sy, 10, 5, 0, 0, 7); g.fill(); }
    var bob = yuru ? Math.abs(Math.sin(faz)) * 1.6 : Math.sin(t * 2 + a.x) * 0.5;
    var kalca = a.oturuyor ? sy - 13 : sy - 18 - bob;
    g.lineCap = "round";
    if (!a.oturuyor) {
      for (var i = -1; i <= 1; i += 2) {
        var sw = yuru ? Math.sin(faz + (i > 0 ? Math.PI : 0)) : 0;
        var fx = sx + i * 3 + sw * 6 * yon, fy = sy - Math.max(0, Math.cos(faz + (i > 0 ? Math.PI : 0))) * (yuru ? 3 : 0);
        g.strokeStyle = "#1f2937"; g.lineWidth = 4.6; g.beginPath(); g.moveTo(sx + i * 3, kalca); g.lineTo(fx, fy - 1.5); g.stroke();
        g.fillStyle = "#0f1520"; g.beginPath(); g.ellipse(fx + yon * 1.5, fy - 0.5, 3.4, 1.9, 0, 0, 7); g.fill();
      }
    }
    var ust = kalca - 20;
    /* kollar (arkada kalan) */
    function kol(ox, hx, hy, renk) {
      g.strokeStyle = renk || k.ceket; g.lineWidth = 4.2; g.beginPath(); g.moveTo(sx + ox, ust + 4.5); g.lineTo(hx, hy); g.stroke();
      g.fillStyle = k.ten; g.beginPath(); g.arc(hx, hy, 2.3, 0, 7); g.fill();
    }
    var solH, sagH, sal = yuru ? Math.sin(faz) * 5 : 0;
    solH = [sx - 8 - sal * 0.3 * yon, ust + 17 + Math.abs(sal) * 0.2]; sagH = [sx + 8 + sal * 0.3 * yon, ust + 17 + Math.abs(sal) * 0.2];
    if (poz === "yaz" || poz === "hizli") { var hz = poz === "hizli" ? 16 : 8; solH = [sx - 5, ust + 16 + Math.sin(t * hz) * 1.3]; sagH = [sx + 5, ust + 16 + Math.cos(t * hz * 1.1) * 1.3]; }
    if (poz === "tasi" || poz === "birak") { solH = [sx + yon * 3, ust + 13]; sagH = [sx + yon * 10, ust + 13]; }
    if (poz === "nobet") { solH = [sx + 4, ust + 11]; sagH = [sx - 4, ust + 12]; }
    if (poz === "dur") { sagH = [sx + yon * 15, ust - 1 + Math.sin(t * 6) * 1]; solH = [sx - yon * 8, ust + 17]; }
    if (poz === "dusun") { sagH = [sx + yon * 3, ust - 2]; solH = [sx + yon * 5, ust + 10]; }
    if (poz === "kahve") { var ic = (Math.sin(t * 1.2) + 1) / 2; sagH = [sx + yon * 6, ust + 12 - ic * 12]; solH = [sx - yon * 6, ust + 16]; }
    if (poz === "as" || poz === "ciz") { sagH = [sx + yon * 11 + Math.sin(t * 5) * 2, ust - 5 + Math.cos(t * 4) * 2.5]; solH = [sx - yon * 8, ust + 17]; }
    if (poz === "sun" || poz === "goster") { sagH = [sx + yon * 15, ust + 3]; solH = [sx - yon * 8, ust + 17]; }
    if (poz === "not") { solH = [sx - 3, ust + 13]; sagH = [sx + 4, ust + 12 + Math.sin(t * 9) * 1]; }
    /* gövde */
    rr(sx - 8, ust, 16, 21.5, 5.5); g.fillStyle = k.ceket; g.fill();
    if (on) {
      g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(sx - 4, ust); g.lineTo(sx + 4, ust); g.lineTo(sx, ust + 10); g.closePath(); g.fill();
      g.strokeStyle = "#c9842a"; g.lineWidth = 2.2; g.beginPath(); g.moveTo(sx, ust + 2); g.lineTo(sx, ust + 10); g.stroke();
    } else {
      g.strokeStyle = "rgba(0,0,0,.18)"; g.lineWidth = 1; g.beginPath(); g.moveTo(sx, ust + 5); g.lineTo(sx, ust + 20); g.stroke();
    }
    kol(-7, solH[0], solH[1]); kol(7, sagH[0], sagH[1]);
    /* elde taşınan */
    if (poz === "tasi" || poz === "birak") { g.fillStyle = a.id === "news" ? "#ffffff" : "#f2c94c"; g.strokeStyle = "rgba(21,30,45,.35)"; g.lineWidth = 1; rr(sx + yon * 2 - 1, ust + 6, yon > 0 ? 12 : 12, 9, 1.5); g.fill(); g.stroke(); }
    if (poz === "kahve") { g.fillStyle = "#fff"; rr(sagH[0] - 2.5, sagH[1] - 6, 5.5, 6, 1.3); g.fill(); }
    if (poz === "not") { g.fillStyle = "#fff"; g.strokeStyle = "rgba(21,30,45,.35)"; rr(sx - 6, ust + 7, 11, 8, 1.2); g.fill(); g.stroke(); }
    if (poz === "ciz") { g.strokeStyle = "#151e2d"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(sagH[0], sagH[1]); g.lineTo(sagH[0] + yon * 3, sagH[1] - 4); g.stroke(); }
    /* baş */
    var by = ust - 7 + (poz === "dusun" ? 0.5 : 0);
    g.fillStyle = k.ten; g.fillRect(sx - 2.5, ust - 2.5, 5, 4);
    g.beginPath(); g.arc(sx, by, 7, 0, 7); g.fillStyle = on ? k.ten : k.sac; g.fill();
    if (on) {
      g.fillStyle = k.sac; g.beginPath(); g.arc(sx, by - 0.5, 7.3, Math.PI * 1.02, Math.PI * 1.98); g.quadraticCurveTo(sx + yon * 1, by - 5.5, sx - 7.2, by - 0.6); g.fill();
      g.fillStyle = "#151e2d"; g.beginPath(); g.arc(sx - 2.5 + yon * 0.8, by + 0.8, 0.95, 0, 7); g.arc(sx + 2.5 + yon * 0.8, by + 0.8, 0.95, 0, 7); g.fill();
    } else {
      g.fillStyle = k.ten; g.beginPath(); g.arc(sx - 7 * 0.92, by + 1, 1.5, 0, 7); g.arc(sx + 7 * 0.92, by + 1, 1.5, 0, 7); g.fill();
    }
    g.restore();
    a.ekran = [sx, sy + (by - 9 - sy) * BY, sy + (ust - sy) * BY];
  }
  function etiket(a) {
    var sx = a.ekran[0], sy = a.ekran[1] - 10, ad = a.veri.name;
    g.font = "600 11px " + FONT; g.textAlign = "left"; g.textBaseline = "middle";
    var w = g.measureText(ad).width + 24, sec = a.id === secili;
    rr(sx - w / 2, sy - 10, w, 19, 9.5); g.fillStyle = sec ? "#151e2d" : "rgba(255,255,255,.94)"; g.fill();
    if (!sec) { g.strokeStyle = "rgba(21,30,45,.18)"; g.lineWidth = 1; g.stroke(); }
    g.fillStyle = ST[a.veri.status] || "#56637a"; g.beginPath(); g.arc(sx - w / 2 + 10, sy - 0.5, 3.4, 0, 7); g.fill();
    g.fillStyle = sec ? "#fff" : "#151e2d"; g.fillText(ad, sx - w / 2 + 17, sy);
  }

  /* ---------- hareket ---------- */
  function adimBaslat(a) {
    var s = a.kim.tur[a.i];
    a.adim = s; a.yuruyor = false;
    if (s[0] === "otur") { a.oturuyor = true; a.x = a.kim.koltuk[0]; a.y = a.kim.koltuk[1]; a.on = true; a.yon = 1; a.poz = s[2]; a.kalan = s[1]; a.durumAd = "otur"; }
    else if (s[0] === "dur") { a.oturuyor = false; a.poz = s[2]; a.kalan = s[1]; var o = s[3] || {}; if (o.on !== undefined) a.on = o.on; if (o.yon) a.yon = o.yon; a.olay = o.olay; a.durumAd = s[2]; if (o.olay === "tahta") dunya.tahta = 0; }
    else { a.oturuyor = false; a.yuruyor = true; a.poz = s[3] || "yuru"; a.durumAd = s[3] || "git"; }
  }
  function ilerle(a, dt) {
    var s = a.adim;
    if (s[0] === "git") {
      var dx = s[1] - a.x, dy = s[2] - a.y, d = Math.sqrt(dx * dx + dy * dy), hiz = 1.55 * dt;
      if (d <= hiz) { a.x = s[1]; a.y = s[2]; sonraki(a); return; }
      a.x += dx / d * hiz; a.y += dy / d * hiz; a.faz += dt * 9;
      var ex = dx - dy, ey = dx + dy;
      if (Math.abs(ey) > 0.01) a.on = ey > 0;
      if (Math.abs(ex) > 0.01) a.yon = ex > 0 ? 1 : -1;
    } else {
      a.kalan -= dt;
      if (a.olay === "tahta") dunya.tahta = Math.min(1, dunya.tahta + dt / 5.2);
      if (a.kalan <= 0) {
        if (a.olay === "dosya") dunya.dosya = dunya.dosya >= 3 ? 1 : dunya.dosya + 1;
        if (a.olay === "kart") dunya.kart = dunya.kart >= 8 ? 2 : dunya.kart + 1;
        a.olay = null; sonraki(a);
      }
    }
  }
  function sonraki(a) { a.i = (a.i + 1) % a.kim.tur.length; adimBaslat(a); if (a.id === secili) simdiYaz(); }

  function kur(veri) {
    ajanlar = veri.agents.filter(function (v) { return KIM[v.id]; }).map(function (v, n) {
      var k = KIM[v.id], a = { id: v.id, veri: v, kim: k, i: 0, faz: n, x: 0, y: 0, on: true, yon: 1, ekran: [0, 0, 0] };
      if (k.bas) { a.x = k.bas[0]; a.y = k.bas[1]; } else { a.x = k.koltuk[0]; a.y = k.koltuk[1]; }
      adimBaslat(a);
      return a;
    });
    /* herkes aynı anda kalkmasın */
    var on = [0, 3.5, 2, 5, 1, 4];
    ajanlar.forEach(function (a, n) { var kalan = on[n % on.length]; while (kalan > 0) { var d = Math.min(0.05, kalan); ilerle(a, d); kalan -= d; } });
  }

  function ciz(t) {
    var dpr = window.devicePixelRatio || 1, cssW = cv.clientWidth || LW;
    var W = Math.round(cssW * dpr), H = Math.round(cssW * LH / LW * dpr);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    g.setTransform(W / LW, 0, 0, W / LW, 0, 0);
    g.clearRect(0, 0, LW, LH);
    /* levha gölgesi */
    
    duvarlar(t); zemin(t);
    var liste = [];
    function ekle(d, f) { liste.push([d, f]); }
    ekle(0.9, function () { saksi(0.6, 0.6, t); }); ekle(22.6, function () { saksi(13.3, 9.3, t); }); ekle(9.9, function () { saksi(0.6, 9.3, t); });
    ekle(5.9, function () { kahveKosesi(t); });
    ekle(10.3, tepsi); ekle(14.1, kuralPanosu); ekle(13.9, function () { bariyer(t); });
    ekle(14.8, function () { isiHaritasi(t); }); ekle(17.9, tahta);
    ekle(11.7 + 9.2, function () { robot(t); });
    ajanlar.forEach(function (a) {
      var k = a.kim;
      if (k.masa) {
        ekle(k.masa[0] + 0.9 + k.masa[1] + 0.45, function () { masaCiz(k.masa[0], k.masa[1], a.veri.status, t, a.poz === "hizli"); });
        ekle(k.koltuk[0] + k.koltuk[1] - 0.25, function () { koltukCiz(k.koltuk[0], k.koltuk[1] - 0.12); });
      }
      ekle(a.x + a.y, function () { kisiCiz(a, t); });
    });
    liste.sort(function (p, q) { return p[0] - q[0]; });
    liste.forEach(function (e) { e[1](); });
    ajanlar.forEach(etiket);
  }

  var son = 0;
  function kare(ms) {
    var dt = Math.min(0.05, (ms - son) / 1000 || 0); son = ms;
    if (oynuyor) {
      zaman += dt;
      ajanlar.forEach(function (a) { ilerle(a, dt); });
      dunya.mumT += dt;
      if (dunya.mumT > 1.3) { dunya.mumT = 0; var l = dunya.mum[dunya.mum.length - 1][1], n = Math.max(24, Math.min(92, l + (Math.sin(zaman * 0.9) * 8 + Math.cos(zaman * 2.3) * 6))); dunya.mum.shift(); dunya.mum.push([l, n]); }
      ciz(zaman);
    }
    requestAnimationFrame(kare);
  }

  /* ---------- sayfa ---------- */
  function simdiYaz() {
    var el = $("simdi"), a = ajanlar.find(function (x) { return x.id === secili; });
    if (!el || !a) return;
    var soz = a.kim.soz[a.durumAd] || a.kim.soz[a.adim[0]] || "";
    el.innerHTML = "<b>Sahnede şu an:</b> " + esc(soz) + ".";
  }
  function sec(id) {
    var a = ajanlar.find(function (x) { return x.id === id; });
    if (!a) return;
    secili = id;
    var v = a.veri;
    $("dosya").className = "dosya s-" + v.status;
    $("dosya").innerHTML =
      "<div><h2>" + esc(v.name) + '</h2><p class="rol">' + esc(v.role) + "</p></div>" +
      '<div><span class="hap">' + esc(v.statusLabel) + "</span></div>" +
      '<p class="ne">Son kayıt ' + esc(v.updated) + "</p>" +
      "<p>" + esc(v.summary) + "</p>" +
      "<ul>" + v.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" +
      '<p class="simdi" id="simdi"></p>';
    simdiYaz();
    document.querySelectorAll(".masa").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-id") === id ? "true" : "false"); });
    if (!oynuyor) ciz(zaman);
  }

  function basla(veri) {
    kur(veri);
    var say = {}; veri.agents.forEach(function (v) { say[v.status] = (say[v.status] || 0) + 1; });
    $("ozet").textContent = "Cam ofiste " + veri.agents.length + " çalışan var. " + (say.done || 0) + " masa işini bitirdi, " + (say.watch || 0) + " masa izlemede, " + (say.wait || 0) + " karar bekliyor. Emir çıkışının önünde Risk Koruma nöbette.";
    $("masalar").innerHTML = veri.agents.map(function (v) {
      return '<button type="button" class="masa s-' + esc(v.status) + '" data-id="' + esc(v.id) + '" aria-pressed="false" style="--renk:' + ((KIM[v.id] || {}).ceket || "#56637a") + '">' +
        '<span class="ad">' + esc(v.name) + '</span><span class="hap">' + esc(v.statusLabel) + '</span><span class="is">' + esc(v.task) + "</span></button>";
    }).join("");
    $("dipnot").textContent = "Son kayıt " + veri.updatedLabel + ". Kaynak: " + veri.source + ". Yatırım tavsiyesi değildir. Emir gönderilmedi.";
    $("masalar").addEventListener("click", function (e) { var b = e.target.closest(".masa"); if (b) sec(b.getAttribute("data-id")); });
    cv.addEventListener("click", function (e) {
      var r = cv.getBoundingClientRect(), k = LW / r.width, mx = (e.clientX - r.left) * k, my = (e.clientY - r.top) * k, en = null, enD = 46;
      ajanlar.forEach(function (a) { var d = Math.hypot(mx - a.ekran[0], my - (a.ekran[2] + 6)); if (d < enD) { enD = d; en = a; } });
      if (en) sec(en.id);
    });
    $("oynat").addEventListener("click", function () {
      oynuyor = !oynuyor;
      this.textContent = oynuyor ? "Durdur" : "Oynat"; this.setAttribute("aria-pressed", oynuyor ? "true" : "false");
    });
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { oynuyor = false; $("oynat").textContent = "Oynat"; $("oynat").setAttribute("aria-pressed", "false"); }
    window.addEventListener("resize", function () { ciz(zaman); });
    ciz(0);
    sec(veri.agents[0].id);
    requestAnimationFrame(kare);
    window.__ofis = { ilerlet: function (sn) { for (var t = 0; t < sn; t += 0.04) { zaman += 0.04; ajanlar.forEach(function (a) { ilerle(a, 0.04); }); } ciz(zaman); } };
  }

  var hazir = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.all([fetch("agents.json", { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error("missing"); return r.json(); }), hazir])
    .then(function (v) { basla(v[0]); })
    .catch(function () { $("ozet").textContent = "Ajan kayıtları yüklenemedi. agents.json bu klasörde durmalı."; });
})();
