/* Arya, Laren ve Gözde Hala avatarlarını çizer (SVG). Ayarlar: js/content.js -> people */
(function (root) {
  'use strict';
  var SKIN = { "açık": "#F7DCC6", "buğday": "#EBC39E", "bronz": "#D4A276", "esmer": "#B98A5E", "kahve": "#8D5A3B", "koyu": "#5E3A24" };
  var HAIR = { "kahverengi": "#5A3825", "koyu kahve": "#3B2416", "siyah": "#1E1A18", "kızıl": "#8A3B1E", "sarı": "#D9B060", "açık kahve": "#8B6440", "gri": "#A8A39A" };
  var EYES = { "kahve": "#4A2E1C", "ela": "#7A5A2A", "yeşil": "#3E6B3A", "mavi": "#3A6FA8", "gri": "#6B7378" };
  var OUT = { "pembe": "#E57FA6", "mor": "#8F7FE0", "turkuaz": "#3BAE8F", "mercan": "#E8774E", "mavi": "#4E8FDB", "sarı": "#F0C24A", "kırmızı": "#D9534F" };
  var uid = 0;

  function col(map, k, d) { return map[k] || d; }

  function pattern(id, p) {
    var c = col(OUT, p.outfit, "#E57FA6");
    var deco = p.pat === "puantiye" ? '<circle cx="7" cy="7" r="2.6" fill="#ffffff99"/>' : '<rect width="14" height="5" fill="#ffffff70"/>';
    return '<pattern id="' + id + '" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="' + c + '"/>' + deco + '</pattern>';
  }
  function curls(c, r) {
    var s = "";
    for (var a = 0; a < 360; a += 24) { var t = a * Math.PI / 180; s += '<circle cx="' + (r * Math.cos(t)).toFixed(1) + '" cy="' + (-6 + r * Math.sin(t)).toFixed(1) + '" r="21" fill="' + c + '"/>'; }
    return s;
  }
  function hairBack(p) {
    var h = col(HAIR, p.hair, "#5A3825"), cap = '<path d="M-56 -2 Q-56 -68 0 -68 Q56 -68 56 -2 Z" fill="' + h + '"/>';
    switch (p.style) {
      case "uzun": return '<path d="M-60 -4 Q-60 -72 0 -72 Q60 -72 60 -4 L68 118 Q0 134 -68 118 Z" fill="' + h + '"/>';
      case "dalgalı": return '<path d="M-60 -4 Q-60 -72 0 -72 Q60 -72 60 -4 Q74 30 62 60 Q76 90 60 110 Q0 126 -60 110 Q-76 90 -62 60 Q-74 30 -60 -4 Z" fill="' + h + '"/>';
      case "küt": return '<path d="M-62 -4 Q-62 -72 0 -72 Q62 -72 62 -4 L64 52 Q0 66 -64 52 Z" fill="' + h + '"/>';
      case "at kuyruğu": return '<ellipse cx="70" cy="18" rx="17" ry="50" fill="' + h + '"/>' + cap;
      case "topuz": return '<circle cx="0" cy="-72" r="26" fill="' + h + '"/>' + cap;
      case "kıvırcık": return curls(h, 62);
      default: return cap;
    }
  }
  function headFront(p) {
    var sk = col(SKIN, p.skin, "#EBC39E"), h = col(HAIR, p.hair, "#5A3825"), e = col(EYES, p.eyes, "#4A2E1C"), o = col(OUT, p.outfit, "#E57FA6"), x = p.extra || "";
    var bangs = p.style === "kıvırcık"
      ? '<path d="M-52 -10 Q-46 -60 0 -60 Q46 -60 52 -10 Q30 -38 0 -38 Q-30 -38 -52 -10 Z" fill="' + h + '"/>'
      : '<path d="M-55 2 Q-55 -64 0 -64 Q55 -64 55 2 Q44 -32 8 -38 Q-26 -36 -43 -8 Z" fill="' + h + '"/>';
    var s = '<circle cx="-56" cy="8" r="10" fill="' + sk + '"/><circle cx="56" cy="8" r="10" fill="' + sk + '"/><circle r="56" fill="' + sk + '"/>' + bangs +
      '<path d="M-30 -46 Q-8 -58 18 -54" fill="none" stroke="#ffffff55" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M-31 -6 Q-21 -12 -11 -6 M11 -6 Q21 -12 31 -6" fill="none" stroke="' + h + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<g class="eyes"><ellipse cx="-21" cy="10" rx="7.5" ry="10" fill="' + e + '"/><ellipse cx="21" cy="10" rx="7.5" ry="10" fill="' + e + '"/>' +
      '<circle cx="-18.5" cy="6" r="3" fill="#fff"/><circle cx="23.5" cy="6" r="3" fill="#fff"/><circle cx="-23" cy="14" r="1.4" fill="#fff"/><circle cx="19" cy="14" r="1.4" fill="#fff"/></g>' +
      '<path d="M-29 2 L-33 -2 M29 2 L33 -2" stroke="#2A1D16" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M-3 22 Q0 25 3 22" fill="none" stroke="#B27A5E" stroke-width="2" stroke-linecap="round"/>' +
      '<ellipse cx="-34" cy="28" rx="9" ry="6" fill="#F28B9B" opacity="0.5"/><ellipse cx="34" cy="28" rx="9" ry="6" fill="#F28B9B" opacity="0.5"/>' +
      '<path d="M-12 31 Q0 46 12 31 Z" fill="#B3473E"/><path d="M-6 38 Q0 44 6 38" fill="#F0838A"/>';
    if (x.indexOf("gözlük") >= 0) s += '<g fill="#ffffff30" stroke="#3A2E2A" stroke-width="3"><circle cx="-21" cy="9" r="15"/><circle cx="21" cy="9" r="15"/></g><path d="M-6 8 Q0 4 6 8" fill="none" stroke="#3A2E2A" stroke-width="3"/>';
    if (x === "saç bandı") s += '<path d="M-52 -22 Q0 -76 52 -22" fill="none" stroke="' + o + '" stroke-width="9" stroke-linecap="round"/>';
    if (x === "fiyonk") s += '<g fill="' + o + '"><path d="M40 -52 L18 -66 L20 -38 Z"/><path d="M40 -52 L62 -66 L60 -38 Z"/><circle cx="40" cy="-52" r="7"/></g>';
    if (x === "taç") s += '<path d="M-26 -60 L-26 -84 L-13 -70 L0 -90 L13 -70 L26 -84 L26 -60 Z" fill="#F4C542" stroke="#C99A1E" stroke-width="2"/><circle cx="0" cy="-74" r="4" fill="#E8574C"/>';
    if (x.indexOf("çiçek") >= 0) {
      for (var a = 0; a < 360; a += 72) { var t = a * Math.PI / 180; s += '<circle cx="' + (42 + 9 * Math.cos(t)).toFixed(1) + '" cy="' + (-44 + 9 * Math.sin(t)).toFixed(1) + '" r="7" fill="' + o + '"/>'; }
      s += '<circle cx="42" cy="-44" r="5" fill="#F4C542"/>';
    }
    return s;
  }
  function figure(p, fill) {
    var sk = col(SKIN, p.skin, "#EBC39E"), ad = p.kind === "adult", le = ad ? 326 : 300, hs = ad ? 0.88 : 1, hy = ad ? 112 : 106;
    var H = 'translate(100 ' + hy + ') scale(' + hs + ')';
    var s = '<g transform="' + H + '">' + hairBack(p) + '</g>';
    if (p.type === "elbise") s += '<rect x="79" y="230" width="16" height="' + (le - 236) + '" rx="7" fill="' + sk + '"/><rect x="105" y="230" width="16" height="' + (le - 236) + '" rx="7" fill="' + sk + '"/>';
    else s += '<rect x="75" y="200" width="22" height="' + (le - 204) + '" rx="8" fill="#4C6A9C"/><rect x="103" y="200" width="22" height="' + (le - 204) + '" rx="8" fill="#4C6A9C"/>';
    var shoe = ad ? "#3A2E2A" : "#E2574C", ae = ad ? 236 : 226;
    s += '<ellipse cx="84" cy="' + le + '" rx="15" ry="8" fill="' + shoe + '"/><ellipse cx="116" cy="' + le + '" rx="15" ry="8" fill="' + shoe + '"/>';
    s += '<path d="M74 166 Q52 196 58 ' + ae + '" fill="none" stroke="' + fill + '" stroke-width="17" stroke-linecap="round"/><path d="M126 166 Q148 196 142 ' + ae + '" fill="none" stroke="' + fill + '" stroke-width="17" stroke-linecap="round"/>';
    s += '<circle cx="58" cy="' + (ae + 6) + '" r="9" fill="' + sk + '"/><circle cx="142" cy="' + (ae + 6) + '" r="9" fill="' + sk + '"/><rect x="90" y="146" width="20" height="20" fill="' + sk + '"/>';
    s += p.type === "elbise" ? '<path d="M72 160 Q100 150 128 160 L148 246 Q100 258 52 246 Z" fill="' + fill + '"/>' : '<path d="M72 160 Q100 150 128 160 L133 210 Q100 218 67 210 Z" fill="' + fill + '"/>';
    s += '<path d="M86 158 Q100 172 114 158" fill="none" stroke="#ffffffaa" stroke-width="4" stroke-linecap="round"/>';
    return s + '<g transform="' + H + '">' + headFront(p) + '</g>';
  }
  function baby(p, fill) {
    var sk = col(SKIN, p.skin, "#EBC39E"), h = col(HAIR, p.hair, "#5A3825"), e = col(EYES, p.eyes, "#4A2E1C"), o = col(OUT, p.outfit, "#F0C24A");
    var s = '<ellipse cx="70" cy="314" rx="24" ry="14" fill="' + fill + '"/><ellipse cx="130" cy="314" rx="24" ry="14" fill="' + fill + '"/><circle cx="48" cy="316" r="11" fill="' + sk + '"/><circle cx="152" cy="316" r="11" fill="' + sk + '"/>' +
      '<ellipse cx="100" cy="270" rx="50" ry="46" fill="' + fill + '"/><ellipse cx="54" cy="262" rx="13" ry="24" fill="' + fill + '" transform="rotate(20 54 262)"/><ellipse cx="146" cy="262" rx="13" ry="24" fill="' + fill + '" transform="rotate(-20 146 262)"/>' +
      '<circle cx="50" cy="284" r="10" fill="' + sk + '"/><circle cx="150" cy="284" r="10" fill="' + sk + '"/>' +
      '<g transform="translate(100 180)"><circle cx="-54" cy="6" r="10" fill="' + sk + '"/><circle cx="54" cy="6" r="10" fill="' + sk + '"/><circle r="56" fill="' + sk + '"/>' +
      '<path d="M-4 -54 Q-2 -74 14 -70 Q22 -60 10 -56" fill="none" stroke="' + h + '" stroke-width="5" stroke-linecap="round"/>' +
      '<g class="eyes"><circle cx="-20" cy="8" r="9" fill="' + e + '"/><circle cx="20" cy="8" r="9" fill="' + e + '"/><circle cx="-17" cy="4" r="3.2" fill="#fff"/><circle cx="23" cy="4" r="3.2" fill="#fff"/></g>' +
      '<ellipse cx="-34" cy="26" rx="10" ry="7" fill="#F28B9B" opacity="0.55"/><ellipse cx="34" cy="26" rx="10" ry="7" fill="#F28B9B" opacity="0.55"/><circle cx="0" cy="20" r="2.5" fill="#D9A285"/>';
    if (p.extra === "emzik") s += '<ellipse cx="0" cy="36" rx="13" ry="8" fill="' + o + '"/><circle cx="0" cy="36" r="5" fill="#ffffffcc"/>';
    else s += '<path d="M-9 32 Q0 41 9 32" fill="none" stroke="#B3473E" stroke-width="3" stroke-linecap="round"/>';
    if (p.extra === "bere") s += '<path d="M-56 -8 Q-56 -66 0 -66 Q56 -66 56 -8 Q0 -26 -56 -8 Z" fill="' + fill + '"/><rect x="-58" y="-20" width="116" height="14" rx="7" fill="' + o + '"/><circle cx="0" cy="-70" r="12" fill="#fff"/>';
    if (p.extra === "fiyonk") s += '<g fill="' + o + '"><path d="M18 -58 L2 -68 L4 -48 Z"/><path d="M18 -58 L34 -68 L32 -48 Z"/><circle cx="18" cy="-58" r="5"/></g>';
    return s + '</g>';
  }

  /* Bir kişiyi sahne içine gömmek için: {defs, body} (200x330 koordinat) */
  function parts(key) {
    var p = root.AG.content.people[key];
    var id = 'pat-' + key + '-' + (uid++);
    var fill = p.pat && p.pat !== "düz" ? 'url(#' + id + ')' : col(OUT, p.outfit, "#E57FA6");
    return { defs: pattern(id, p), body: p.kind === "baby" ? baby(p, fill) : figure(p, fill) };
  }
  /* Tek başına SVG. crop: "head" sadece yüz */
  function svg(key, crop) {
    var pr = parts(key);
    var baby = root.AG.content.people[key].kind === "baby";
    var vb = crop === "head" ? (baby ? "30 100 140 140" : "25 20 150 160") : (crop === "fit" && baby) ? "20 100 160 236" : "0 0 200 340";
    return '<svg viewBox="' + vb + '" class="avatar" role="img" aria-label="' + root.AG.content.people[key].name + '"><defs>' + pr.defs + '</defs>' + pr.body + '</svg>';
  }

  root.AG = root.AG || {};
  root.AG.avatar = { parts: parts, svg: svg };
})(this);
