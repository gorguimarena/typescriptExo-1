//Aussi appeler reduce marche de la meme maniere que reduce

import { numbers } from "./filter";

numbers.reduceRight((a, b)=> a - b, 0);