interface Interface1 {
    methode1(): void;
}

interface Interface2 {
    methode2(): void;
}

interface Interface3 extends Interface1, Interface2{
    methode3(): void;
}