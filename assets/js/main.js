/* Affichage des recettes */

if (document.getElementById("detail")) {

    const id = new URLSearchParams(window.location.search).get("id");
    const recette = recettes[id];

    if (recette) {
        document.getElementById("nom").textContent = recette.nom;
        document.getElementById("photo").src = "assets/images/" + recette.image;
        document.getElementById("photo").alt = recette.nom;
        document.getElementById("temps").textContent = recette.temps;
        document.getElementById("difficulte").textContent = recette.difficulte;

        recette.ingredients.forEach(ingredient => {
            document.getElementById("ingredients").innerHTML += `<li>${ingredient}</li>`;
        });

        recette.etapes.forEach(etape => {
            document.getElementById("etapes").innerHTML += `<li>${etape}</li>`;
        });

    } else {
        document.getElementById("nom").textContent = "Recette introuvable";
        document.getElementById("detail").hidden = true;
    }
}

/* Formulaire de contact */

const formulaire = document.getElementById("form-contact");

if (formulaire) {
    formulaire.addEventListener("submit", function(event) {
        event.preventDefault();

        document.getElementById("confirmation").textContent =
            "Merci pour votre message ! Formulaire validé avec succès.";

        formulaire.reset();
    });
}