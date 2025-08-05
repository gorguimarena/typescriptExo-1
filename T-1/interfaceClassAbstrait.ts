interface IUser {
  login(): boolean;
}

abstract class User implements IUser {
    abstract login(): boolean;
}


export {User};