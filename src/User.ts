
interface IUnknown {
    __id: string;
    obj_id(): string;
    parent(): string;
}


abstract class Unknown implements IUnknown {
    __id: string;
    constructor() {        
        this.__id = crypto.randomUUID();
    }

    obj_id(): string {
        return this.__id;
    }

    parent(): string {
        return "IUnknown";
    }
};  


interface IUser extends IUnknown {
    creation_date: string;

    metadata: IUserMetadata;
    obj_id(): string;
}

interface IUserMetadata {
    age: number;
    race: string;
    sex: string;
    gender:string;
    name: string
    preferred_name: string;
    pronouns: Array<string>;
    last_login: string;
    logged_in: string;
    location: string;
}


class UserMetadata implements IUserMetadata {
    age = 0;
    race = "";
    sex = "";
    gender = "";
    name = "";
    preferred_name = "";
    pronouns = [];
    last_login = "";
    logged_in = "";
    location = "";

}


const user: IUser = new IUser();
const uk: Unknown = new Unknown();

console.log(user, uk);
