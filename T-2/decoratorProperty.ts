// Ajout de décorateurs de propriété

function logProperty(target: any, key: string) {
  console.log(`Propriété décorée: ${key}`);
}

class Car {
  @logProperty
  brand: string = "Toyota";
}
