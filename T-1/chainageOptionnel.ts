//Chainage optionnel , nous permet de ne pas avoir d'erreur si une propriété est absente: syntaxe ?.

const tableau = [1, 2, 3];

console.log(tableau?.[1]);  
console.log(tableau?.[5]);   
