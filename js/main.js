// Fonctions communes à toutes les pages.
const today = new Date().toISOString().slice(0, 10);

const isUpcoming = (e) => e.date >= today;
const typeLabel = { defile: "Défilé", danse: "Danse", graphisme: "Graphisme", stand: "Stands", animation: "Animation" };

function formatDate(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString("fr-FR", {
    day: "numeric", month: "long", year: "numeric"
  });
}

function creatorName(id) {
  const c = window.CREATORS.find((c) => c.id === id);
  return c ? c.nom : id;
}

function eventCard(e) {
  const names = e.createurs.map(creatorName).join(", ");
  return `
    <article class="card">
      <img src="${e.image}" alt="" loading="lazy">
      <div class="card-body">
        <span class="tag">${typeLabel[e.type] || e.type}</span>
        <h3>${e.titre}</h3>
        <p class="meta">${formatDate(e.date)} · ${e.lieu}</p>
        <p>${e.description}</p>
        <p class="meta">${names}</p>
      </div>
    </article>`;
}

function creatorCard(c) {
  return `
    <article class="card">
      <img src="${c.image}" alt="" loading="lazy">
      <div class="card-body">
        <span class="tag">${c.specialite}</span>
        <h3>${c.nom}</h3>
        <p>${c.bio}</p>
      </div>
    </article>`;
}

// Bloc du programme (accueil)
function programBlock(e) {
  return `
    <article class="bloc">
      <p class="crochet">[${typeLabel[e.type] || e.type}]</p>
      <h3>${e.heure || ""}</h3>
      <ul>${e.createurs.map((id) => `<li>${creatorName(id)}</li>`).join("")}</ul>
    </article>`;
}

// Vidéo en grand en haut de l'accueil : muette, en boucle.
// Pour les personnes qui ont réduit les animations, elle reste en pause sur son image.
function heroVideo(v) {
  const zone = document.querySelector("#une");
  if (!zone || !v) return;
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  zone.innerHTML = `<video src="${v.src}" poster="${v.poster}" muted loop playsinline ${calme ? "" : "autoplay"} preload="auto" aria-label="${v.titre}"></video>`;
  document.querySelector("#une-titre").textContent = `[${v.titre}]`;
}

// Carte d'une édition (page Évènements réalisés) : une photo et l'année, qui mène à la page de l'édition.
function editionCard(annee, couverture) {
  return `
    <a class="edition" href="edition.html?annee=${annee}">
      ${couverture ? `<img src="${couverture.src}" alt="">` : ""}
      <span class="edition-annee">${annee}</span>
      <span class="crochet edition-action">[Voir l'édition →]</span>
    </a>`;
}

// Contenu de la page d'une édition : les photos du défilé et les coulisses
function editionContenu(photos) {
  const defile = photos.filter((p) => p.categorie === "defile");
  const coulisses = photos.filter((p) => p.categorie === "backstage");
  const bloc = (titre, contenu) => contenu ? `<section class="edition-bloc"><p class="meta-ligne"><span class="crochet">[${titre}]</span></p>${contenu}</section>` : "";
  return bloc("Le défilé", defile.length ? `<div class="grille-photos">${defile.map(photoCard).join("")}</div>` : "")
    + bloc("Coulisses", coulisses.length ? `<div class="grille-photos coulisses">${coulisses.map(photoCard).join("")}</div>` : "");
}

// Photo de la galerie (accueil)
function photoCard(p) {
  return `
    <figure class="photo">
      <img src="${p.src}" alt="${p.alt}" loading="lazy">
    </figure>`;
}

// Remplit tous les éléments [data-next="date|lieu"] avec le prochain évènement
function fillNext() {
  const next = EVENTS.filter(isUpcoming).sort(byDateAsc)[0];
  document.querySelectorAll("[data-next]").forEach((el) => {
    const k = el.dataset.next;
    el.textContent = !next ? "À venir" : k === "date" ? formatDate(next.date) : next[k];
  });
}

// Curseur étoile qui suit la souris (seulement avec une vraie souris, pas sur écran tactile)
function curseurEtoile() {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const etoiles = [document.createElement("div"), document.createElement("div")];
  etoiles[1].className = "calque";
  etoiles.forEach((el) => { el.classList.add("curseur", "cache"); el.setAttribute("aria-hidden", "true"); document.body.append(el); });
  document.documentElement.classList.add("avec-etoile");
  addEventListener("mousemove", (e) => {
    const survol = !!(e.target.closest && e.target.closest("a, button, [role=button], label, select"));
    etoiles.forEach((el) => {
      el.style.translate = `${e.clientX}px ${e.clientY}px`;
      el.classList.remove("cache");
      el.classList.toggle("survol", survol);
    });
  });
  document.addEventListener("mouseleave", () => etoiles.forEach((el) => el.classList.add("cache")));
}

