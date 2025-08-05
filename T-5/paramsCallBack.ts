//Un fonction peut prendre en params une fonction 

//Ici la fontion dosomething prend en param une fn qui ne prend rien en param et return void 
function doSomething(callback: () => void) {
  callback();
}

// appel de la fonction
doSomething(() => console.log("Je marche !"));
