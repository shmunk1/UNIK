// Pour ajouter un évènement : copie un bloc, change les valeurs. Rien d'autre à toucher.
// type : "defile", "danse", "graphisme", "stand" ou "animation" — date au format AAAA-MM-JJ
// heure : texte libre ("14h00", "Toute la journée")
// createurs : id de creators.js, ou un nom écrit directement (compagnie, artiste…)
// Un évènement passe tout seul de "À venir" à "Archives" quand sa date est dépassée.
window.EVENTS = [
  {
    id: "defile-exemple-1",
    titre: "Défilé d'exemple (à remplacer)",
    type: "defile",
    date: "2026-12-12",
    heure: "[Heure]",
    lieu: "[Lieu]",
    description: "Texte de présentation de l'évènement.",
    image: "assets/img/placeholder.jpg",
    createurs: ["createur-exemple"]
  },
  {
    id: "danse-exemple-1",
    titre: "Danse d'exemple (à remplacer)",
    type: "danse",
    date: "2026-12-12",
    heure: "[Heure]",
    lieu: "[Lieu]",
    description: "Texte de présentation de l'évènement.",
    image: "assets/img/placeholder.jpg",
    createurs: ["[Compagnie]", "[Danseur·se]"]
  },
  {
    id: "graphisme-exemple-1",
    titre: "Graphisme d'exemple (à remplacer)",
    type: "graphisme",
    date: "2026-12-12",
    heure: "[Heure]",
    lieu: "[Lieu]",
    description: "Texte de présentation de l'évènement.",
    image: "assets/img/placeholder.jpg",
    createurs: ["[Artiste]"]
  },
  {
    id: "stands-exemple-1",
    titre: "Stands d'exemple (à remplacer)",
    type: "stand",
    date: "2026-12-12",
    heure: "Toute la journée",
    lieu: "[Lieu]",
    description: "Texte de présentation de l'évènement.",
    image: "assets/img/placeholder.jpg",
    createurs: ["createur-exemple"]
  },
  {
    id: "animation-exemple-1",
    titre: "Animation d'exemple (à remplacer)",
    type: "animation",
    date: "2026-09-20",
    heure: "[Heure]",
    lieu: "[Lieu]",
    description: "Texte de présentation de l'évènement passé.",
    image: "assets/img/placeholder.jpg",
    createurs: ["createur-exemple"]
  }
];
