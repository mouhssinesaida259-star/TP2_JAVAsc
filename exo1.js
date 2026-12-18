const produits = [ 
{ nom: "Clavier", prix: 250, stock: 10 }, 
{ nom: "Souris", prix: 120, stock: 0 }, 
{ nom: "Écran", prix: 1800, stock: 5 }, 
{ nom: "Casque", prix: 350, stock: 8 }, 
{ nom: "Webcam", prix: 450, stock: 0 } 
]; 

function parcourirProduit(produits , callback){
    for(let produit of produits){
        callback(produit);
    }
}

function afficherProduit(produit){
    console.log(produit.nom , produit.prix , produit.stock);
}

function afficherSIdisponible(produit){
    if (produit.stock> 0){
        console.log(produit.nom);
    }

}

function afficherAvecReduction(produit){
    let nouveauPrix = produit.prix * 0.9;
    console.log(produit.nom, "Prix réduit :", nouveauPrix); 
}

parcourirProduit(produits , afficherProduit);
console.log("Produits disponibles :");
parcourirProduit(produits , afficherSIdisponible);
console.log("les produits avec reduction :");
parcourirProduit(produits , afficherAvecReduction);


function filtrerProduits(produits , condition){
    let nvTab = [];
    for(let produit of produits){
        if(condition(produit)){
            nvTab.push(produit);
        }
    }
    return nvTab;
}

function produitDispo(produit){
    return produit.stock > 0;
}

function prixMoins(produit){
    return produit.prix < 500 ;
}

function ruptureStock(produit){
    return produit.stock === 0;
}

console.log("les produit moins de 500 dh :");
let t=filtrerProduits(produits , prixMoins);
console.log(t);

console.log("Produits en rupture de stock :");
console.log(filtrerProduits(produits, ruptureStock));


function transformationProduit(produits , callback){
    let tab2 = [];
    for(let produit of produits ){
        tab2.push(callback(produit)) ; 
    }

    return tab2;
}

function prixReduit(produit) {
    return produit.prix * 0.8;
}

function valeurStock(produit) {
    return produit.prix * produit.stock;
}

function obtenirNom(produit) {
    return produit.nom;
}

console.log("Les noms :");
console.log(transformationProduit(produits, obtenirNom));

console.log("Les prix après réduction de 20% :");
console.log(transformationProduit(produits, prixReduit));

console.log("Les valeurs du stock :");
console.log(transformationProduit(produits, valeurStock));


function disponible(produit) {
    return produit.stock > 0;
}

console.log("Fonction déclarée :");
console.log(filtrerProduits(produits, disponible));

console.log("Fonction anonyme :");

console.log(filtrerProduits(produits, function(produit) {
    return produit.stock > 0;
}));

console.log("Fonction fléchée :");

console.log(filtrerProduits(produits, (produit) => produit.stock > 0));

console.log("Avec forEach :");
produits.forEach(function(produit) {
    console.log(produit.nom);
});

console.log("Avec filter :");
let disponibles = produits.filter(produit => produit.stock > 0);
console.log(disponibles);


console.log("Avec map :");
let noms = produits.map(produit => produit.nom);
console.log(noms);


console.log("Produits disponibles à moins de 500 DH :");
let resultat = produits
    .filter(produit => produit.stock > 0 && produit.prix < 500)
    .map(produit => produit.nom);

console.log(resultat);