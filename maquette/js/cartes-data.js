/* Données des cartes et illustrations à l'encre (SVG inline, viewBox 140 x 100).
   Les textes viennent du document de conception (section "Cartes" et "Bêtes sacrées"). */
(function () {
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const fond = (extra = "") =>
    `<rect width="140" height="100" fill="#1b1b23"/>
     <ellipse cx="70" cy="100" rx="90" ry="38" fill="#2a2a33" opacity=".55"/>${extra}`;
  const svg = (inner) =>
    `<svg viewBox="0 0 140 100" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">${inner}</svg>`;
  const encre = (inner) => `<g filter="url(#kami-ink)">${inner}</g>`;

  /* --- cartes d'action ---------------------------------------------------- */
  const art = {};

  art.pluie = svg(
    fond() +
      encre(
        `<circle class="i-red" cx="106" cy="30" r="17"/>
         <path class="i-fill" d="M14 46c-4-9 4-17 13-14 4-9 18-11 25-3 8-5 21 0 22 10 9-1 14 6 10 13-2 3-5 4-9 4H23c-6 0-12-4-9-10z"/>
         <path fill="url(#kami-hachure-s)" d="M14 46c-1 6 3 9 9 9h50c4 0 7-1 9-4-14 3-40 3-68-5z"/>
         ${rep(8, (i) => `<path class="i-line" d="M${22 + i * 9} ${60 + (i % 3) * 3} l-4 11"/>`)}
         <path class="i-grey" d="M0 72 Q32 65 64 72 T140 69 V80 H0z"/>
         <path fill="url(#kami-hachure)" d="M0 72 Q32 65 64 72 T140 69 V80 H0z"/>
         <path class="i-grey2" d="M0 82 Q38 75 76 82 T140 80 V92 H0z"/>
         <path class="i-thin" d="M0 82 Q38 75 76 82 T140 80"/>
         <path class="i-fill" d="M0 94 Q34 89 70 94 T140 92 V100 H0z" opacity=".9"/>
         ${rep(9, (i) => `<path class="i-line" d="M${10 + i * 15} 90 v-6 m0 3 l-2 -3 m2 3 l2 -3"/>`)}`
      )
  );

  art.recolte = svg(
    fond(`<circle class="i-red" cx="70" cy="62" r="34"/>`) +
      encre(
        `${rep(9, (i) => {
          const a = -62 + i * 15.5;
          return `<g transform="rotate(${a} 70 92)"><path class="i-line" d="M70 92 V28"/>
            ${rep(5, (k) => `<ellipse class="i-fill" cx="${k % 2 ? 73 : 67}" cy="${30 + k * 6}" rx="2.4" ry="4.6" transform="rotate(${k % 2 ? 24 : -24} ${k % 2 ? 73 : 67} ${30 + k * 6})"/>`)}</g>`;
        })}
         <path class="i-ink" d="M58 74 Q70 68 82 74 L80 82 Q70 77 60 82z"/>
         <path class="i-line" d="M0 95 H140"/>
         <path class="i-thin" d="M0 99 H140"/>`
      )
  );

  art.guerison = svg(
    fond(`<circle class="i-red" cx="70" cy="46" r="30"/>`) +
      encre(
        `${rep(9, (i) => `<path class="i-thin" d="M70 46 L${70 + 62 * Math.cos((i * 20 + 10) * Math.PI / 180 - Math.PI)} ${46 - 62 * Math.sin((i * 20 + 10) * Math.PI / 180)}"/>`)}
         <path class="i-fill" d="M70 78 C54 70 48 52 56 38 C62 50 66 58 70 78z"/>
         <path class="i-fill" d="M70 78 C86 70 92 52 84 38 C78 50 74 58 70 78z"/>
         <path class="i-fill" d="M70 80 C48 76 34 62 34 48 C48 54 62 62 70 80z"/>
         <path class="i-fill" d="M70 80 C92 76 106 62 106 48 C92 54 78 62 70 80z"/>
         <path class="i-ink" d="M70 82 C60 66 62 46 70 28 C78 46 80 66 70 82z"/>
         <path class="i-thin" d="M70 76 V40"/>
         <ellipse class="i-thin" cx="70" cy="88" rx="30" ry="5"/>
         <ellipse class="i-thin" cx="70" cy="88" rx="48" ry="8"/>
         <ellipse class="i-thin" cx="70" cy="90" rx="62" ry="10"/>`
      )
  );

  art.signe = svg(
    fond() +
      encre(
        `${rep(14, (i) => `<path class="i-thin" d="M70 34 L${70 + 90 * Math.cos(i * 25.7 * Math.PI / 180)} ${34 + 90 * Math.sin(i * 25.7 * Math.PI / 180)}"/>`)}
         <circle class="i-red" cx="70" cy="34" r="22"/>
         <circle class="i-line" cx="70" cy="34" r="22"/>
         <circle class="i-thin" cx="70" cy="34" r="30"/>
         <circle class="i-thin" cx="70" cy="34" r="38" stroke-dasharray="2 5"/>
         <path class="i-ink" d="M50 34 Q70 16 90 34 Q70 52 50 34z"/>
         <circle class="i-fill" cx="70" cy="34" r="6"/><circle fill="#0d0d12" cx="70" cy="34" r="2.6"/>
         <path class="i-grey2" d="M0 78 L22 62 L40 76 L62 56 L84 78 L108 60 L140 80 V100 H0z"/>
         <path class="i-thin" d="M0 78 L22 62 L40 76 L62 56 L84 78 L108 60 L140 80"/>
         ${[30, 46, 94, 108].map((x, i) => `<g transform="translate(${x} ${88 + (i % 2) * 2})"><circle class="i-fill" cx="0" cy="-8" r="2.4"/><path class="i-fill" d="M-3 -5 L3 -5 L5 2 L-5 2z"/></g>`).join("")}`
      )
  );

  art.orage = svg(
    fond() +
      encre(
        `<path class="i-grey" d="M6 48c-6-12 4-24 18-20 5-12 24-14 34-4 10-8 28-2 30 12 12-2 20 6 16 16-2 4-6 6-10 6H18c-8 0-14-4-12-10z"/>
         <path fill="url(#kami-hachure)" d="M6 48c-6-12 4-24 18-20 5-12 24-14 34-4 10-8 28-2 30 12 12-2 20 6 16 16-2 4-6 6-10 6H18c-8 0-14-4-12-10z"/>
         <path class="i-line" d="M6 48c-6-12 4-24 18-20 5-12 24-14 34-4 10-8 28-2 30 12 12-2 20 6 16 16"/>
         <path class="i-redhi" d="M70 44 L56 66 L67 64 L58 88 L84 58 L72 60 L82 44z" stroke="#e8e6e1" stroke-width="1.2" stroke-linejoin="round"/>
         ${rep(7, (i) => `<path class="i-thin" d="M${96 + i * 6} ${54 + (i % 2) * 6} l-5 14"/>`)}
         ${rep(5, (i) => `<path class="i-thin" d="M${14 + i * 6} ${58 + (i % 2) * 5} l-5 14"/>`)}
         <path class="i-line" d="M0 94 H140"/>
         <g transform="translate(28 88)"><circle class="i-fill" cx="0" cy="-8" r="2.4"/><path class="i-fill" d="M-3 -5 L3 -5 L7 2 L-3 2z"/></g>
         <g transform="translate(108 90)"><circle class="i-fill" cx="0" cy="-8" r="2.4"/><path class="i-fill" d="M-3 -5 L3 -5 L-1 2 L-7 2z"/></g>`
      )
  );

  art.brouillard = svg(
    fond(`<circle class="i-red" cx="100" cy="34" r="20" opacity=".85"/>`) +
      encre(
        `<path class="i-grey2" d="M0 66 L20 36 L38 58 L60 26 L86 62 L108 44 L140 70 V100 H0z"/>
         <path fill="url(#kami-hachure)" d="M0 66 L20 36 L38 58 L60 26 L86 62 L108 44 L140 70 V100 H0z"/>
         <g transform="translate(96 40)"><path class="i-ink" d="M-6 20 V8 L0 4 L6 8 V20z"/><path class="i-ink" d="M-9 8 H9 L5 3 H-5z"/><path class="i-line" d="M0 -6 V3"/></g>
         <path class="i-mist" d="M0 58 Q35 48 70 58 T140 56 V70 Q105 78 70 70 T0 72z" opacity=".34"/>
         <path class="i-mist" d="M0 74 Q40 66 80 74 T140 72 V86 Q100 94 60 86 T0 88z" opacity=".55"/>
         <path class="i-mist" d="M0 90 Q30 84 70 90 T140 88 V100 H0z" opacity=".8"/>`
      )
  );

  art.courage = svg(
    fond(`<circle class="i-red" cx="70" cy="40" r="30"/>`) +
      encre(
        `<path class="i-line" d="M54 8 V94"/>
         <path class="i-line" d="M54 12 H48"/>
         <path class="i-ink" d="M54 12 H92 V64 H54z"/>
         <path fill="url(#kami-hachure-s)" d="M54 12 H92 V64 H54z"/>
         <circle class="i-fill" cx="73" cy="38" r="12"/>
         <path class="i-redline" d="M73 28 V48 M63 38 H83"/>
         <path class="i-line" d="M0 94 H140"/>
         ${[22, 36, 96, 112, 126].map((x, i) => `<g transform="translate(${x} ${92 - (i % 2) * 3})"><path class="i-line" d="M0 0 V-34 M-4 -34 V-26 M4 -34 V-26 M-4 -30 H4"/><circle class="i-fill" cx="-7" cy="-16" r="2.6"/><path class="i-fill" d="M-11 -13 L-3 -13 L-2 0 L-12 0z"/></g>`).join("")}`
      )
  );

  art.sanctuaire = svg(
    fond(`<circle class="i-red" cx="70" cy="44" r="36" opacity=".92"/>`) +
      encre(
        `<path class="i-grey2" d="M0 74 L26 50 L46 70 L96 46 L120 66 L140 56 V100 H0z"/>
         <path fill="url(#kami-hachure)" d="M0 74 L26 50 L46 70 L96 46 L120 66 L140 56 V100 H0z"/>
         <g transform="translate(70 24)">
           <path class="i-ink" d="M-26 12 Q0 4 26 12 L24 17 Q0 10 -24 17z"/>
           <path class="i-fill" d="M-28 8 Q0 -2 28 8 L26 12 Q0 4 -26 12z"/>
           <path class="i-ink" d="M-18 17 V62 M18 17 V62" stroke-width="4.5"/>
           <path class="i-ink" d="M-24 30 H24" stroke-width="4"/>
         </g>
         <g transform="translate(100 86)"><path class="i-ink" d="M-9 0 V-12 L0 -18 L9 -12 V0z"/><path class="i-ink" d="M-12 -12 H12 L6 -20 H-6z"/><rect x="-2" y="-8" width="4" height="8" fill="#e8e6e1"/></g>
         <g transform="translate(36 86)"><path class="i-line" d="M0 0 V-14"/><rect class="i-fill" x="-3.5" y="-22" width="7" height="9" rx="1"/></g>
         <path class="i-line" d="M0 94 H140"/>
         <path class="i-thin" d="M30 98 H110" stroke-dasharray="2 4"/>`
      )
  );

  /* --- bêtes sacrées ------------------------------------------------------- */
  art.renard = svg(
    fond(`<circle class="i-red" cx="70" cy="44" r="38"/>`) +
      encre(
        `<path class="i-fill" d="M60 100 C28 98 8 70 18 36 C30 64 50 78 72 86z"/>
         <path class="i-fill" d="M80 100 C112 98 132 70 122 36 C110 64 90 78 68 86z"/>
         <path class="i-ink" d="M44 38 L47 8 L63 26 Q70 24 77 26 L93 8 L96 38 Q98 58 82 72 L70 88 L58 72 Q42 58 44 38z" fill="#e8e6e1" stroke="#0d0d12"/>
         <path d="M49 14 L58 26 L50 30z M91 14 L82 26 L90 30z" fill="#0d0d12"/>
         <path d="M52 44 L64 50 L63 52 L51 47z M88 44 L76 50 L77 52 L89 47z" fill="#0d0d12"/>
         <path class="i-redline" d="M50 52 Q55 64 64 62 M90 52 Q85 64 76 62"/>
         <path d="M64 80 H76 L70 88z" fill="#0d0d12"/>`
      )
  );

  art.cerf = svg(
    fond(`<circle class="i-red" cx="70" cy="40" r="32"/>`) +
      encre(
        `<g class="i-line">
           <path d="M58 40 C52 28 46 22 44 6 M52 28 L38 26 M49 19 L58 12 M45 12 L34 10"/>
           <path d="M82 40 C88 28 94 22 96 6 M88 28 L102 26 M91 19 L82 12 M95 12 L106 10"/>
         </g>
         <ellipse class="i-ink" cx="50" cy="48" rx="9" ry="4.5" transform="rotate(-24 50 48)"/>
         <ellipse class="i-ink" cx="90" cy="48" rx="9" ry="4.5" transform="rotate(24 90 48)"/>
         <path class="i-ink" d="M54 42 Q70 36 86 42 L81 74 Q70 92 59 74z"/>
         <circle class="i-fill" cx="62" cy="56" r="2"/><circle class="i-fill" cx="78" cy="56" r="2"/>
         <path d="M66 82 Q70 86 74 82 Q70 79 66 82z" class="i-fill"/>
         <path class="i-thin" d="M70 44 V70"/>
         <path class="i-line" d="M0 95 H140"/>`
      )
  );

  art.grue = svg(
    fond(`<circle class="i-red" cx="74" cy="40" r="34"/>`) +
      encre(
        `<path class="i-fill" d="M42 58 Q68 40 100 56 Q90 74 62 72z"/>
         <path class="i-ink" d="M44 58 L26 70 L50 68z"/>
         <path class="i-ink" d="M98 56 L116 44 L100 62z" opacity="0"/>
         <path d="M96 56 C112 46 104 30 112 18" fill="none" stroke="#e8e6e1" stroke-width="5" stroke-linecap="round"/>
         <circle class="i-fill" cx="113" cy="16" r="5"/>
         <path class="i-line" d="M117 15 L132 20"/>
         <circle class="i-red" cx="112" cy="12" r="2.4"/>
         <path class="i-thin" d="M66 70 L70 90 M76 70 L80 90"/>
         <path class="i-line" d="M68 72 L72 92"/>
         <ellipse class="i-thin" cx="72" cy="94" rx="22" ry="3.5"/>
         <ellipse class="i-thin" cx="72" cy="94" rx="40" ry="6"/>
         <path fill="url(#kami-hachure-s)" d="M42 58 Q68 40 100 56 Q90 74 62 72z" opacity=".55"/>`
      )
  );

  art.loup = svg(
    fond(`<circle class="i-red" cx="94" cy="34" r="26"/>`) +
      encre(
        `<path class="i-grey2" d="M0 100 V80 Q40 66 70 78 T140 74 V100z"/>
         <path class="i-fill" d="M34 92 Q38 70 52 62 Q60 52 70 50 L80 42 L90 20 L100 24 L98 32 L112 36 L102 44 L92 50 L88 62 Q98 70 100 92z"/>
         <path d="M98 32 L112 36 L100 38z" fill="#0d0d12" opacity=".75"/>
         <path fill="url(#kami-hachure-s)" d="M34 92 Q38 70 52 62 Q60 52 70 50 L80 42 L90 50 L88 62 Q98 70 100 92z" opacity=".6"/>
         <path d="M88 24 L92 16 L95 26z" class="i-fill"/>
         <circle fill="#0d0d12" cx="96" cy="30" r="1.6"/>
         <path class="i-thin" d="M38 76 Q54 70 66 74 M42 84 Q56 78 70 82"/>`
      )
  );

  art.koi = svg(
    fond() +
      encre(
        `<circle class="i-thin" cx="70" cy="50" r="46"/><circle class="i-thin" cx="70" cy="50" r="36" stroke-dasharray="2 5"/>
         <path class="i-fill" d="M30 64 C46 36 84 34 108 50 C120 58 110 72 92 72 C66 76 46 72 30 64z"/>
         <path class="i-fill" d="M30 64 L10 46 L14 62 L10 80z"/>
         <path class="i-thin" d="M10 46 L28 62 M14 62 L28 64 M10 80 L28 66" stroke="#0d0d12" opacity=".6"/>
         <ellipse class="i-red" cx="68" cy="50" rx="12" ry="7" transform="rotate(-8 68 50)"/>
         <ellipse class="i-red" cx="90" cy="60" rx="8" ry="5"/>
         <path fill="url(#kami-hachure-s)" d="M30 64 C46 36 84 34 108 50 C120 58 110 72 92 72 C66 76 46 72 30 64z" opacity=".5"/>
         <path class="i-ink" d="M84 38 Q92 28 100 40z"/>
         <path class="i-ink" d="M84 70 Q86 82 96 82 Q92 74 94 70z"/>
         <circle fill="#0d0d12" cx="108" cy="54" r="2"/>
         <path class="i-line" d="M118 56 q4 2 6 6"/>`
      )
  );

  /* --- catalogue ----------------------------------------------------------- */
  const glyphes = { Bénédiction: "福", Miracle: "奇", Châtiment: "罰", Protection: "守", Inspiration: "啓", "Bête sacrée": "神" };

  const cartes = [
    { id: "pluie", nom: "Pluie sur les rizières", cat: "Bénédiction", cout: 25, recharge: 60,
      effet: "Le bonheur des villageois monte de 0,2 pendant 2 min.", revers: null, art: art.pluie },
    { id: "recolte", nom: "Bonne récolte", cat: "Bénédiction", cout: 40, recharge: 90,
      effet: "Bonheur +0,3 et foi sincère +0,03.", revers: null, art: art.recolte },
    { id: "guerison", nom: "Guérison", cat: "Miracle", cout: 60, recharge: 120,
      effet: "Soigne les malades. Les guéris gagnent +0,1 de foi sincère.", revers: null, art: art.guerison },
    { id: "signe", nom: "Signe dans le ciel", cat: "Miracle", cout: 100, recharge: 180,
      effet: "Les villageois visibles s'agenouillent (+0,05). Deux voyageurs arrivent.",
      revers: "Les rivaux gagnent 0,01 de puissance pendant 5 min.", art: art.signe },
    { id: "orage", nom: "Orage", cat: "Châtiment", cout: 80, recharge: 120,
      effet: "Les bandits et les yokai proches prennent la fuite.",
      revers: "Peur +0,1 chez les témoins, foi sincère −0,03.", art: art.orage },
    { id: "brouillard", nom: "Brouillard", cat: "Protection", cout: 70, recharge: 90,
      effet: "Les attaquants avancent deux fois plus lentement pendant 30 s.", revers: null, art: art.brouillard },
    { id: "courage", nom: "Courage", cat: "Protection", cout: 50, recharge: 60,
      effet: "Les défenseurs ont +50 % de force pendant 30 s.", revers: null, art: art.courage },
    { id: "sanctuaire", nom: "Sanctuaire", cat: "Inspiration", cout: 150, recharge: 300,
      effet: "Un sanctuaire est construit : les villageois prient davantage.",
      revers: "Mobilise 3 villageois pendant 1 min.", art: art.sanctuaire },
  ];

  const betes = [
    { id: "renard", nom: "Renard blanc", sous: "Kitsune", cat: "Bête sacrée",
      lignes: [["Bonus", "M +0,15 et un voyageur arrive toutes les 60 s."], ["Carte liée", "Illusion : les ennemis hésitent 20 s."]],
      revers: "Le temple bouddhiste gagne 0,01 de puissance.", art: art.renard },
    { id: "cerf", nom: "Cerf sacré", sous: "Shika", cat: "Bête sacrée",
      lignes: [["Bonus", "Bonheur +0,1 en permanence."], ["Carte liée", "Forêt vive : récolte doublée 2 min."]],
      revers: "Blessé par des bandits, le bonus disparaît 5 min.", art: art.cerf },
    { id: "grue", nom: "Grue", sous: "Tsuru", cat: "Bête sacrée",
      lignes: [["Bonus", "L'érosion de la foi sincère est divisée par 2."], ["Carte liée", "Longue vie : les malades guérissent seuls."]],
      revers: "M +0,05 seulement.", art: art.grue },
    { id: "loup", nom: "Loup", sous: "Ōkami", cat: "Bête sacrée",
      lignes: [["Bonus", "Bandits et yokai attaquent deux fois moins."], ["Carte liée", "Rugissement : les ennemis visibles fuient."]],
      revers: "La peur augmente de 0,01 par minute.", art: art.loup },
    { id: "koi", nom: "Carpe koï", sous: "Koi", cat: "Bête sacrée",
      lignes: [["Bonus", "M +0,05, puis +0,05 toutes les 5 min jusqu'à +0,5."], ["Carte liée", "Crue : inonde une zone ennemie."]],
      revers: "Lente à démarrer. Elle devient dragon.", art: art.koi },
  ];

  window.KAMI = Object.assign(window.KAMI || {}, { cartes, betes, glyphes, art });
})();
