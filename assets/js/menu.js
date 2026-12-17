
// Sélection de tous les liens du menu de navigation
const liens = document.querySelectorAll(".navbar-nav a");

// Récupération du nom de la page actuelle.
// Si aucun nom de fichier n'est présent, la page est index.html.
const page = window.location.pathname.split("/").pop() || "index.html";

// Parcours des liens pour identifier la page active
liens.forEach(lien => {
    if (lien.getAttribute("href") === page) {

        // Ajout de la classe CSS actif au lien correspondant
        lien.classList.add("actif");
    }
});
