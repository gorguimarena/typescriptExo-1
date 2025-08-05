//Keyof sert a obtenir les noms des attributs d'un objet 

import { Animal } from "./interface&&ClaseConcret";
import { User } from "./interfaceClassAbstrait";



type KeyUser = keyof User;

let login : KeyUser;

login = "login";
// loging = "nom";

//Pour les use cases 

function getPro<T, K extends keyof T>(user: T, prop: K) {
    return user[prop] ;
}

function setProp<T, K extends keyof T>(obj: T, prop: K, value: T[K]) {
  obj[prop] = value;
}

const animal = new Animal();

setProp(animal,"nom", "medor");

