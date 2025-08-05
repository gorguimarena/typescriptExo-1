//Le type number represente tous les nombres (entier, decimal, positif, negatif ...)

let numb: Number = 23.920290;

//La methode permet de retourner un string avec un nombre de chiffre apres la virgul fixé
let numbFixed =  numb.toFixed(2);

//ToString Permet de rendre un number en string avec les options de conversion en binaire, hexa ...
let stringBin = numb.toString(2);

//ToPrecision permet de prendre un nombre de chifre precis sur un nombre
console.log(numb.toPrecision(3)); // Il va prendre 23.9 


//ToExponential permet d'afficher un number en expo 
let expo = numb.toExponential(3);

//ValueOf retourne la valeur primitive d'un objet Number.
let num = new Number(92);

console.log(num.valueOf()); // retourne 92 


