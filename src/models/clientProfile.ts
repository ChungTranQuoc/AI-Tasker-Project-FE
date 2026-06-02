import type { User } from "./user";


export interface clientProfile {

    clientProfileId : number,
    user : User,
    companyName : string,
    contactName : string,
    description : string,
    businessField : string,
    address : string,
    createAt : string,
    updateAt : string
}