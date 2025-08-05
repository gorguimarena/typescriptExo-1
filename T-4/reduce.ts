//permet de reduire un tableau en un seul valeur 

import { numbers } from "./filter";

let result =  numbers.reduce((valprevious, valcurrent)=> valcurrent + valprevious, 0);