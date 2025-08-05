class Person {

    // nom est un attribut de classe 
  public static nom: string;

  constructor(nom: string) {
    Person.nom = nom;
  }

   static Saluer(): void {
    console.log(`Salut !`);
  }
}

Person.Saluer();


