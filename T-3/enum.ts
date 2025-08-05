// les enums nous permet d'avoir une liste de valeurs constantes nommées.

enum Direction {
    Nord,
    Ouest,
    Sud,
    Est
}

console.log(Direction.Est); // affiche 3 car affiche l'indice de la valeur 

//Pour avoir Est comme valeur if faut avoir un enum de string 

enum Couleur {
    Rouge = "Rouge",
    Bleu = "Bleu"
}

console.log(Couleur.Bleu); // Pour avoir bleu comme valeur 

