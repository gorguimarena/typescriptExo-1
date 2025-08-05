// Crée une chaîne de caractères en joignant tous les éléments du tableau, séparés par ce que tu veux. 

import { numbers } from "./filter";

numbers.sort((a, b)=> a - b).join(" - ");