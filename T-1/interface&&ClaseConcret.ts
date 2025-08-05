interface IAnimal {
  manger(): void;
  boire(): void;
  nom: string;
}

class Animal implements IAnimal {
  nom: string;

  manger(): void {}

  boire(): void {}
}


export {Animal};