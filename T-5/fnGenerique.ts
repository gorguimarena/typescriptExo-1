// Une fonction generique permet d'avoir des comportement par rapport a la classe generique

import Animal from "./heritage";

//exemple
// Ici keyUser prend que les cle de la classe Animal 
function keyUser<T extends keyof Animal>(key: T): T {
  return key;
}

console.log(keyUser("name"));

