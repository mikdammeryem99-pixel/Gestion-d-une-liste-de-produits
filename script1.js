// Partie A — Création et affichage
const produit1 = { id: 1, nom: "Ordinateur portable", categorie: "Informatique", prix: 6000, stock: 5 };
const produit2 = { id: 2, nom: "Chaise de bureau", categorie: "Maison", prix: 800, stock: 0 };
const produit3 = { id: 3, nom: "Balles de tennis", categorie: "Sport", prix: 150, stock: 20 };
const produit4 = { id: 4, nom: "Imprimante", categorie: "Informatique", prix: 1200, stock: 2 };
const produit5 = { id: 5, nom: "Table à manger", categorie: "Maison", prix: 2500, stock: 1 };
let produits = [produit1, produit2, produit3, produit4, produit5];
console.log("Liste des produits");
for (let i = 0; i < produits.length; i++) {
    let p = produits[i];
    console.log(p.nom + " - " + p.categorie + " - " + p.prix + " DH - " + p.stock);
}

// Partie B — Recherches dans un tableau

// Produits en rupture de stock
console.log(" Produits en rupture de stock ");
for (let i = 0; i < produits.length; i++) {
    let p = produits[i];
    if (p.stock === 0) {
        console.log(p.nom + " - " + p.categorie + " - " + p.prix + " DH - " + p.stock);
    }
}

console.log(" Produits > 500 DH ");
for (let i = 0; i < produits.length; i++) {
    let p = produits[i];
    if (p.prix > 500) {
        console.log(p.nom + " - " + p.categorie + " - " + p.prix + " DH - " + p.stock);
    }
}

// Recherche par catégorie 
let catRecherche = "Informatique"; 
console.log(" Produits de la catégorie " + catRecherche );
for (let i = 0; i < produits.length; i++) {
    let p = produits[i];
    if (p.categorie.toLowerCase() === catRecherche.toLowerCase()) {
        console.log(p.nom + " - " + p.categorie + " - " + p.prix + " DH - " + p.stock);
    }
}

// Partie C — Calculs

// Nombre total de produits et valeur totale du stock
let totalProduits = produits.length;
let valeurStock = 0;
for (let i = 0; i < produits.length; i++) {
    let p = produits[i];
    valeurStock += p.prix * p.stock;
}
console.log("Nombre total de produits : " + totalProduits);
console.log("Valeur totale du stock : " + valeurStock + " DH");

// Produit le moins cher et le plus cher
let produitMoinsCher = produits[0];
let produitPlusCher = produits[0];
for (let i = 1; i < produits.length; i++) {
    let p = produits[i];
    if (p.prix < produitMoinsCher.prix) {
        produitMoinsCher = p;
    }
    if (p.prix > produitPlusCher.prix) {
        produitPlusCher = p;
    }
}
console.log("Produit le moins cher : " + produitMoinsCher.nom + " - " + produitMoinsCher.prix + " DH");
console.log("Produit le plus cher : " + produitPlusCher.nom + " - " + produitPlusCher.prix + " DH");

// Partie D — Mise à jour des données

// Ajouter du stock 
let idAjouter = 3; 
let qteAjouter = 5; 
let produitModif = null;
for (let i = 0; i < produits.length; i++) {
    if (produits[i].id === idAjouter) {
        produitModif = produits[i];
        break;
    }
}
if (produitModif !== null) {
    produitModif.stock += qteAjouter;
    console.log("Produit modifié : " + produitModif.nom + " - " + produitModif.categorie + " - " + produitModif.prix + " DH - " + produitModif.stock);
} else {
    console.log("Produit introuvable");
}

// Supprimer un produit 
let idSupprimer = 2; 
let indexSuppr = -1;
for (let i = 0; i < produits.length; i++) {
    if (produits[i].id === idSupprimer) {
        indexSuppr = i;
        break;
    }
}
if (indexSuppr !== -1) {
    let supprProduit = produits.splice(indexSuppr, 1)[0];
    console.log("Produit supprimé : " + supprProduit.nom + " - " + supprProduit.categorie + " - " + supprProduit.prix + " DH - " + supprProduit.stock);
} else {
    console.log("Produit introuvable");
}

// Partie E — Tri et statistiques

// Trier par prix croissant
let triPrix = produits.slice();
triPrix.sort(function(a, b) { return a.prix - b.prix; });
console.log("Produits triés par prix croissant");
for (let i = 0; i < triPrix.length; i++) {
    let p = triPrix[i];
    console.log(p.nom + " - " + p.prix + " DH");
}

// Trier par stock décroissant
let triStock = produits.slice();
triStock.sort(function(a, b) { return b.stock - a.stock; });
console.log("Produits triés par stock décroissant ");
for (let i = 0; i < triStock.length; i++) {
    let p = triStock[i];
    console.log(p.nom + " - " + p.stock);
}

// Catégorie la plus représentée
let categorieCount = {};
for (let i = 0; i < produits.length; i++) {
    let p = produits[i];
    if (categorieCount[p.categorie] === undefined) {
        categorieCount[p.categorie] = 1;
    } else {
        categorieCount[p.categorie]++;
    }
}
let categorieMax = null;
let maxCount = 0;
for (let cat in categorieCount) {
    if (categorieCount[cat] > maxCount) {
        maxCount = categorieCount[cat];
        categorieMax = cat;
    }
}
console.log("Catégorie la plus représentée : " + categorieMax + " (" + maxCount + " produits)");
