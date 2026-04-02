// Ouvre le popup avec les infos de la recette
function ouvrirPopup(titre, ingredients, instructions, image, temps, personnes, type, niveau) {
    document.getElementById("popupTitre").innerText = titre;
    document.getElementById("popupIngredients").innerText = ingredients;
    document.getElementById("popupInstructions").innerText = instructions;
    document.getElementById("popupImage").src = image;

    const popupInfos = document.querySelector(".popup-infos");
    popupInfos.innerHTML = `
         <span>⏱️ ${temps}</span>
        <span>👥 ${personnes}</span>
        <span>🍽️ ${type}</span>
        <span class="niveau ${niveau.toLowerCase()}">${niveau}</span>
    `;

    document.getElementById("popupRecette").style.display = "flex";
}

// Ferme le popup
function fermerPopup() {
    document.getElementById("popupRecette").style.display = "none";
}