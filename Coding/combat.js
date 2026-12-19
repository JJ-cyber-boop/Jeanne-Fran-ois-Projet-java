const ohtani = {
    nom: "Ohtani",
    pointsDeVie: 30,
    attaque: 8
};

const judge = {
    nom: "Judge",
    pointsDeVie: 25,
    attaque: 6
};

const boutonAttaque = document.querySelector("#attack-button");
const boutonRecommencer = document.querySelector("#reset-button");
const messageCombat = document.querySelector("#battle-message");

function afficherPointsDeVie() {
    document.querySelector("#dragon-hp").textContent = ohtani.pointsDeVie;
    document.querySelector("#knight-hp").textContent = judge.pointsDeVie;
}

function attaquer(carteAttaquante, carteAdverse) {
    carteAdverse.pointsDeVie -= carteAttaquante.attaque;

    if (carteAdverse.pointsDeVie < 0) {
        carteAdverse.pointsDeVie = 0;
    }

}

function lancerUnTour() {
    attaquer(ohtani, judge);

    if (judge.pointsDeVie === 0) {
        terminerCombat("Ohtani remporte le duel !");
    } else {
        attaquer(judge, ohtani);

        if (ohtani.pointsDeVie === 0) {
            terminerCombat("Judge remporte le duel !");
        } else {
            messageCombat.textContent = "Le combat continue.";
        }
    }

    afficherPointsDeVie();
}

function terminerCombat(message) {
    messageCombat.textContent = message;
    boutonAttaque.disabled = true;
}

function recommencerCombat() {
    ohtani.pointsDeVie = 30;
    judge.pointsDeVie = 25;

    afficherPointsDeVie();
    journalCombat.innerHTML = "";
    boutonAttaque.disabled = false;
    messageCombat.textContent =
        "Les deux cartes sont prêtes. Que le duel commence !";
}

boutonAttaque.addEventListener("click", lancerUnTour);
boutonRecommencer.addEventListener("click", recommencerCombat);