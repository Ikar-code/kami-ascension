/* Rendu HTML d'une carte. Dépend de cartes-data.js. */
(function () {
  const K = window.KAMI;
  const nombre = (n) => String(n).replace(".", ",");

  /**
   * @param {object} c  carte ou bête (voir cartes-data.js)
   * @param {object} o  { etat: "jouable" | "chere" | "recharge", manque, p, sec, taille: "s"|"m"|"l", extra }
   */
  K.carteHTML = function (c, o = {}) {
    const bete = c.cat === "Bête sacrée";
    const etat = o.etat || "jouable";
    const cls = ["carte"];
    if (etat === "chere") cls.push("carte--chere");
    if (etat === "recharge") cls.push("carte--recharge");
    if (bete) cls.push("carte--bete");
    if (o.taille) cls.push("carte--" + o.taille);

    const cout = bete ? "<span></span>" : `<span class="carte__cout" data-grand="${c.cout >= 100 ? 1 : 0}" aria-label="Coût : ${c.cout} croyances">${c.cout}</span>`;
    const glyphe = `<span class="carte__glyphe" aria-hidden="true">${K.glyphes[c.cat]}</span>`;
    const tete = (cache) => `<div class="carte__${cache ? "pied" : "tete"}"${cache ? ' aria-hidden="true"' : ""}>
        ${cout}<h3 class="carte__titre">${c.nom}</h3>${glyphe}</div>`;

    let texte;
    if (bete) {
      texte = c.lignes.map(([k, v]) => `<p><b>${k}</b>${v}</p>`).join("") + `<p class="revers">☾ ${c.revers}</p>`;
    } else {
      texte = `<span>${c.effet}</span>` + (c.revers ? `<span class="carte__revers">${c.revers}</span>` : "");
    }
    const bande = bete ? `${c.cat} · ${c.sous}` : `${c.cat} · recharge ${c.recharge} s`;

    return `<article class="${cls.join(" ")}" ${o.id ? `data-id="${o.id}"` : ""} tabindex="0" aria-label="${c.nom}, ${c.cat}${bete ? "" : ", coût " + c.cout}">
      <div class="carte__cadre"></div><div class="carte__fil"></div>
      <div class="carte__corps">
        ${tete(false)}
        <div class="carte__art">${c.art}</div>
        <div class="carte__bande">${bande}</div>
        <div class="carte__texte">${texte}</div>
        ${tete(true)}
      </div>
      ${etat === "chere" && o.manque ? `<span class="carte__manque">Il manque ${nombre(o.manque)} croyances</span>` : ""}
      ${etat === "recharge" ? `<div class="carte__sablier" style="--p:${o.p || 0}"><b>${o.sec || ""}</b></div>` : ""}
      ${o.extra || ""}
    </article>`;
  };

  K.parId = (id) => K.cartes.find((c) => c.id === id) || K.betes.find((c) => c.id === id);
})();
