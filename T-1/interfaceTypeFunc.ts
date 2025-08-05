interface SumSommeNumber{
    (a: number, b: number): number;
    (a: number, b: number, c: number): number;
}

const sum: SumSommeNumber = (a: number, b: number, c?: number): number => {
  return c !== undefined ? a + b + c : a + b;
};

console.log(sum(2,3));
