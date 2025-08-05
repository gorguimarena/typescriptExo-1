//permet de faire un filtre d'un tableau en retournant un nouveau tableau contenant les element qui on passer le test 

let numbers = [23, 2, 1 , 292, 22, 8];

let new_nummbers = numbers.filter((num) => num % 2 == 0);


export {numbers};