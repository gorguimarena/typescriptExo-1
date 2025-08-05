// La surcharge: C’est le fait de déclarer plusieurs signatures différentes pour une même fonction
// Obligatoire d'avoir une implémentation unique compatible avec toutes les signatures.

function saluer(nom: string, prenom?: string): void;
function saluer(nom: string, age?:number ): boolean;

function saluer(nom: any, info: any): any {

    // implemenation compatible avec les deux methode ;
}
