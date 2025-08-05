

class ClassGenerique<T extends Personne, U extends Animal> {
        private containerT: T[] = [];
        private containerU: U[] = [];

    constructor(public objectT: T, public objectU: U){
        this.containerT.push(objectT);
        this.containerU.push(objectU);
    }

    getAll () : T[] | null{
        return null;
    }
}

const classGenerique = new ClassGenerique<Personne, Animal>(new Personne('Nom', "Prenom"), new Animal());
const classGenerique1 = new ClassGenerique(new Personne('Nom', "Prenom"), new Animal());