// Pied de page, le même sur toutes les pages (écrit une seule fois ici).
// Le logo est animé (vidéo sur fond noir) ; logo fixe pour les personnes qui ont réduit les animations.
// Les adresses de contact et des réseaux sont à remplacer par les vraies.
function piedDePage() {
  const pied = document.querySelector("footer.pied");
  if (!pied) return;
  pied.innerHTML = `
    <div class="pied-haut">
      ${matchMedia("(prefers-reduced-motion: reduce)").matches
        ? `<img class="pied-logo" src="assets/logo/logo-unik-blanc.svg" alt="UNIK">`
        : `<video class="pied-logo" src="assets/video/logo-anime.mp4" poster="assets/video/logo-anime.jpg" autoplay muted loop playsinline aria-label="UNIK"></video>`}
      <div class="pied-colonnes">
        <nav aria-label="Pied de page">
          <p class="crochet">[Le site]</p>
          <a href="index.html" data-roll>Accueil</a>
          <a href="evenements-realises.html" data-roll>Évènements réalisés</a>
          <a href="evenements-a-venir.html" data-roll>Évènements à venir</a>
          <a href="createurs.html" data-roll>Créateurs</a>
        </nav>
        <div>
          <p class="crochet">[Contact]</p>
          <a href="#" data-roll>Adresse e-mail (à remplacer)</a>
          <a href="#" data-roll>Participer (à venir)</a>
        </div>
        <div>
          <p class="crochet">[Réseaux]</p>
          <a href="#" data-roll>Instagram</a>
          <a href="#" data-roll>TikTok</a>
        </div>
      </div>
    </div>
    <div class="pied-bas">
      <p><span class="etoile">© ${new Date().getFullYear()} UNIK</span></p>
      <p><a href="#" data-haut data-roll>Retour en haut ↑</a></p>
    </div>`;
  pied.querySelector("[data-haut]").addEventListener("click", (e) => { e.preventDefault(); scrollTo({ top: 0 }); });
}

// Lettres qui « roulent » au survol : découpe le texte des éléments [data-roll]
// Le texte complet reste lisible par les lecteurs d'écran (.sr).
function rollLetters() {
  document.querySelectorAll("[data-roll]").forEach((el) => {
    const t = el.textContent;
    const letters = [...t].map((c, i) => `<span style="--i:${i}">${c === " " ? "&nbsp;" : c}</span>`).join("");
    el.innerHTML = `<span class="sr">${t}</span><span class="roll" aria-hidden="true">${letters}</span>`;
  });
}
document.addEventListener("DOMContentLoaded", rollLetters);

// Barre haute : calcule où chaque élément empilé doit aller pour former une ligne,
// puis ajoute la classe .scrolled dès qu'on descend un peu (le CSS fait l'animation).
function headerScroll() {
  const header = document.querySelector(".barre-haute");
  if (!header) return;
  // Copie de la barre pour corriger les couleurs (voir .calque dans style.css)
  const calque = header.cloneNode(true);
  calque.classList.add("calque");
  calque.setAttribute("aria-hidden", "true");
  calque.querySelectorAll("a").forEach((a) => a.tabIndex = -1);
  header.after(calque);
  const bars = [header, calque];
  // Le survol d'un lien fait aussi rouler les lettres de sa copie
  const liens = [...header.querySelectorAll("a")], copies = [...calque.querySelectorAll("a")];
  liens.forEach((a, i) => ["mouseenter", "mouseleave", "focus", "blur"].forEach((ev) =>
    a.addEventListener(ev, () => copies[i].classList.toggle("survol", ev === "mouseenter" || ev === "focus"))));

  const place = () => bars.forEach((bar) => bar.querySelectorAll("[data-stack]").forEach((col) => {
    const items = [...col.children];
    const gapY = parseFloat(getComputedStyle(col).rowGap) || 0;
    const mid = (items.length - 1) / 2;
    const widths = items.map((el) => el.offsetWidth + 28);
    items.forEach((el, i) => {
      const x = widths.slice(0, i).reduce((a, b) => a + b, 0);
      el.style.setProperty("--x", x + "px");
      el.style.setProperty("--y", (mid - i) * (el.offsetHeight + gapY) + "px");
      el.style.setProperty("--i", i);
    });
  }));
  place();
  document.fonts.ready.then(place);
  addEventListener("resize", place);
  const onScroll = () => {
    bars.forEach((bar) => bar.classList.toggle("scrolled", scrollY > 40));
    decoupeLogo();
  };
  onScroll();
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", decoupeLogo);
  addEventListener("load", decoupeLogo); // une fois les images chargées, leurs tailles sont connues
}

