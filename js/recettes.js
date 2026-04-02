// ===========================
// FILTRES PAR CATÉGORIE
// ===========================
const categories = document.querySelectorAll(".categorie-item");
const cartes = document.querySelectorAll(".carte-recette");
let filtreActuel = "tous";

categories.forEach(cat => {
    cat.addEventListener("click", () => {

        // Retirer l'ancien actif
        categories.forEach(c => c.classList.remove("actif"));
        cat.classList.add("actif");

        filtreActuel = cat.dataset.filtre;

        appliquerFiltreEtRecherche();
    }); 
});

// ===========================
// BARRE DE RECHERCHE
// ===========================
const barreRecherche = document.getElementById("barreRecherche");

barreRecherche.addEventListener("keyup", () => {
    appliquerFiltreEtRecherche();
});

// ===========================
// FONCTION GLOBALE
// Filtre + Recherche combinés
// ===========================
function appliquerFiltreEtRecherche() {
    const texteRecherche = barreRecherche.value.toLowerCase();

    cartes.forEach(carte => {

        const titre = carte.querySelector(".titre-carte").innerText.toLowerCase();
        const type = carte.dataset.type.toLowerCase(); // ex : "dessert rapide"

        const correspondRecherche = titre.includes(texteRecherche);

        const correspondFiltre =
            filtreActuel === "tous" ||
            type.includes(filtreActuel.toLowerCase());

        // Affichage final
        carte.style.display =
            (correspondRecherche && correspondFiltre) ? "block" : "none";
    });
}