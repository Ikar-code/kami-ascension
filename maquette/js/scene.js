/* Scène du village, dessinée en SVG à la main (procédural, graine fixe).
   Deux vues : "hameau" (palier I) et "vallee" (palier IV, avec zones de foi rivales). */
(function () {
  const K = (window.KAMI = window.KAMI || {});
  const W = 1600, H = 900, HOR = 420;      // dimensions et ligne d'horizon

  const mulberry = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const f = (n) => Math.round(n * 10) / 10;
  const sc = (y) => 0.5 + ((y - HOR) / 480) * 0.8;         // échelle selon la profondeur

  /* ---- éléments de décor ------------------------------------------------ */
  function ridge(rnd, base, amp, fill, opacity = 1, step = 70) {
    const pts = [];
    for (let x = -60, i = 0; x <= W + 120; x += step, i++) {
      const haut = i % 2 === 0;
      pts.push([x + (rnd() - 0.5) * step * 0.4, base - amp * (haut ? 0.45 + 0.55 * rnd() : 0.05 + 0.25 * rnd())]);
    }
    let d = `M-60 ${H} L${f(pts[0][0])} ${f(pts[0][1])}`;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
      d += ` Q${f((x0 + x1) / 2)} ${f(Math.min(y0, y1) - 8)} ${f(x1)} ${f(y1)}`;
    }
    d += ` L${W + 120} ${H}z`;
    return `<path d="${d}" fill="${fill}" opacity="${opacity}"/><path d="${d}" fill="url(#kami-hachure)" opacity="${opacity * 0.4}"/>`;
  }

  const brume = (y, h, o) => `<path d="M-40 ${y} Q300 ${y - h} 640 ${y} T1320 ${y} T1700 ${y - 6} V${y + h * 1.6} Q1300 ${y + h * 2.2} 800 ${y + h * 1.6} T-40 ${y + h * 1.8}z" fill="#e8e6e1" opacity="${o}" filter="url(#kami-blur)"/>`;

  function pin(x, y, s) {
    return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})">
      <path d="M0 0V-10" stroke="#8a8a8a" stroke-width="1.5"/>
      <path d="M0 -42L-12 -18H12z M0 -32L-15 -8H15z M0 -22L-18 0H18z" fill="#0d0d12" stroke="#8a8a8a" stroke-width="1.3" stroke-linejoin="round"/>
    </g>`;
  }

  function fumee(x, y, s) {
    return `<g class="fumee" transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 0 C-12 -30 14 -52 0 -86 C-10 -112 12 -130 4 -170" fill="none" stroke="#8a8a8a" stroke-width="9" stroke-linecap="round" opacity=".5" filter="url(#kami-blur)"/>
      <path d="M0 0 C-12 -30 14 -52 0 -86 C-10 -112 12 -130 4 -170" fill="none" stroke="#b4b1a9" stroke-width="3" stroke-linecap="round" opacity=".7"/>
      <path d="M-6 0 L6 0" stroke="#e8e6e1" stroke-width="2"/>
    </g>`;
  }

  function champ(cx, cy, w, h, rnd, zone = "") {
    // parallélogramme en perspective + rangées de plants
    const x1 = cx - w / 2, x2 = cx + w / 2, k = w * 0.07;
    let rows = "";
    const n = Math.max(3, Math.round(h / 14));
    for (let i = 1; i < n; i++) {
      const yy = cy - h / 2 + (h * i) / n, off = k * (1 - (2 * i) / n);
      rows += `<path d="M${f(x1 + off + 6)} ${f(yy)} H${f(x2 + off - 6)}" stroke="#e8e6e1" stroke-width="1" stroke-dasharray="2 7" opacity=".55"/>`;
    }
    return `<g>
      <path d="M${f(x1 + k)} ${f(cy - h / 2)} H${f(x2 + k)} L${f(x2 - k)} ${f(cy + h / 2)} H${f(x1 - k)}z" fill="#1d1d25" stroke="#8a8a8a" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M${f(x1 + k)} ${f(cy - h / 2)} H${f(x2 + k)} L${f(x2 - k)} ${f(cy + h / 2)} H${f(x1 - k)}z" fill="url(#kami-hachure-s)" opacity=".5"/>
      ${rows}${zone}
    </g>`;
  }

  function maison(x, y, s, v = 0) {
    const w = 86 * s, h = 34 * s, rh = 36 * s;
    const toit = `M${f(x - w * 0.8)} ${f(y - h + 8 * s)} Q${f(x - w * 0.32)} ${f(y - h - rh * 0.8)} ${f(x - w * 0.2)} ${f(y - h - rh)} L${f(x + w * 0.2)} ${f(y - h - rh)} Q${f(x + w * 0.32)} ${f(y - h - rh * 0.8)} ${f(x + w * 0.8)} ${f(y - h + 8 * s)} Q${f(x)} ${f(y - h - 4 * s)} ${f(x - w * 0.8)} ${f(y - h + 8 * s)}z`;
    return `<g>
      <ellipse cx="${f(x)}" cy="${f(y + 2 * s)}" rx="${f(w * 0.7)}" ry="${f(6 * s)}" fill="#000" opacity=".4"/>
      <rect x="${f(x - w / 2)}" y="${f(y - h)}" width="${f(w)}" height="${f(h)}" fill="#3b3b44" stroke="#e8e6e1" stroke-width="${f(1.4 * s + 0.3)}"/>
      <path d="M${f(x - w / 4)} ${f(y - h)} V${f(y)} M${f(x + w / 4)} ${f(y - h)} V${f(y)} M${f(x - w / 2)} ${f(y - h * 0.55)} H${f(x + w / 2)}" stroke="#e8e6e1" stroke-width="${f(0.8 * s + 0.2)}" opacity=".5"/>
      <rect x="${f(x - 7 * s + (v % 2 ? 14 * s : 0))}" y="${f(y - 22 * s)}" width="${f(13 * s)}" height="${f(22 * s)}" fill="#0d0d12"/>
      <path d="${toit}" fill="#0d0d12" stroke="#e8e6e1" stroke-width="${f(1.7 * s + 0.3)}" stroke-linejoin="round"/>
      <path d="${toit}" fill="url(#kami-hachure-s)" opacity=".7"/>
    </g>`;
  }

  function torii(x, y, s, couleur = "#8b1e2d") {
    const w = 120 * s, h = 150 * s;
    return `<g>
      <ellipse cx="${f(x)}" cy="${f(y + 3 * s)}" rx="${f(w * 0.6)}" ry="${f(8 * s)}" fill="#000" opacity=".45"/>
      <path d="M${f(x - w / 2 + 12 * s)} ${f(y)} V${f(y - h)} M${f(x + w / 2 - 12 * s)} ${f(y)} V${f(y - h)}" stroke="${couleur}" stroke-width="${f(11 * s)}" stroke-linecap="butt"/>
      <path d="M${f(x - w / 2 + 12 * s)} ${f(y)} V${f(y - h)} M${f(x + w / 2 - 12 * s)} ${f(y)} V${f(y - h)}" stroke="#e8e6e1" stroke-width="${f(1.2 * s + .3)}" opacity=".6" transform="translate(${f(-3.5 * s)} 0)"/>
      <path d="M${f(x - w / 2 + 6 * s)} ${f(y - h * 0.68)} H${f(x + w / 2 - 6 * s)}" stroke="${couleur}" stroke-width="${f(8 * s)}"/>
      <path d="M${f(x - w * 0.62)} ${f(y - h - 2 * s)} Q${f(x)} ${f(y - h - 18 * s)} ${f(x + w * 0.62)} ${f(y - h - 2 * s)} L${f(x + w * 0.56)} ${f(y - h + 10 * s)} H${f(x - w * 0.56)}z" fill="#0d0d12" stroke="#e8e6e1" stroke-width="${f(1.6 * s + .3)}" stroke-linejoin="round"/>
      <path d="M${f(x - w * 0.5)} ${f(y - h + 18 * s)} H${f(x + w * 0.5)}" stroke="#e8e6e1" stroke-width="${f(1.2 * s)}" opacity=".7"/>
    </g>`;
  }

  function sanctuaire(x, y, s) {
    const w = 70 * s, h = 36 * s;
    return `<g>
      <rect x="${f(x - w / 2)}" y="${f(y - h)}" width="${f(w)}" height="${f(h)}" fill="#3b3b44" stroke="#e8e6e1" stroke-width="${f(1.4 * s)}"/>
      <rect x="${f(x - 6 * s)}" y="${f(y - 20 * s)}" width="${f(12 * s)}" height="${f(20 * s)}" fill="#0d0d12"/>
      <path d="M${f(x - w * 0.72)} ${f(y - h + 6 * s)} Q${f(x - w * 0.3)} ${f(y - h - 30 * s)} ${f(x)} ${f(y - h - 34 * s)} Q${f(x + w * 0.3)} ${f(y - h - 30 * s)} ${f(x + w * 0.72)} ${f(y - h + 6 * s)} Q${f(x)} ${f(y - h - 3 * s)} ${f(x - w * 0.72)} ${f(y - h + 6 * s)}z" fill="#0d0d12" stroke="#e8e6e1" stroke-width="${f(1.6 * s)}" stroke-linejoin="round"/>
      <path d="M${f(x - w * 0.5)} ${f(y - h + 4 * s)} H${f(x + w * 0.5)}" stroke="#8b1e2d" stroke-width="${f(4 * s)}"/>
    </g>`;
  }

  /* anneaux de foi au sol (perspective : ry = rx * 0.27) */
  const anneau = (x, y, rx, cls = "") => `<ellipse class="${cls}" cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(rx * 0.27)}" fill="none"/>`;

  /* villageois : état = travail | priere | fuite | repos */
  function villageois(x, y, s, etat, id) {
    const robe = etat === "fuite" ? "#e8e6e1" : "#b4b1a9";
    let corps;
    if (etat === "priere") {
      corps = `<path d="M${-7 * s} 0 Q0 ${-18 * s} ${7 * s} 0z" fill="${robe}"/><circle cx="0" cy="${-17 * s}" r="${4.6 * s}" fill="#e8e6e1"/>
        <path d="M${-5 * s} ${-12 * s} Q0 ${-6 * s} ${5 * s} ${-12 * s}" stroke="#0d0d12" stroke-width="${1.3 * s}" fill="none"/>`;
    } else if (etat === "fuite") {
      corps = `<path d="M${-6 * s} 0 L${-3 * s} ${-24 * s} L${3 * s} ${-24 * s} L${9 * s} 0z" fill="${robe}" transform="skewX(-12)"/>
        <circle cx="${-2 * s}" cy="${-30 * s}" r="${4.6 * s}" fill="#e8e6e1"/>
        <path d="M${-4 * s} ${-22 * s} L${-12 * s} ${-34 * s} M${4 * s} ${-22 * s} L${12 * s} ${-34 * s}" stroke="${robe}" stroke-width="${2.4 * s}" stroke-linecap="round"/>`;
    } else if (etat === "travail") {
      corps = `<g transform="rotate(14)"><path d="M${-6 * s} 0 L${-3 * s} ${-24 * s} L${3 * s} ${-24 * s} L${6 * s} 0z" fill="${robe}"/>
        <circle cx="0" cy="${-29 * s}" r="${4.6 * s}" fill="#e8e6e1"/>
        <path d="M${-9 * s} ${-31 * s} L0 ${-39 * s} L${9 * s} ${-31 * s}z" fill="#0d0d12" stroke="#e8e6e1" stroke-width="${1 * s}"/>
        <path d="M${5 * s} ${-18 * s} L${16 * s} ${6 * s}" stroke="#e8e6e1" stroke-width="${1.4 * s}"/></g>`;
    } else {
      corps = `<path d="M${-6 * s} 0 L${-3 * s} ${-24 * s} L${3 * s} ${-24 * s} L${6 * s} 0z" fill="${robe}"/><circle cx="0" cy="${-29 * s}" r="${4.6 * s}" fill="#e8e6e1"/>
        <path d="M${-9 * s} ${-31 * s} L0 ${-39 * s} L${9 * s} ${-31 * s}z" fill="#0d0d12" stroke="#e8e6e1" stroke-width="${1 * s}"/>`;
    }
    return `<g class="villageois" data-id="${id}" tabindex="0" role="button" aria-label="Villageois ${id}" transform="translate(${f(x)} ${f(y)})">
      <ellipse cx="0" cy="${1.5 * s}" rx="${9 * s}" ry="${2.6 * s}" fill="#000" opacity=".5"/>
      ${corps}
      <circle class="cible" cx="0" cy="${-16 * s}" r="${24 * s}" fill="transparent"/>
    </g>`;
  }

  /* données (fictives) des 10 villageois de départ */
  K.villageois = [
    { nom: "Haru", grade: "Paysan", etat: "Travailler", s: 0.5, p: 0, r: 0, h: 0.62 },
    { nom: "Ume", grade: "Paysanne", etat: "Prier", s: 0.72, p: 0, r: 0, h: 0.7 },
    { nom: "Kenji", grade: "Paysan", etat: "Travailler", s: 0.44, p: 0.08, r: 0, h: 0.55 },
    { nom: "Sora", grade: "Paysan", etat: "Travailler", s: 0.5, p: 0, r: 0, h: 0.66 },
    { nom: "Hana", grade: "Paysanne", etat: "Prier", s: 0.66, p: 0, r: 0, h: 0.74 },
    { nom: "Taro", grade: "Paysan", etat: "Travailler", s: 0.38, p: 0.1, r: 0.04, h: 0.48 },
    { nom: "Mio", grade: "Paysanne", etat: "Travailler", s: 0.52, p: 0, r: 0, h: 0.6 },
    { nom: "Ren", grade: "Paysan", etat: "Se reposer", s: 0.46, p: 0, r: 0, h: 0.58 },
    { nom: "Yuki", grade: "Paysanne", etat: "Prier", s: 0.6, p: 0, r: 0, h: 0.68 },
    { nom: "Daichi", grade: "Paysan", etat: "Travailler", s: 0.42, p: 0.05, r: 0, h: 0.5 },
  ];

  /* ---- assemblage -------------------------------------------------------- */
  function build(view) {
    const rnd = mulberry(view === "vallee" ? 9 : 42);
    const vallee = view === "vallee";
    let o = "";

    o += `<defs>
      <linearGradient id="sc-ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0a0f"/><stop offset="1" stop-color="#23232c"/></linearGradient>
      <linearGradient id="sc-sol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1c24"/><stop offset="1" stop-color="#0d0d12"/></linearGradient>
      <radialGradient id="sc-foi"><stop offset="0" stop-color="#8b1e2d" stop-opacity=".55"/><stop offset=".7" stop-color="#8b1e2d" stop-opacity=".22"/><stop offset="1" stop-color="#8b1e2d" stop-opacity="0"/></radialGradient>
      <radialGradient id="sc-glace"><stop offset="0" stop-color="#6bb3d1" stop-opacity=".5"/><stop offset=".7" stop-color="#6bb3d1" stop-opacity=".2"/><stop offset="1" stop-color="#6bb3d1" stop-opacity="0"/></radialGradient>
      <radialGradient id="sc-orbe"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".18" stop-color="#bfe3f2" stop-opacity=".95"/><stop offset=".45" stop-color="#6bb3d1" stop-opacity=".35"/><stop offset="1" stop-color="#6bb3d1" stop-opacity="0"/></radialGradient>
    </defs>`;

    // ciel + disque vermillon (écho de l'affiche)
    o += `<rect width="${W}" height="${H}" fill="url(#sc-ciel)"/>`;
    o += `<g filter="url(#kami-wash)"><circle cx="${vallee ? 640 : 1040}" cy="${vallee ? 230 : 250}" r="${vallee ? 150 : 190}" fill="#8b1e2d"/></g>`;
    o += `<circle cx="${vallee ? 640 : 1040}" cy="${vallee ? 230 : 250}" r="${vallee ? 176 : 222}" fill="none" stroke="#8b1e2d" stroke-width="1.5" stroke-dasharray="3 9" opacity=".8"/>`;
    o += `<circle cx="${vallee ? 640 : 1040}" cy="${vallee ? 230 : 250}" r="${vallee ? 206 : 256}" fill="none" stroke="#4b4b54" stroke-width="1"/>`;

    // montagnes lointaines
    o += ridge(rnd, HOR - 40, vallee ? 230 : 210, "#1f1f28", 1, 90);
    o += brume(HOR - 70, 30, 0.16);
    o += ridge(rnd, HOR + 6, vallee ? 150 : 120, "#2d2d37", 1, 70);
    o += brume(HOR - 4, 24, 0.2);

    // fumée à l'horizon (bandits annoncés)
    o += fumee(vallee ? 1480 : 250, HOR - 2, 0.9);
    if (!vallee) o += fumee(310, HOR + 2, 0.55);

    // sol
    o += `<path d="M-40 ${HOR + 12} Q400 ${HOR - 6} 800 ${HOR + 12} T1640 ${HOR + 8} V${H} H-40z" fill="url(#sc-sol)"/>`;
    o += `<path d="M-40 ${HOR + 12} Q400 ${HOR - 6} 800 ${HOR + 12} T1640 ${HOR + 8}" fill="none" stroke="#e8e6e1" stroke-width="1.2" opacity=".3"/>`;

    // forêt de fond
    for (let i = 0; i < (vallee ? 40 : 26); i++) {
      const x = rnd() * W, y = HOR + 16 + rnd() * 40;
      o += pin(x, y, 0.55 + rnd() * 0.5);
    }

    if (!vallee) o += hameau(rnd);
    else o += valleeScene(rnd);

    // pétales de cerisier : seul mouvement ambiant
    for (let i = 0; i < 9; i++) {
      o += `<ellipse class="petale" style="--x:${Math.round(rnd() * W)}px;--d:${(9 + rnd() * 9).toFixed(1)}s;--t:${(-rnd() * 14).toFixed(1)}s" cx="0" cy="0" rx="4" ry="2.4" fill="#c8374a" opacity=".75"/>`;
    }

    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${vallee ? "Vue de la vallée : trois villages et un temple sur la montagne" : "Vue du hameau : dix villageois autour du sanctuaire"}">${o}</svg>`;
  }

  function hameau(rnd) {
    let o = "";
    const cx = 800, cy = 590;
    // zone de foi du joueur (teinte vermillon)
    o += `<ellipse cx="${cx}" cy="${cy + 40}" rx="700" ry="190" fill="url(#sc-foi)"/>`;
    o += anneau(cx, cy + 40, 640, "zone-bord");
    o += anneau(cx, cy + 40, 420, "zone-bord zone-bord--fin");

    // champs
    const zf = "";
    o += champ(330, 640, 330, 70, rnd, zf);
    o += champ(1290, 650, 340, 76, rnd, zf);
    o += champ(250, 760, 440, 104, rnd, zf);
    o += champ(1360, 780, 460, 112, rnd, zf);

    // chemins en pointillé vers le sanctuaire
    o += `<g fill="none" stroke="#e8e6e1" stroke-width="2" stroke-dasharray="2 9" stroke-linecap="round" opacity=".5">
      <path d="M800 610 Q600 650 470 600"/><path d="M800 610 Q1000 660 1150 590"/><path d="M800 620 Q780 700 700 800"/><path d="M800 620 Q860 700 930 820"/></g>`;

    // maisons (de l'arrière vers l'avant)
    const m = [[520, 520, 0], [640, 505, 1], [960, 508, 0], [1090, 524, 1], [590, 590, 1], [1010, 596, 0], [440, 575, 0]];
    m.sort((a, b) => a[1] - b[1]);
    m.forEach(([x, y, v]) => (o += maison(x, y, sc(y) * 0.9, v)));

    // sanctuaire + torii
    o += `<ellipse cx="${cx}" cy="${cy + 6}" rx="190" ry="44" fill="#8b1e2d" opacity=".35" filter="url(#kami-blur)"/>`;
    o += `<g class="halo">${anneau(cx, cy + 4, 150, "halo-1")}${anneau(cx, cy + 4, 108, "halo-2")}${anneau(cx, cy + 4, 70, "halo-3")}</g>`;
    o += sanctuaire(cx, cy - 52, 1.15);
    o += torii(cx, cy + 30, 0.85);

    // villageois
    const pos = [
      [470, 650, "travail"], [380, 722, "travail"], [560, 760, "travail"], [1170, 660, "travail"],
      [1280, 744, "travail"], [1090, 774, "repos"], [742, 650, "priere"], [858, 652, "priere"],
      [800, 690, "priere"], [310, 690, "travail"],
    ];
    const ordre = [3, 0, 2, 4, 5, 6, 8, 7, 9, 1].slice(0, 0); // (ordre conservé simple)
    pos.sort((a, b) => a[1] - b[1]).forEach(([x, y, e], i) => (o += villageois(x, y, sc(y) * 1.6, e, i)));
    return o;
  }

  function village(rnd, cx, cy, s, nb, teinte) {
    let o = "";
    const pts = [[-90, -16], [-34, -26], [40, -22], [96, -10], [-60, 20], [58, 22]].slice(0, nb);
    pts.forEach(([dx, dy], i) => (o += maison(cx + dx * s * 1.7, cy + dy * s * 1.7, s * 0.9, i)));
    return o;
  }

  function valleeScene(rnd) {
    let o = "";
    const nous = { x: 800, y: 600 }, voisin = { x: 300, y: 560 }, rival = { x: 1280, y: 580 };

    // rivière : lavis + traits
    o += `<path d="M1180 ${HOR + 20} C1040 480 1080 520 900 560 S520 660 560 720 S420 840 360 920" fill="none" stroke="#2d3a44" stroke-width="64" stroke-linecap="round" opacity=".9" filter="url(#kami-blur)"/>`;
    o += `<path d="M1180 ${HOR + 20} C1040 480 1080 520 900 560 S520 660 560 720 S420 840 360 920" fill="none" stroke="#6bb3d1" stroke-width="1.2" stroke-dasharray="14 12" opacity=".5"/>`;

    // zones de foi : rouge (joueur), bleu glacé (rival), neutre (village voisin)
    o += `<ellipse cx="${nous.x}" cy="${nous.y + 30}" rx="360" ry="120" fill="url(#sc-foi)"/>`;
    o += anneau(nous.x, nous.y + 30, 330, "zone-bord");
    o += `<ellipse cx="${rival.x}" cy="${rival.y + 30}" rx="300" ry="104" fill="url(#sc-glace)"/>`;
    o += anneau(rival.x, rival.y + 30, 280, "zone-bord zone-bord--glace");
    o += `<ellipse cx="${voisin.x}" cy="${voisin.y + 30}" rx="260" ry="90" fill="#8a8a8a" opacity=".1"/>`;
    o += anneau(voisin.x, voisin.y + 30, 240, "zone-bord zone-bord--neutre");

    // routes
    o += `<g fill="none" stroke="#e8e6e1" stroke-width="2" stroke-dasharray="2 9" stroke-linecap="round" opacity=".5">
      <path d="M${voisin.x + 90} ${voisin.y + 26} Q560 620 ${nous.x - 90} ${nous.y + 14}"/>
      <path d="M${nous.x + 90} ${nous.y + 14} Q1060 600 ${rival.x - 90} ${rival.y + 26}"/></g>`;

    // champs
    o += champ(620, 700, 230, 52, rnd);
    o += champ(1010, 700, 250, 56, rnd);
    o += champ(300, 680, 210, 48, rnd);
    o += champ(1290, 690, 230, 52, rnd);

    // villages (arrière → avant)
    o += village(rnd, voisin.x, voisin.y, 0.52, 5);
    o += village(rnd, rival.x, rival.y, 0.54, 6);
    o += village(rnd, nous.x, nous.y, 0.62, 6);
    // yokai : fumée mauve → ici, lueurs froides au-dessus du village rival
    o += torii(nous.x, nous.y + 36, 0.62);
    o += sanctuaire(nous.x, nous.y - 2, 0.7);
    o += torii(rival.x + 6, rival.y + 38, 0.4, "#2f6076");

    // temple bouddhiste sur la montagne (rival du palier VI : pas encore actif)
    o += `<g transform="translate(1420 ${HOR - 70})" opacity=".85">
      <path d="M-30 52 V20 H30 V52z" fill="#2d2d37" stroke="#e8e6e1" stroke-width="1.2"/>
      <path d="M-40 20 L0 -2 L40 20z M-30 4 L0 -14 L30 4z M-22 -10 L0 -26 L22 -10z" fill="#0d0d12" stroke="#6bb3d1" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M0 -26 V-42" stroke="#6bb3d1" stroke-width="1.4"/></g>`;

    // villageois : seuls quelques-uns sont dessinés, le reste est compté en statistiques
    [[740, 646, "priere"], [830, 650, "priere"], [790, 676, "travail"], [630, 730, "travail"], [1000, 734, "travail"], [350, 660, "repos"], [1250, 650, "fuite"]]
      .forEach(([x, y, e], i) => (o += villageois(x, y, sc(y) * 1.0, e, i)));

    // divinités rivales : des boules de lumière
    const orbe = (x, y, r) => `<g class="orbe" style="--r:${r}"><circle cx="${x}" cy="${y}" r="${r * 3.2}" fill="url(#sc-orbe)"/><circle cx="${x}" cy="${y}" r="${r * 0.5}" fill="#fff"/></g>`;
    o += orbe(1300, 300, 26);
    o += orbe(1150, 220, 11);
    o += `<path d="M1300 300 L1280 540" stroke="#6bb3d1" stroke-width="1" stroke-dasharray="2 6" opacity=".6"/>`;
    return o;
  }

  K.scene = { build };
})();
