/* Filtres SVG partagés : traits d'encre irréguliers + barre de navigation de la maquette. */
(function () {
  const defs = `
  <svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
    <defs>
      <!-- cadre irrégulier, comme tracé au pinceau -->
      <filter id="kami-rough" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <!-- bord d'aplat à l'encre pour les illustrations -->
      <filter id="kami-ink" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="3" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <!-- lavis : bords diffus + grain -->
      <filter id="kami-wash" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="3" seed="11" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="26" xChannelSelector="R" yChannelSelector="G" result="d"/>
        <feGaussianBlur in="d" stdDeviation="2"/>
      </filter>
      <filter id="kami-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter>
      <pattern id="kami-hachure" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
        <line x1="0" y1="0" x2="0" y2="6" stroke="#e8e6e1" stroke-width="1" opacity=".38"/>
      </pattern>
      <pattern id="kami-hachure-s" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
        <line x1="0" y1="0" x2="0" y2="4" stroke="#e8e6e1" stroke-width=".7" opacity=".45"/>
      </pattern>
    </defs>
  </svg>`;
  document.body.insertAdjacentHTML("afterbegin", defs);

  // navigation entre les pages de la maquette
  const pages = [
    ["index.html", "Menu"],
    ["jeu.html", "Jeu"],
    ["cartes.html", "Cartes"],
    ["palier.html", "Palier"],
    ["charte.html", "Charte"],
  ];
  const here = location.pathname.split("/").pop() || "index.html";
  const nav = document.createElement("nav");
  nav.className = "nav-maquette" + (document.body.dataset.nav === "haut" ? " nav--haut" : "");
  nav.setAttribute("aria-label", "Pages de la maquette");
  nav.innerHTML = pages
    .map(([href, label]) => `<a href="${href}"${href === here ? ' aria-current="page"' : ""}>${label}</a>`)
    .join("");
  if (!document.body.hasAttribute("data-sans-nav")) document.body.appendChild(nav);
})();
