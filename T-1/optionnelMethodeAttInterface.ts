// on peut rendre un methode ou attribut d'un interface grace a ?

interface ITest{
    nom?: string; // cet attribut est optionnel
    prenom: string;

    parler?(): void; // cette methode est optionnelle
}

class TestImplement implements ITest{
    prenom: string;
}