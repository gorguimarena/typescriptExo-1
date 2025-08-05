class Personne {
  constructor(private nom: string, private prenom: string) {}

  public manger(): void {
    console.log("Je mange");
  }

  public parler(): void {
    console.log("Je me nomme "+this.nom);
  }
}


const p1 = new Personne("Gorgui", "Marena");

p1.manger();

let parler = p1.parler;

parler();

parler.call(p1);

export {Personne};