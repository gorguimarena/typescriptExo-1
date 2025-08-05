interface IInterface{
    readonly nom : string; // si readonly on ne peut que lire sa valeur mais pas de le modifier 
}

class Person implements IInterface{
    nom: string;

    constructor(nom: string){
        this.nom = nom; // on peut le faire seulement dans le constructeur 
    }

    presenter(): void {
        // this.nom = "Marena";
        console.log(this.nom);
    }
}