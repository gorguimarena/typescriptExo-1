//indique une funtion qui ne retourne jamais une valeur, ou un var qui ne prend jamais de val 

function aimer(): never {
    throw new Error("mourir !");
}

let jamais: never;