// Le logo « passe sous » la page blanche : on coupe le logo complet sous le bord bas de la vidéo,
// et on ne montre l'œil qu'en dessous de ce bord. Sans vidéo (autres pages), seul l'œil est visible.
function decoupeLogo() {
  const hero = document.querySelector(".hero");
  const bord = hero ? hero.getBoundingClientRect().bottom : -Infinity;
  document.querySelectorAll(".logo-complet").forEach((img) => {
    const r = img.getBoundingClientRect();
    img.style.clipPath = `inset(0 0 ${Math.min(r.height, Math.max(0, r.bottom - bord))}px 0)`;
  });
  document.querySelectorAll(".logo-mono").forEach((img) => {
    const r = img.getBoundingClientRect();
    img.style.clipPath = `inset(${Math.min(r.height, Math.max(0, bord - r.top))}px 0 0 0)`;
  });
}

// Découpe un texte en mots qui apparaissent un par un quand il arrive à l'écran
function revealWords(selector) {
  document.querySelectorAll(selector).forEach((el) => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map((w, i) => `<span class="mot" style="--i:${i}">${w}</span>`).join(" ");
    new IntersectionObserver(([e], obs) => {
      if (e.isIntersecting) { el.classList.add("visible"); obs.disconnect(); }
    }, { threshold: .4 }).observe(el);
  });
}

// Pas de clic droit sur le site (ni d'images qu'on fait glisser pour les enregistrer)
document.addEventListener("contextmenu", (e) => e.preventDefault());
document.addEventListener("dragstart", (e) => { if (e.target.tagName === "IMG") e.preventDefault(); });

// Transition entre les pages : on fait d'abord entrer le rideau (.sortie), puis on change de page.
// Les ancres sur la même page (#programme…), les liens externes et les nouveaux onglets ne sont pas concernés.
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href]");
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin || url.pathname === location.pathname) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  e.preventDefault();
  let parti = false;
  const partir = () => { if (!parti) { parti = true; location.href = a.href; } };
  document.body.classList.add("sortie");
  // On change de page quand le rideau a fini de couvrir l'écran (ou au bout de 0,8 s par sécurité)
  document.body.addEventListener("animationend", (ev) => { if (ev.animationName === "rideau-arrive") partir(); });
  setTimeout(partir, 800);
});

// Le rideau se lève quand la page est prête : polices chargées et photos du haut de page décodées
// (au plus tard après 1,5 s pour ne pas faire attendre sur une connexion lente).
function pagePrete() {
  const images = [...document.querySelectorAll("img:not([loading=lazy])")].map((img) => img.decode().catch(() => {}));
  const attente = new Promise((r) => setTimeout(r, 1500));
  Promise.race([Promise.all([document.fonts.ready, ...images]), attente])
    .then(() => requestAnimationFrame(() => document.body.classList.add("prete")));
}

// Retour arrière du navigateur : la page revient du cache avec le rideau baissé, on le relève
addEventListener("pageshow", (e) => { if (e.persisted) document.body.classList.remove("sortie"); });

document.addEventListener("DOMContentLoaded", () => {
  pagePrete();
  curseurEtoile();
  headerScroll();
  revealWords("[data-mots]");
});

function render(selector, items, card, emptyMsg) {
  const el = document.querySelector(selector);
  if (!el) return;
  el.innerHTML = items.length ? items.map((x, i) => card(x, i)).join("") : `<p class="empty">${emptyMsg}</p>`;
}

const byDateAsc = (a, b) => a.date.localeCompare(b.date);
const byDateDesc = (a, b) => b.date.localeCompare(a.date);

// Pied de page : tout de suite (le script est en bas de page), avant le découpage des lettres.
// Placé à la fin du fichier pour que toutes les fonctions et constantes au-dessus existent déjà.
piedDePage();
