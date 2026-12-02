// Vidéo en grand en haut de l'accueil (lecture automatique, sans le son, en boucle)
// poster : image affichée pendant le chargement
window.VIDEO_UNE = {
  src: "assets/video/aftermovie-2026.mp4",
  poster: "assets/video/aftermovie-2026.jpg",
  titre: "Aftermovie — Édition 2026"
};

// Photos du site. Pour en ajouter une : mets le fichier dans assets/img/, puis copie un bloc.
// categorie : "couverture" (image de la carte de l'année, format 3:1), "accroche" (à droite du texte d'accroche), "defile" ou "backstage"
// annee : l'édition de la photo (elle apparaît dans la carte de cette année, page Évènements réalisés)
// alt : décris ce qu'on voit (lu par les lecteurs d'écran), credit : le ou la photographe
window.PHOTOS = [
  { src: "assets/img/edition-2026/couverture.jpg", annee: 2026, categorie: "couverture", credit: "Sacha",
    alt: "Mannequin en tenue blanche à motifs fleuris, maquillage rose, sur le podium" },
  { src: "assets/img/edition-2026/accroche.jpg", annee: 2026, categorie: "accroche", credit: "Sacha",
    alt: "Mannequin en long manteau noir à capuche et lunettes de soleil, sur le podium" },
  { src: "assets/img/edition-2026/accroche-2.jpg", annee: 2026, categorie: "accroche", credit: "Sacha",
    alt: "Mannequin en veste noire à boutons militaires et jean brut, sur le podium" },

  { src: "assets/img/edition-2026/defile-01.jpg", annee: 2026, categorie: "defile", credit: "Sacha",
    alt: "Mannequin en tenue blanche à motifs fleuris, capuche et jupe drapée" },
  { src: "assets/img/edition-2026/defile-02.jpg", annee: 2026, categorie: "defile", credit: "Sacha",
    alt: "Mannequin en pull noir, chaînes argentées et jean délavé effet frangé" },
  { src: "assets/img/edition-2026/defile-03.jpg", annee: 2026, categorie: "defile", credit: "Sacha",
    alt: "Mannequin en veste en fausse fourrure grise, mini-jupe en jean et bottes noires" },
  { src: "assets/img/edition-2026/defile-04.jpg", annee: 2026, categorie: "defile", credit: "Sacha",
    alt: "Mannequin en robe courte kaki ajourée et bottes noires" },
  { src: "assets/img/edition-2026/defile-05.jpg", annee: 2026, categorie: "defile", credit: "Sacha",
    alt: "Mannequin en dentelle blanche à capuche et jupe courte à volants" },
  { src: "assets/img/edition-2026/defile-06.jpg", annee: 2026, categorie: "defile", credit: "Sacha",
    alt: "Mannequin en haut rouge et blanc à motifs et pantalon noir large" },
  { src: "assets/img/edition-2026/defile-07.jpg", annee: 2026, categorie: "defile", credit: "Sacha",
    alt: "Mannequin en ensemble noir à motifs et capuche, ventre découvert" },
  { src: "assets/img/edition-2026/defile-08.jpg", annee: 2026, categorie: "defile", credit: "Sacha",
    alt: "Mannequin rousse en blazer noir et pantalon en dentelle noire" },
  { src: "assets/img/edition-2026/defile-09.jpg", annee: 2026, categorie: "defile", credit: "Sacha",
    alt: "Mannequin en haut à sequins et jupe noire déstructurée, défilé en extérieur sur la terrasse" },

  { src: "assets/img/edition-2026/backstage-01.jpg", annee: 2026, categorie: "backstage", credit: "Andrea",
    alt: "Portrait en noir et blanc d'un mannequin en t-shirt noir dans les coulisses" },
  { src: "assets/img/edition-2026/backstage-02.jpg", annee: 2026, categorie: "backstage", credit: "Andrea",
    alt: "Mannequin de profil pendant le maquillage, en noir et blanc" },
  { src: "assets/img/edition-2026/backstage-03.jpg", annee: 2026, categorie: "backstage", credit: "Andrea",
    alt: "Deux mannequins en pantalons déchirés qui se préparent en coulisses, en noir et blanc" },
  { src: "assets/img/edition-2026/backstage-04.jpg", annee: 2026, categorie: "backstage", credit: "Andrea",
    alt: "Mannequin assis en jean brut et pull noir, attendant son passage, en noir et blanc" }
];
