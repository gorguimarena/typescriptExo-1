//indexOf est une methode que l'on utilise sur les string et les tableau pour savoir la position d'un element 
//S'il trouve l'element il renvois son idex sinon -1

let table = ["Mariama", "Fatou", "Ibrahima"];

console.log(table.indexOf("Mariama"));

let texte = "devnokage est le fou des foux !";

console.log(texte.indexOf("fou"));

//mais aujourd'hui include est plus utiliser pour verifier la presence d'un element 

let fruits = ["banana", "pomme", "mangue"];

fruits.includes("banane");

export {fruits};