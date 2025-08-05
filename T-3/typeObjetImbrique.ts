//Permet d'avoir un  alias de maniere imbriqué


type adresse = {
    rue: string;
    ville: string;
}

type Profil = {
  nom: string;
  adresse: adresse
};

//ou


// type Profil = {
//   nom: string;
//   adresse: {
//     rue: string;
//     ville: string;
//   };
// };


