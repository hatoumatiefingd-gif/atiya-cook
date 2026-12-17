
/* Objet contenant les données des recettes.
   Chaque recette possède un identifiant unique et plusieurs propriétés.
   Les ingrédients et les étapes sont stockés dans des tableaux. */

const recettes = {
    nems: {
        nom: "Nems",
        image: "nems.jpg",
        temps: "40 minutes",
        difficulte: "Moyenne",
        ingredients: [
            "Feuilles de riz", "Poulet haché", "Carottes",
            "Vermicelles de riz", "Oignon", "Sel et poivre", "Huile"
        ],
        etapes: [
            "Préparer les légumes et les vermicelles.",
            "Mélanger les ingrédients de la farce.",
            "Humidifier les feuilles de riz.",
            "Garnir et rouler les nems.",
            "Faire frire jusqu'à ce qu'ils soient dorés et bien cuits."
        ]
    },

    attieke: {
        nom: "Attiéké poisson",
        image: "attieke.jpg",
        temps: "45 minutes",
        difficulte: "Facile",
        ingredients: [
            "Attiéké", "Poisson", "Tomates", "Oignons",
            "Concombre", "Citron", "Huile et épices"
        ],
        etapes: [
            "Nettoyer et assaisonner le poisson.",
            "Faire frire ou griller le poisson jusqu'à cuisson complète.",
            "Réchauffer l'attiéké à la vapeur.",
            "Découper les légumes.",
            "Servir le tout avec du citron."
        ]
    },

    thieboudiene: {
        nom: "Thiéboudiène",
        image: "thieboudiene.jpg",
        temps: "1 h 30",
        difficulte: "Moyenne",
        ingredients: [
            "Riz", "Poisson", "Concentré de tomates", "Carottes",
            "Chou", "Manioc", "Aubergines", "Oignons et épices"
        ],
        etapes: [
            "Nettoyer et assaisonner le poisson.",
            "Préparer la sauce tomate.",
            "Ajouter le poisson et les légumes.",
            "Laisser cuire puis retirer le poisson et les légumes.",
            "Faire cuire le riz dans la sauce.",
            "Servir le riz avec le poisson et les légumes."
        ]
    },

    degue: {
        nom: "Dèguè",
        image: "degue.jpg",
        temps: "30 minutes",
        difficulte: "Facile",
        ingredients: [
            "Semoule de mil", "Yaourt nature", "Lait",
            "Sucre", "Sucre vanillé"
        ],
        etapes: [
            "Faire cuire la semoule de mil à la vapeur.",
            "Laisser refroidir la semoule.",
            "Mélanger le yaourt, le lait et le sucre.",
            "Ajouter la semoule au mélange.",
            "Placer au réfrigérateur avant de servir."
        ]
    },

    yassa: {
        nom: "Poulet yassa",
        image: "yassa.jpg",
        temps: "1 heure",
        difficulte: "Facile",
        ingredients: [
            "Poulet", "Oignons", "Citrons", "Moutarde",
            "Ail", "Huile", "Sel et poivre", "Riz"
        ],
        etapes: [
            "Faire mariner le poulet avec le citron, la moutarde et les épices.",
            "Découper les oignons.",
            "Faire dorer le poulet.",
            "Faire revenir les oignons.",
            "Ajouter le poulet et laisser mijoter jusqu'à cuisson complète.",
            "Servir avec du riz blanc."
        ]
    },

    chawarma: {
        nom: "Chawarma au poulet",
        image: "chawarma.jpg",
        temps: "35 minutes",
        difficulte: "Facile",
        ingredients: [
            "Pain tortilla", "Poulet", "Salade", "Tomates",
            "Oignons", "Sauce blanche", "Huile et épices"
        ],
        etapes: [
            "Découper et assaisonner le poulet.",
            "Faire cuire le poulet à la poêle.",
            "Découper les légumes.",
            "Garnir le pain avec le poulet et les légumes.",
            "Ajouter la sauce et rouler le pain."
        ]
    }
};


/* Affichage dynamique de la recette */

const detail = document.getElementById("detail");

// Vérification de l'existence de la section détail dans la page
if (detail) {

    // Récupération de l'identifiant de la recette dans l'URL
    const id = new URLSearchParams(window.location.search).get("id");
    const recette = recettes[id];

    if (recette) {

        // textContent permet de modifier le contenu textuel d'un élément HTML
        document.getElementById("nom").textContent = recette.nom;
        document.getElementById("temps").textContent = recette.temps;
        document.getElementById("difficulte").textContent = recette.difficulte;

        // Modification du chemin et du texte alternatif de l'image
        const photo = document.getElementById("photo");
        photo.src = "assets/images/" + recette.image;
        photo.alt = recette.nom;

        const ingredients = document.getElementById("ingredients");
        const etapes = document.getElementById("etapes");

        // forEach parcourt chaque élément du tableau.
        // innerHTML permet d'ajouter ici les balises li à la liste.
        recette.ingredients.forEach(ingredient => {
            ingredients.innerHTML += `<li>${ingredient}</li>`;
        });

        recette.etapes.forEach(etape => {
            etapes.innerHTML += `<li>${etape}</li>`;
        });

    } else {
        // Gestion du cas où la recette n'existe pas
        document.getElementById("nom").textContent = "Recette introuvable";
        detail.hidden = true;
    }
}


/* Gestion du formulaire de contact */

const formulaire = document.getElementById("form-contact");

if (formulaire) {

    // Écoute de l'événement de soumission du formulaire
    formulaire.addEventListener("submit", function(event) {

        // Empêche la soumission classique et le rechargement de la page
        event.preventDefault();

        document.getElementById("confirmation").textContent =
            "Merci pour votre message ! Formulaire validé avec succès.";

        // Réinitialisation des champs du formulaire
        formulaire.reset();
    });
}
