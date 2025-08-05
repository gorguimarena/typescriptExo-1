// avec rest parameters on peut avoir un tableau qui regroupe tous nos parametres

function somme(...nombres: number[]): number {
  return nombres.reduce((acc, val) => acc + val, 0);
}

somme(1, 2, 3, 4); 
