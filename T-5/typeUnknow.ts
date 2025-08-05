// c'est comme any, mais plus sur car il faut vérifier le type avant l'utilisation.

let value: unknown = "Hello";

if (typeof value === "string") {
  console.log(value.toUpperCase());
}

// cette syntaxe vas generé une erreur 
// console.log(value.toUpperCase());
