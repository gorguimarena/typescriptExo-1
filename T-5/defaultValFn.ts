//Pour les fontion on peut avoir des valeur par defaut 

function saluer(name: string = "Gorgui") {
  console.log(`Bonjour ${name}`);
}


//Avec ca on peut faire appel a la fontion sans lui passer en parametre une val 
saluer();

//ou on peut faire 
saluer("Ndeye");