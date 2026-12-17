
// Sélection des champs de recherche et de catégorie
const recherche = document.getElementById("recherche");
const categorie = document.getElementById("categorie");

// Array.from transforme la liste des éléments HTML en tableau
// afin de pouvoir utiliser la méthode filter()
const articles = Array.from(document.querySelectorAll(".grille-recettes article"));

function filtrerRecettes() {

    // Conversion en minuscules pour ignorer les différences de majuscules
    const texte = recherche.value.toLowerCase();

    // filter() crée un nouveau tableau contenant les recettes
    // qui correspondent à la recherche et à la catégorie sélectionnée
    const resultats = articles.filter(recette => {
        const nom = recette.querySelector("h3").textContent.toLowerCase();

        // includes() vérifie si le nom contient le texte recherché.
        // dataset.categorie récupère la valeur de l'attribut data-categorie.
        return nom.includes(texte) &&
            (categorie.value === "toutes" ||
            recette.dataset.categorie === categorie.value);
    });

    // Masquer les recettes qui ne figurent pas dans les résultats
    articles.forEach(recette => {
        recette.hidden = !resultats.includes(recette);
    });

    // Afficher le message uniquement si aucun résultat n'est trouvé
    document.getElementById("aucun-resultat").hidden = resultats.length !== 0;
}

// Relancer le filtrage à chaque saisie ou changement de catégorie
recherche.addEventListener("input", filtrerRecettes);
categorie.addEventListener("change", filtrerRecettes);
