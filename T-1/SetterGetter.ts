class Utilisateur{

    constructor(private _name: string, private login: string){}

    get name(): string {
        return this._name;
    }

    set name(new_name: string ){
        this._name = new_name;
    }
}