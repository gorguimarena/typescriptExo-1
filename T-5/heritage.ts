//on parle d'heritage si un classe ou interface transmet des infos a son fils 

// Cas des interface 

interface IAnimal {
  name: string;
}

interface IDog extends IAnimal {
  breed: string;
}


// cas des classes

 export default class Animal {
  name: string;
}

class Dog extends Animal {
  breed: string;
}
