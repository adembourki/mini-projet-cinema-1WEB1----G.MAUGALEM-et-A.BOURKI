const CLE_API = "b8433329";

const champRecherche = document.getElementById("search");
const conteneurResultats = document.getElementById("result");
const boutonChargerPlus = document.getElementById("charger-plus");

async function rechercherFilms(requete, page = 1) {
  const url = `https://www.omdbapi.com/?apikey=${CLE_API}&s=${encodeURIComponent(requete)}&page=${page}`;

  try {
    const reponse = await fetch(url);
    if (!reponse.ok) {
      throw new Error(`Erreur HTTP ${reponse.status}`);
    }
    return await reponse.json();
  } catch (erreur) {
    console.error("Recherche impossible :", erreur);
    return { Response: "False", Error: "Impossible de contacter le serveur." };
  }
}

function creerCarteFilm(film) {
  const carte = document.createElement("article");
  const affiche = document.createElement("img");
  const titre = document.createElement("h2");
  const lien = document.createElement("a");

  carte.classList.add("carte");
  affiche.classList.add("carte-affiche");
  titre.classList.add("carte-titre");
  lien.classList.add("carte-lien");

  affiche.src =
    film.Poster !== "N/A" ? film.Poster : "../photo/affiche_indisponible.jpg";
  affiche.addEventListener("error", () => {
    affiche.src = "../photo/affiche_indisponible.jpg";
  });
  affiche.alt = `Affiche du film ${film.Title}`;
  titre.textContent = film.Title;
  lien.textContent = "En savoir plus";
  lien.href = `movie.html?id=${film.imdbID}`;

  carte.append(affiche, titre, lien);

  return carte;
}

let minuteur;
let requeteEnCours = "";
let nombreResultats = 0;
let page = 1;

function afficherFilms(donnees, ajouter = false) {
  if (!ajouter) {
    conteneurResultats.replaceChildren();
  }

  if (donnees.Response === "False") {
    if (!ajouter) {
      const message = document.createElement("p");
      message.textContent = "Aucun film trouvé. Essayez un autre titre.";
      conteneurResultats.append(message);
    }
    return;
  }

  donnees.Search.forEach((film) => {
    conteneurResultats.append(creerCarteFilm(film));
  });
}

function mettreAJourBouton() {
  boutonChargerPlus.hidden = page * 10 >= nombreResultats;
}

champRecherche.addEventListener("input", () => {
  clearTimeout(minuteur);

  const requete = champRecherche.value.trim();

  if (requete === "") {
    conteneurResultats.replaceChildren();
    boutonChargerPlus.hidden = true;
    requeteEnCours = "";
    nombreResultats = 0;
    page = 1;
    return;
  }

  minuteur = setTimeout(async () => {
    const donnees = await rechercherFilms(requete, 1);

    if (requete !== champRecherche.value.trim()) {
      return;
    }

    requeteEnCours = requete;
    page = 1;
    nombreResultats =
      donnees.Response === "True" ? Number(donnees.totalResults) : 0;

    afficherFilms(donnees);
    mettreAJourBouton();
  }, 300);
});

boutonChargerPlus.addEventListener("click", async () => {
  const requeteDuClic = requeteEnCours;
  const pageSuivante = page + 1;

  boutonChargerPlus.disabled = true;
  const donnees = await rechercherFilms(requeteDuClic, pageSuivante);
  boutonChargerPlus.disabled = false;

  if (requeteDuClic !== champRecherche.value.trim()) {
    return;
  }

  if (donnees.Response === "True") {
    page = pageSuivante;
    afficherFilms(donnees, true);
    mettreAJourBouton();
  }
});
