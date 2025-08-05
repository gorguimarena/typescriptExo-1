//TypeOf permet permet de savoir le type d'un element en retournant son type sous format chaine de caractere !


console.log(typeof "moi"); // "string"
console.log(typeof 33); // "number"


//In permet de verifier si un cle existe dans un objet 

class User{
    nom: string;
    pernom: string;
}

const user = new User();

console.log("nom" in user);

//instanceOf permet de savoir si un objet est crée a partir d'une classe en nous retournant un boolean

console.log(user instanceof User);
