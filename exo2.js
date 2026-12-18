
function fraisCarte(montant) {
    return montant * 0.02; 
}

function fraisWallet(montant) {
    return montant * 0.02; 
}

function fraisLivraison(montant) {
    return montant * 0.01; 
}

function effectuerPaiement(montant, calculerFrais) {

    if (montant <= 0) {
        console.log("Erreur : montant invalide !");
        return;
    }

    let frais = calculerFrais(montant);
    let total = montant + frais;

    console.log("Montant initial :", montant, "DH");
    console.log("Frais :", frais, "DH");
    console.log("Total à payer :", total, "DH");
}

effectuerPaiement(1000, fraisCarte);
effectuerPaiement(1000, fraisWallet);
effectuerPaiement(1000, fraisLivraison);


function fraisVirement(montant) {
    return 0;
}

effectuerPaiement(1000, fraisVirement);

function confirmerEmail(total) {
    console.log("Confirmation par Email :", total, "DH");
}

function confirmerSMS(total) {
    console.log("Confirmation par SMS :", total, "DH");
}



function effectuerPaiement(montant, calculerFrais, confirmation) {

    if (montant <= 0) {
        console.log("Erreur : montant invalide !");
        return;
    }
    let frais = calculerFrais(montant);
    let total = montant + frais;

    console.log("Montant initial :", montant, "DH");
    console.log("Frais :", frais, "DH");
    console.log("Total à payer :", total, "DH");
    if (confirmation) {
        confirmation(total);
    }
}

effectuerPaiement(1000, fraisCarte, confirmerEmail);
effectuerPaiement(500, fraisWallet, confirmerSMS);


effectuerPaiement(
    1000,

    function(montant) {
        return montant * 0.05;
    },

    total => console.log("Paiement confirmé :", total, "DH")
);
