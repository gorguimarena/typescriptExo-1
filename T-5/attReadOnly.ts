// Les attribut en lecture seul

class Car {
    //  Impossible de modifier marque après affectation.
  readonly marque: string;

  constructor(marque: string) {
    this.marque = marque;
  }
}
