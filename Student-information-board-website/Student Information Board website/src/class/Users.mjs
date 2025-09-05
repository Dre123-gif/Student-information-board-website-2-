

// class for users
export class Users {
  // private
  constructor(id, fullName, email, password) {
    // field
    this.id = id;
    this.fullName = fullName;
    this.email = email;
    this.password = password;
  }

  // mothed
  getUserID() {
    return this.id.value;
  }

  setUserID(Id) {
    return this.id.value = Id;
  }

  getFullName() {
    return this.fullName.value;
  }

  setFullName(name) {
    return this.fullName.value = name;
  }

  getEmail() {
    return this.email.value;
  }

  setEmail(email) {
    return this.email = email
  }

  getPassword(){
    return this.password.value;
  }
  setPassword(password) {
    return this.password.value= password;
  }
  logout() { }
  updateProfile() { }
  
  changePassword(password) { 
     this.setPassword(password);
  }





}