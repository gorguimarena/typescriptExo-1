//Le type function represente tout fonction

let fn: Function = (el1: number, el2: number)=> el2 + el1; // fn est un var de type Function 

console.log(fn(23, 3)); // appel de la function fn 

// Le probleme est que le type Fucntion est trop generique 
// De ce fait si on declare un function il peut prendre n'importe quel parametre a l'appel 
// Il serait mieux d'utiliser les interface comme type de fonction 
