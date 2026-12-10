/* Écran de jeu : simulation minimale pour sentir le rythme (ce n'est pas le vrai moteur).
   Formule de croyance du document : P = M × Σ b (s + 1,3 p), avec b = 0,1 et M = 1. */
(function () {
  const K = window.KAMI;
  const $ = (s, r = document) => r.querySelector(s);
  const fr = (n, d = 0) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  /* ---- état ------------------------------------------------------------- */
  const etat = {
    croyance: 62, vitesse: 1, palier: 1, vue: "hameau", tirages: 0,
    main: ["pluie", "recolte", "orage"],
    paquet: ["guerison", "signe", "brouillard", "courage", "sanctuaire"],
    recharges: [],           // { id, reste, total }
    choisi: null,
  };
  const croyants = () => K.villageois.filter((v) => v.s + v.p >= 0.5).length;
  const parSeconde = () => 0.1 * K.villageois.reduce((a, v) => a + v.s + 1.3 * v.p, 0);

  const PALIERS = [
    { n: "I", nom: "Hameau", seuil: 0, vue: "Le village", suite: "Prochain dézoom au palier II." },
    { n: "II", nom: "Village", seuil: 50, vue: "Le village et ses champs", suite: "Prochain dézoom au palier III." },
    { n: "III", nom: "Bourg", seuil: 200, vue: "Le bourg et les routes", suite: "Prochain dézoom au palier IV." },
    { n: "IV", nom: "Vallée", seuil: 1000, vue: "La vallée et les villages voisins", suite: "Prochain dézoom au palier V." },
    { n: "V", nom: "Province", seuil: 5000, vue: "Plusieurs vallées", suite: "Prochain dézoom au palier VI." },
    { n: "VI", nom: "Archipel", seuil: 20000, vue: "Les îles et la mer", suite: "Vue maximale." },
  ];

  /* ---- scène ------------------------------------------------------------ */
  function montrerScene() {
    $("#scene").innerHTML = K.scene.build(etat.vue);
    $("#scene").querySelectorAll(".villageois").forEach((g) => {
      const choisir = () => selectionner(+g.dataset.id, g);
      g.addEventListener("click", choisir);
      g.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), choisir()));
    });
  }

  /* ---- panneaux --------------------------------------------------------- */
  function foiVillage() {
    const n = K.villageois.length;
    const moy = (k) => K.villageois.reduce((a, v) => a + v[k], 0) / n;
    let s = moy("s"), p = moy("p"), r = moy("r");
    if (etat.vue === "vallee") { s = 0.34; p = 0.12; r = 0.22; }
    const ind = Math.max(0, 1 - s - p - r);
    $("#barre-foi").innerHTML =
      `<i style="width:${s * 100}%;background:var(--paper)"></i><i style="width:${p * 100}%;background:var(--verm-hi)"></i><i style="width:${r * 100}%;background:var(--ice)"></i><i style="width:${ind * 100}%"></i>`;
    $("#compte-croyants").textContent = etat.vue === "vallee" ? "1 240 croyants sur la zone" : `${croyants()} croyants sur ${n} villageois`;
  }

  function fiche(i) {
    const el = $("#fiche");
    if (i == null) {
      el.innerHTML = `<h3>Villageois</h3><p class="vide">Touche un villageois pour voir sa foi.</p>`;
      return;
    }
    const v = K.villageois[i % K.villageois.length];
    const ligne = (nom, val, c) => `<dt>${nom}</dt><dd><i style="width:${val * 100}%;--c:${c}"></i></dd><output>${fr(val, 2)}</output>`;
    el.innerHTML = `<h3>${v.nom}</h3><div class="sous">${v.grade} · ${v.etat}</div>
      <dl>${ligne("Sincère", v.s, "var(--paper)")}${ligne("Peur", v.p, "var(--verm-hi)")}${ligne("Rivale", v.r, "var(--ice)")}${ligne("Bonheur", v.h, "var(--grey)")}</dl>`;
  }
  function selectionner(i, g) {
    document.querySelectorAll(".villageois.est-choisi").forEach((n) => n.classList.remove("est-choisi"));
    g.classList.add("est-choisi");
    fiche(i);
  }

  function paliers() {
    const idx = etat.vue === "vallee" ? 3 : 0;
    const p = PALIERS[idx], suivant = PALIERS[idx + 1];
    const nb = etat.vue === "vallee" ? 1240 : croyants();
    $("#palier-chiffre").textContent = p.n;
    $("#palier-nom").textContent = p.nom;
    $("#palier-prog").textContent = `${fr(nb)} sur ${fr(suivant.seuil)} croyants`;
    const part = Math.min(1, (nb - p.seuil) / (suivant.seuil - p.seuil));
    $("#jauge").style.strokeDashoffset = 238.76 * (1 - part);
    $("#vue-nom").textContent = p.vue;
    $("#vue-sous").textContent = p.suite;
    const cercles = [...document.querySelectorAll("#vue-anneaux circle")];
    // anneau extérieur = vue la plus large débloquée
    cercles.forEach((c, k) => { c.setAttribute("class", k >= 3 - idx && k !== 3 - idx ? "on" : ""); });
    cercles.forEach((c, k) => c.classList.toggle("now", k === 3 - Math.min(idx, 3)));
    // alerte
    const glace = etat.vue === "vallee";
    $("#alerte").classList.toggle("panneau--glace", glace);
    $("#alerte").classList.toggle("alerte--glace", glace);
    $("#alerte-titre").textContent = glace ? "Un yokai rôde à l'est" : "Fumée à l'horizon";
    $("#alerte-texte").textContent = glace
      ? "Des fidèles du village de l'est passent au rival. Rends-les heureux, ou chasse le yokai."
      : "Des bandits approchent du village. Garde une carte de protection en main.";
    document.querySelectorAll(".bascule button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.vue === etat.vue)));
    $("#ps").textContent = fr(glace ? 14.8 : parSeconde(), 2);
    foiVillage();
  }

  /* ---- main de cartes --------------------------------------------------- */
  const coutChange = () => (etat.tirages === 0 ? 0 : 5 * etat.palier);

  function carteSlot(id, neuf) {
    const c = K.parId(id);
    const ch = coutChange();
    const extra = `<button type="button" class="changer" aria-label="Changer cette carte, ${ch === 0 ? "gratuit" : ch + " croyances"}">↻<small>${ch === 0 ? "Changer · gratuit" : `Changer · ${ch}`}</small></button>`;
    const html = K.carteHTML(c, { id, taille: "m", extra });
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    const el = t.content.firstElementChild;
    if (neuf) el.classList.add("entre");
    return el;
  }

  function dessinerMain() {
    const main = $("#main");
    main.innerHTML = "";
    etat.main.forEach((id, i) => {
      const slot = document.createElement("div");
      slot.className = "slot";
      slot.dataset.i = i;
      if (id) {
        slot.appendChild(carteSlot(id));
      } else {
        slot.classList.add("vide");
        slot.textContent = "Paquet vide";
      }
      main.appendChild(slot);
    });
    $("#paquet-n").textContent = etat.paquet.length;
    majAbordables();
  }

  function majAbordables() {
    document.querySelectorAll("#main .slot").forEach((slot) => {
      const carte = slot.querySelector(".carte");
      if (!carte) return;
      const c = K.parId(carte.dataset.id);
      const manque = Math.ceil(c.cout - etat.croyance);
      const chere = manque > 0;
      carte.classList.toggle("carte--chere", chere);
      let tag = carte.querySelector(".carte__manque");
      if (chere) {
        if (!tag) { tag = document.createElement("span"); tag.className = "carte__manque"; carte.appendChild(tag); }
        tag.textContent = `Il manque ${fr(manque)} croyances`;
      } else if (tag) tag.remove();
    });
    // les boutons "changer" affichent le prix courant
    const ch = coutChange();
    document.querySelectorAll(".changer small").forEach((s) => (s.textContent = ch === 0 ? "Changer · gratuit" : `Changer · ${ch}`));
  }

  function tirer() {
    if (!etat.paquet.length) return null;
    const i = Math.floor(Math.random() * etat.paquet.length);
    return etat.paquet.splice(i, 1)[0];
  }

  function jouer(slot) {
    const carte = slot.querySelector(".carte");
    const id = carte.dataset.id, c = K.parId(id);
    if (carte.classList.contains("carte--chere")) { annoncer("Pas assez de croyance", `Il manque ${fr(Math.ceil(c.cout - etat.croyance))} croyances pour ${c.nom}.`); return; }
    etat.croyance -= c.cout;
    etat.recharges.push({ id, reste: c.recharge, total: c.recharge });
    const i = +slot.dataset.i;
    carte.classList.add("joue");
    effet(c);
    setTimeout(() => {
      etat.main[i] = tirer();
      dessinerMain();
      if (etat.main[i]) slot.parentNode && $(`#main .slot[data-i="${i}"] .carte`)?.classList.add("entre");
    }, 420);
  }

  function changer(slot) {
    const i = +slot.dataset.i, id = etat.main[i], ch = coutChange();
    if (etat.croyance < ch) {
      const b = slot.querySelector(".changer");
      b.classList.remove("refus"); void b.offsetWidth; b.classList.add("refus");
      annoncer("Pas assez de croyance", `Changer une carte coûte ${ch} croyances.`);
      return;
    }
    etat.croyance -= ch;
    etat.tirages++;
    const nouvelle = tirer();
    if (!nouvelle) { etat.croyance += ch; etat.tirages--; annoncer("Le paquet est vide", "Attends qu'une carte finisse de recharger."); return; }
    etat.paquet.push(id);
    etat.main[i] = nouvelle;
    dessinerMain();
    $(`#main .slot[data-i="${i}"] .carte`).classList.add("entre");
  }

  const FLASH = { Bénédiction: "benediction", Miracle: "miracle", Châtiment: "chatiment", Protection: "protection", Inspiration: "inspiration" };
  function effet(c) {
    const fl = $("#flash");
    fl.className = "flash flash--" + FLASH[c.cat];
    void fl.offsetWidth; fl.classList.add("on");
    if (c.cat === "Châtiment") { const sc = $("#scene"); sc.classList.remove("tremble"); void sc.offsetWidth; sc.classList.add("tremble"); }
    annoncer(c.nom, c.effet + (c.revers ? " — " + c.revers : ""));
  }
  function annoncer(titre, texte) {
    const a = $("#annonce");
    a.innerHTML = `${titre}<small>${texte}</small>`;
    a.classList.remove("on"); void a.offsetWidth; a.classList.add("on");
  }

  $("#main").addEventListener("click", (e) => {
    const slot = e.target.closest(".slot");
    if (!slot || !slot.querySelector(".carte")) return;
    if (e.target.closest(".changer")) { changer(slot); return; }
    jouer(slot);
  });
  $("#main").addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("carte")) { e.preventDefault(); jouer(e.target.closest(".slot")); }
  });

  /* ---- temps ------------------------------------------------------------ */
  const t0 = { alerte: 42 };
  function tick(dt) {
    const v = etat.vitesse;
    const ps = etat.vue === "vallee" ? 14.8 : parSeconde();
    etat.croyance += ps * dt * v;
    $("#croyance").textContent = fr(Math.floor(etat.croyance));
    // recharges
    for (const r of etat.recharges) r.reste -= dt * v;
    const finies = etat.recharges.filter((r) => r.reste <= 0);
    if (finies.length) {
      etat.recharges = etat.recharges.filter((r) => r.reste > 0);
      finies.forEach((r) => etat.paquet.push(r.id));
      // une case vide se remplit dès qu'une carte revient
      etat.main.forEach((id, i) => { if (!id) etat.main[i] = tirer(); });
      dessinerMain();
    }
    $("#paquet-n").textContent = etat.paquet.length;
    $("#recharges").innerHTML = etat.recharges.length
      ? etat.recharges.map((r) => `<div class="puce" style="--p:${100 - (r.reste / r.total) * 100}%"><span>${K.parId(r.id).nom}</span><time>${mmss(r.reste)}</time><i></i></div>`).join("")
      : `<p class="vide">Aucune carte.</p>`;
    // alerte
    t0.alerte -= dt * v;
    if (t0.alerte <= 0) t0.alerte = 90;
    $("#alerte-temps").textContent = etat.vue === "vallee" ? "" : mmss(t0.alerte);
    $("#alerte-barre").style.width = (etat.vue === "vallee" ? 40 : (t0.alerte / 90) * 100) + "%";
    majAbordables();
  }

  /* ---- démarrage -------------------------------------------------------- */
  document.querySelectorAll(".bascule button").forEach((b) =>
    b.addEventListener("click", () => { etat.vue = b.dataset.vue; montrerScene(); paliers(); fiche(null); })
  );
  document.querySelectorAll(".demo button").forEach((b) =>
    b.addEventListener("click", () => {
      etat.vitesse = +b.dataset.v;
      document.querySelectorAll(".demo button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    })
  );
  $("#ps").textContent = fr(parSeconde(), 2);
  montrerScene(); paliers(); fiche(null); dessinerMain();
  $("#recharges").innerHTML = `<p class="vide">Aucune carte.</p>`;
  let dernier = performance.now();
  setInterval(() => { const n = performance.now(); tick((n - dernier) / 1000); dernier = n; }, 200);
  tick(0);
})();
