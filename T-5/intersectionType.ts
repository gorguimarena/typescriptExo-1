//par exemple si on a des type A et B 
type A = { a: number };
type B = { b: string };

//intersection de A et B
type C = A & B;

const obj: C = { a: 1, b: " " };

//Avec les type on peut combine plusieurs types en un seul