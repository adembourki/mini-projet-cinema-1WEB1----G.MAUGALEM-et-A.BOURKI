// on s'est beaucoup inspiré du js de search et movie comme c'est pratiqument la meme chose et vous pourrez retrouver quelque commentaire
// qui explique un peu les source
// et quand on dit que sa vient de quelque par on parle de l'idée ce n'etait pas du simple copier coller, il y a un travail derriere sa
// que ce soit pour ce js ou un autre

const cleApi = "b8433329";
const detailsFilm = document.querySelector("#details-film");

const params = new URLSearchParams(window.location.search); //l'idée a été reprise sur un forum
const idFilm = params.get("id"); //l'idée a été reprise sur un forum

async function chargerFilm() {
  if (!idFilm) {
    detailsFilm.textContent = "Aucun film trouvé.";
    return;
  }

  try {
    const reponse = await fetch(
      `https://www.omdbapi.com/?apikey=${cleApi}&i=${idFilm}&plot=full`,
    );
    const film = await reponse.json();

    if (film.Response === "True") {
      afficherFilm(film);
    } else {
      detailsFilm.textContent = "Film introuvable.";
    }
  } catch (erreur) {
    console.log(erreur);
    detailsFilm.textContent = "Erreur de chargement.";
  }
}

function afficherFilm(film) {
  detailsFilm.innerHTML = "";

  const titre = document.createElement("h1");
  titre.textContent = film.Title;

  const affiche = document.createElement("img");
  affiche.src =
    film.Poster !== "N/A" ? film.Poster : "../photo/affiche_indisponible.jpg";
  affiche.alt = film.Title;
  affiche.addEventListener("error", () => {
    affiche.src = "../photo/affiche_indisponible.jpg";
  });
  const resume = document.createElement("p");
  resume.textContent = film.Plot;

  const genre = document.createElement("p");
  genre.textContent = "Genre : " + film.Genre;

  const acteurs = document.createElement("p");
  acteurs.textContent = "Acteurs : " + film.Actors;

  let texteNotes = "";
  for (let i = 0; i < film.Ratings.length; i++) {
    texteNotes =
      texteNotes +
      film.Ratings[i].Source +
      " : " +
      film.Ratings[i].Value +
      " | ";
  } //l'idée a été reprise sur un forum
  const notes = document.createElement("p");
  notes.textContent = "Notes : " + texteNotes;

  let dateDvdFr = film.DVD;
  if (film.DVD && film.DVD !== "N/A") {
    const d = new Date(film.DVD);
    let jour = d.getDate();
    let mois = d.getMonth() + 1;
    let annee = d.getFullYear();

    if (jour < 10) jour = "0" + jour;
    if (mois < 10) mois = "0" + mois;

    dateDvdFr = jour + "/" + mois + "/" + annee;
  }

  const sortieDvd = document.createElement("p");
  sortieDvd.textContent = "Sortie DVD : " + dateDvdFr;

  detailsFilm.appendChild(titre);
  detailsFilm.appendChild(affiche);
  detailsFilm.appendChild(resume);
  detailsFilm.appendChild(genre);
  detailsFilm.appendChild(acteurs);
  detailsFilm.appendChild(notes);
  detailsFilm.appendChild(sortieDvd);
}

chargerFilm();
