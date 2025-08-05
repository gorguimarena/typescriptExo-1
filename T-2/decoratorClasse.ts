// Un decorator de classe est une fonction qui prend en parametre le constructeur de la classe 

function Logger(constructor: Function) {
  console.log("Classe créée :", constructor.name);
}

@Logger
class Class {}
