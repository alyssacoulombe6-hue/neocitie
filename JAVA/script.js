//CONSTANTES
const lecteur = document.getElementById('lecteurAudio');

const albumContainer = document.getElementById("albumContainer");
const albumList = document.getElementById("albumList");

const img = document.getElementById("radio");

//---* MUSIQUE DE FOND *---///
// Ajuster le volume à 30% (comme dans votre ancienne config SCM)
lecteur.volume = 0.3;


//---* ARC D'ALBUMS *---///
// Hauteur de la liste originale
const cycleHeight = albumList.offsetHeight;

// Ajouter suffisamment de copies
while (albumContainer.scrollHeight < cycleHeight * 3) {
    const copie = albumList.cloneNode(true);

    copie.removeAttribute("id");
    copie.setAttribute("aria-hidden", "true");

    albumContainer.appendChild(copie);
}

// Commencer au milieu
albumContainer.scrollTop = cycleHeight;

// Défilement infini
albumContainer.addEventListener("scroll", function () {

    if (albumContainer.scrollTop >= cycleHeight * 2) {
        albumContainer.scrollTop -= cycleHeight;
    }

    else if (albumContainer.scrollTop <= 0) {
        albumContainer.scrollTop += cycleHeight;
    }

});

//---* RADIO *---///
//animation radio:hover

img.addEventListener("mouseenter", () => {
  img.src = "asset/radio-ouverte.png";
});

img.addEventListener("mouseleave", () => {
  img.src = "asset/radio-ferme.png";
});
