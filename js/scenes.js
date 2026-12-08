/* Sahne arka planları. Her çağrıda süsler rastgele yerleşir. */
(function (root) {
  'use strict';
  var NAMES = { park: "Park", deniz: "Deniz kenarı", istanbul: "İstanbul akşamı", uzay: "Uzay", gece: "Gece bahçesi", mutfak: "Mutfak", ev: "Ev", orman: "Orman" };

  function bg(sc, rng) {
    var R = function (a, b) { return (a + rng() * (b - a)).toFixed(1); };
    var s = "", i, x, y;
    function cloud() { var cx = +R(40, 640), cy = +R(30, 110); return '<g fill="#ffffff"><ellipse cx="' + cx + '" cy="' + cy + '" rx="30" ry="14"/><ellipse cx="' + (cx + 20) + '" cy="' + (cy - 9) + '" rx="20" ry="14"/></g>'; }
    function stars(n) { var t = ""; for (var k = 0; k < n; k++) t += '<circle cx="' + R(5, 675) + '" cy="' + R(5, 260) + '" r="' + R(1, 2.6) + '" fill="#FFF6C8"/>'; return t; }
    function bird(bx, by, c) { return '<path d="M' + (bx - 10) + ' ' + by + ' Q' + (bx - 5) + ' ' + (by - 6) + ' ' + bx + ' ' + by + ' Q' + (bx + 5) + ' ' + (by - 6) + ' ' + (bx + 10) + ' ' + by + '" fill="none" stroke="' + c + '" stroke-width="2"/>'; }
    switch (sc) {
      case "park":
        s = '<rect width="680" height="420" fill="#CFEAF7"/><circle cx="' + R(500, 630) + '" cy="' + R(45, 80) + '" r="30" fill="#FFD25A"/>' + cloud() + cloud() + cloud() +
          '<path d="M0 340 Q170 305 340 330 Q510 350 680 322 L680 420 L0 420Z" fill="#9BD17C"/>';
        for (i = 0; i < 2; i++) { x = i ? +R(610, 650) : +R(30, 60); y = +R(250, 280); s += '<rect x="' + (x - 6) + '" y="' + y + '" width="12" height="70" fill="#8A5A3B"/><circle cx="' + x + '" cy="' + (y - 10) + '" r="34" fill="#5DAA5A"/><circle cx="' + (x - 14) + '" cy="' + (y + 6) + '" r="22" fill="#6CBF66"/>'; }
        for (i = 0; i < 14; i++) s += '<circle cx="' + R(10, 670) + '" cy="' + R(350, 410) + '" r="4" fill="' + ["#F28BB1", "#FFD25A", "#ffffff"][i % 3] + '"/>';
        break;
      case "deniz":
        s = '<rect width="680" height="420" fill="#BEE6F6"/><circle cx="' + R(80, 600) + '" cy="' + R(40, 70) + '" r="28" fill="#FFD25A"/>' + cloud() + cloud() +
          '<rect y="230" width="680" height="110" fill="#4FA3D1"/><path d="M0 250' + (function () { var t = ""; for (var k = 20; k <= 680; k += 40) t += ' Q' + (k) + ' 244 ' + (k + 20) + ' 250'; return t; })() + '" fill="none" stroke="#ffffff88" stroke-width="3"/>' +
          '<path d="M0 330 Q340 312 680 330 L680 420 L0 420Z" fill="#F1D9A6"/>';
        for (i = 0; i < 3; i++) s += bird(+R(60, 620), +R(110, 190), "#4A4A4A");
        s += '<g transform="translate(' + R(560, 620) + ' 380)"><path d="M-16 0 L0 -30 L16 0 Z" fill="#E8574C"/><rect x="-20" y="0" width="40" height="14" rx="4" fill="#F4C542"/></g>';
        break;
      case "istanbul":
        s = '<rect width="680" height="420" fill="#FFD9B0"/><rect width="680" height="90" fill="#FFC79A"/><circle cx="' + R(300, 420) + '" cy="200" r="40" fill="#FF9F6B"/>' +
          '<g fill="#8A6E9A"><rect x="70" y="120" width="34" height="120"/><path d="M64 122 L87 80 L110 122 Z"/><rect x="200" y="200" width="120" height="40"/><circle cx="260" cy="200" r="34"/>' +
          '<rect x="196" y="140" width="7" height="100"/><rect x="317" y="140" width="7" height="100"/><path d="M193 142 L199 118 L206 142 Z"/><path d="M314 142 L320 118 L327 142 Z"/>' +
          '<rect x="470" y="210" width="160" height="30"/><circle cx="550" cy="212" r="22"/></g>' +
          '<rect y="240" width="680" height="95" fill="#5E8FC0"/><path d="M' + R(380, 480) + ' 290 l60 0 l-10 16 l-40 0 Z" fill="#ffffff"/><rect y="335" width="680" height="85" fill="#D9B48A"/>';
        for (i = 0; i < 3; i++) s += bird(+R(140, 640), +R(60, 140), "#5A4A5A");
        break;
      case "uzay":
        s = '<rect width="680" height="420" fill="#1F2350"/>' + stars(70) + '<circle cx="' + R(480, 620) + '" cy="' + R(60, 110) + '" r="40" fill="#E8774E"/>' +
          '<ellipse cx="' + R(120, 260) + '" cy="' + R(60, 120) + '" rx="26" ry="26" fill="#8F7FE0"/><path d="M0 330 Q340 300 680 330 L680 420 L0 420Z" fill="#8C86A8"/>';
        for (i = 0; i < 6; i++) s += '<ellipse cx="' + R(20, 660) + '" cy="' + R(350, 405) + '" rx="' + R(12, 26) + '" ry="5" fill="#6F6990"/>';
        break;
      case "gece":
        s = '<rect width="680" height="420" fill="#2B3A67"/>' + stars(40) + '<circle cx="' + R(480, 620) + '" cy="' + R(50, 90) + '" r="28" fill="#FFF3C4"/>' +
          '<path d="M0 335 Q170 315 340 335 Q510 352 680 330 L680 420 L0 420Z" fill="#3E6B4A"/>';
        for (i = 0; i < 14; i++) s += '<circle cx="' + R(10, 670) + '" cy="' + R(180, 330) + '" r="3" fill="#F9E46B"/>';
        break;
      case "mutfak":
        s = '<rect width="680" height="420" fill="#FCE9D8"/>';
        for (y = 170; y < 300; y += 22) for (x = (y / 22) % 2 ? 0 : 11; x < 680; x += 22) s += '<rect x="' + x + '" y="' + y + '" width="20" height="20" fill="' + (rng() < 0.15 ? "#F5C4B3" : "#FFF6EE") + '"/>';
        x = +R(60, 420);
        s += '<rect x="' + x + '" y="40" width="160" height="110" rx="8" fill="#BEE6F6" stroke="#C98E5A" stroke-width="8"/><path d="M' + (x + 80) + ' 40 L' + (x + 80) + ' 150 M' + x + ' 95 L' + (x + 160) + ' 95" stroke="#C98E5A" stroke-width="6"/>' +
          '<rect x="0" y="300" width="680" height="120" fill="#C98E5A"/><rect x="0" y="292" width="680" height="14" fill="#E8B77D"/>' +
          '<rect x="' + R(470, 560) + '" y="190" width="100" height="100" rx="8" fill="#5F5E5A"/><circle cx="' + 0 + '" cy="0" r="0"/>';
        for (i = 0; i < 4; i++) { x = +R(20, 640); s += '<rect x="' + x + '" y="262" width="22" height="30" rx="5" fill="' + ["#E57FA6", "#F0C24A", "#3BAE8F", "#8F7FE0"][i] + '"/>'; }
        break;
      case "ev":
        s = '<rect width="680" height="420" fill="#E9E1F7"/><rect y="320" width="680" height="100" fill="#D9B48A"/>';
        x = +R(400, 520);
        s += '<rect x="' + x + '" y="50" width="130" height="150" rx="6" fill="#CFEAF7" stroke="#FFFFFF" stroke-width="8"/>' +
          '<rect x="' + R(40, 200) + '" y="70" width="90" height="70" rx="4" fill="#FFF6C8" stroke="#C98E5A" stroke-width="5"/>' +
          '<ellipse cx="340" cy="385" rx="200" ry="22" fill="' + ["#E57FA6", "#8F7FE0", "#3BAE8F"][Math.floor(rng() * 3)] + '" opacity="0.6"/>' +
          '<rect x="' + R(560, 620) + '" y="200" width="8" height="120" fill="#5F5E5A"/>';
        break;
      case "orman":
        s = '<rect width="680" height="420" fill="#CDEBD8"/><circle cx="' + R(60, 620) + '" cy="' + R(40, 70) + '" r="26" fill="#FFE38A"/>';
        for (i = 0; i < 9; i++) { x = +R(0, 680); y = +R(200, 260); var g = ["#3E7D4A", "#4E9A5A", "#2F6B3E"][i % 3]; s += '<rect x="' + (x - 5) + '" y="' + (y + 50) + '" width="10" height="50" fill="#7A4E2E"/><path d="M' + (x - 40) + ' ' + (y + 60) + ' L' + x + ' ' + (y - 50) + ' L' + (x + 40) + ' ' + (y + 60) + ' Z" fill="' + g + '"/>'; }
        s += '<path d="M0 330 Q340 305 680 330 L680 420 L0 420Z" fill="#7FBF6A"/>';
        for (i = 0; i < 5; i++) { x = +R(20, 660); y = +R(350, 400); s += '<rect x="' + (x - 3) + '" y="' + y + '" width="6" height="10" fill="#fff"/><path d="M' + (x - 10) + ' ' + y + ' Q' + x + ' ' + (y - 14) + ' ' + (x + 10) + ' ' + y + ' Z" fill="#E8574C"/>'; }
        break;
    }
    return s;
  }

  function place(inner, cx, s) { return '<g transform="translate(' + (cx - 100 * s) + ' ' + (384 - 330 * s) + ') scale(' + s + ')">' + inner + '</g>'; }

  /* people: true ise Arya, Laren ve Hala sahnede durur */
  function svg(id, rng, people) {
    var defs = "", body = bg(id, rng);
    if (people) {
      var h = root.AG.avatar.parts("hala"), a = root.AG.avatar.parts("arya"), l = root.AG.avatar.parts("laren");
      defs = h.defs + a.defs + l.defs;
      body += place(h.body, 520, 0.98) + place(a.body, 170, 0.84) + place(l.body, 345, 0.6);
    }
    return '<svg viewBox="0 0 680 420" preserveAspectRatio="' + (people ? 'xMidYMax meet' : 'xMidYMid slice') + '" role="img" aria-label="' + NAMES[id] + '"><defs>' + defs + '</defs>' + body + '</svg>';
  }

  root.AG = root.AG || {};
  root.AG.scenes = { svg: svg, ids: Object.keys(NAMES), names: NAMES };
})(this);
