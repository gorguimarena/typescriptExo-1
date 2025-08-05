// Avec  Nullish coalescing (??),  on prends la seconde une valeur si elle est null ou undefined
let infoNom: any = null;
let infoAge: any = null;

const nom = infoNom ?? "Inconnu";  
const age = infoAge ?? 18;               
