const recherche = document.getElementById("recherche");
const categorie = document.getElementById("categorie");
const recettes = Array.from(document.querySelectorAll(".grille-recettes article"));

function filtrerRecettes() {
    const texte = recherche.value.toLowerCase();

    const resultats = recettes.filter(recette => {
        const nom = recette.querySelector("h3").textContent.toLowerCase();

        return nom.includes(texte) &&
            (categorie.value === "toutes" ||
            recette.dataset.categorie === categorie.value);
    });

    recettes.forEach(recette => {
        recette.hidden = !resultats.includes(recette);
    });

    document.getElementById("aucun-resultat").hidden = resultats.length !== 0;
}

recherche.addEventListener("input", filtrerRecettes);
categorie.addEventListener("change", filtrerRecettes);