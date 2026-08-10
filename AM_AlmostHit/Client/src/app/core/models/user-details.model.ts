import { Gender } from '../enums/gender.enum';
import { Role } from '../enums/role.enum';

export interface UserDetails {
    UserID: string;
    UserDomain: string;
    NumberID: string;
    FirstName: string;
    LastName: string;
    Department: string;
    RoleId: Role;
    Gender: Gender;
    Mobile: string;
    Email: string;
    City: string;
    State: string;
    Country: string;
    Zip: string;
    UserPic: string;
}

export class  UserDetails implements UserDetails{
    UserID: string="";
    UserDomain: string="";
    NumberID: string="";
    FirstName: string="";
    LastName: string="";
    Department: string="";
    RoleId: Role= Role.AppUser;
    Gender: Gender;
    Mobile: string="";
    Email: string="";
    City: string="";
    State: string="";
    Country: string="";
    Zip: string="";
    UserPic: string="";
}