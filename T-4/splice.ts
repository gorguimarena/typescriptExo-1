//permet aussi d'ajouter ou suprimer un element dans un tableau d'un position donné 

let nums = [12, 22, 2, 23];
//On supprime 3 element a partir de l'indice 0 puis ajoute 23 et 33 partant de 0
nums.splice(0, 3, 23, 33);

//Ne supprime pas car le 0, et ajoute deux element 
nums.splice(2, 0, 23, 33);

