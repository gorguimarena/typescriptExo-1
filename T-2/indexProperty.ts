//index property permet d'avoir un type avec un cle dynamiqe 

interface Dictionnaire {
  [key: string]: string;
}

const dico: Dictionnaire = {
  bonjour: "hello",
  auRevoir: "goodbye"
};
