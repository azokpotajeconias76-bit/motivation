// Messages de motivation
const messages = [
    "La réussite n'est pas finale, l'échec n'est pas fatal : c'est le courage de continuer qui compte.",
    "Le seul moyen de faire du bon travail est d'aimer ce que vous faites.",
    "Croyez en vous et tout sera possible.",
    "Chaque jour est une nouvelle opportunité de réussir.",
    "La persévérance est la clé du succès.",
    "Ne laissez pas les échecs d'hier vous empêcher de réussir aujourd'hui.",
    "Le succès est la somme de petits efforts répétés jour après jour.",
    "Vous êtes capable de plus que vous ne l'imaginez."
];

// Changement de message
let currentIndex = 0;
const messageElement = document.getElementById("message");
const changeButton = document.getElementById("changeMessage");

changeButton.addEventListener("click", function () {
    currentIndex = (currentIndex + 1) % messages.length;
    messageElement.textContent = messages[currentIndex];
});

// Inscription
const form = document.getElementById("form");
const result = document.getElementById("result");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const prenom = document.getElementById("prenom").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!name || !prenom || !email || !password || !confirmPassword) {
        result.textContent = "Tous les champs sont obligatoires.";
        result.style.color = "red";
        return;
    }

    if (!email.includes("@")) {
        result.textContent = "Adresse email invalide.";
        result.style.color = "red";
        return;
    }

    if (password !== confirmPassword) {
        result.textContent = "Les mots de passe ne correspondent pas.";
        result.style.color = "red";
        return;
    }

    result.textContent = `Bienvenue ${prenom}, vous avez été enregistré avec succès !`;
    result.style.color = "green";

    form.reset();
});
