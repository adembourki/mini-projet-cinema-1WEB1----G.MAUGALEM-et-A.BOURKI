// la grande partie du code a été pris et remoduler depuis plusieurs forum//documentation et 3 video youtube et les ppt du cours nous ont aussi aider//

const cleApi = "b8433329";
const listeFilm = document.querySelector("#liste-film");
const boutonCharger = document.querySelector("#boutton_charger");
let pageActuelle = 1;

async function chargerFilms(page) {
  try {
    const reponse = await fetch(
      `https://www.omdbapi.com/?apikey=${cleApi}&s=spider&page=${page}`,
    );
    const donnees = await reponse.json();

    if (donnees.Response === "True") {
      await afficherFilms(donnees.Search);
    } else {
      listeFilm.textContent = "Aucun film trouvé.";
    }
  } catch (erreur) {
    listeFilm.textContent = "Erreur lors du chargement.";
    console.log(erreur);
  }
}

if (boutonCharger) {
  boutonCharger.addEventListener("click", function () {
    pageActuelle = pageActuelle + 1;
    chargerFilms(pageActuelle);
  });
}

async function recupererResume(imdbId) {
  try {
    const reponse = await fetch(
      `https://www.omdbapi.com/?apikey=${cleApi}&i=${imdbId}&plot=short`,
    );
    const donnees = await reponse.json();

    if (donnees.Response === "True" && donnees.Plot && donnees.Plot !== "N/A") {
      return donnees.Plot;
    }

    return "Résumé non disponible.";
  } catch (erreur) {
    console.log(erreur);
    return "Résumé non disponible.";
  }
}

async function afficherFilms(films) {
  for (let i = 0; i < films.length; i++) {
    const film = films[i];

    const carte = document.createElement("article");
    carte.classList.add("carte-film");

    const img = document.createElement("img");
    img.classList.add("affiche-film");
    img.src =
      film.Poster !== "N/A" ? film.Poster : "../photo/affiche_indisponible.jpg";
    img.alt = film.Title;

    affiche.src =
      film.Poster !== "N/A" ? film.Poster : "../photo/affiche_indisponible.jpg";
    affiche.addEventListener("error", () => {
      affiche.src = "../photo/affiche_indisponible.jpg";
    });

    const titre = document.createElement("h2");
    titre.classList.add("titre-film");
    titre.textContent = film.Title;

    const resume = document.createElement("p");
    resume.classList.add("resume-film");
    resume.textContent = await recupererResume(film.imdbID);

    const lien = document.createElement("a");
    lien.classList.add("lien-film");
    lien.href = `movie.html?id=${film.imdbID}`;
    lien.textContent = "En savoir plus";

    carte.appendChild(img);
    carte.appendChild(titre);
    carte.appendChild(resume);
    carte.appendChild(lien);

    listeFilm.appendChild(carte);
  }
}

chargerFilms(pageActuelle);
