// le mot extends dans le contexte fn generique permet de definir le type generique comme un sous type d'un autre
class User {
  constructor(private _id: number) {}

  get id(): number {
    return this._id;
  }
}

function getId<T extends User>(user: T) {
    return user.id;
}

