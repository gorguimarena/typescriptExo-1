// Permettent d’écrire des fonctions flexibles et typées dynamiquement.

function identity<T>(arg: T): T {
  return arg;
}

console.log(identity<Number>(new Number(989)));
