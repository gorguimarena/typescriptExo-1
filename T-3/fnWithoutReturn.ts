//Une fonction return par defaut undefined si on n'a pas dans son corps un return , ou le type de retour est void 

function exemple(): void {
  return undefined; // OK, car void accepte "undefined"
}
