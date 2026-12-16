const liens = document.querySelectorAll(".navbar-nav a");

liens.forEach(lien => {
    if (lien.href === window.location.href) {
        lien.classList.add("actif");
    }
});