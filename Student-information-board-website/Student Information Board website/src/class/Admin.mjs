import { User } from "./Users.mjs";
export class Admin extends User{
    constructor(id,username,email,password){
    //    inherating proparties from the parent class User
    super(id, username,email,password);
    }

    // method 
    manageCourses(){}

    manageResults(){}

    manageTimetableSlots(){}

    manageAnnouncements(){}

    manageEvents(){}

    manageUsers(){}

    
}