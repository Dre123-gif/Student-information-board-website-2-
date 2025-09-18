

// class for users
export class Users {
  // Static array to store all users
  static #users = [];

  // private
  constructor(id, fullName, email, password) {
    // field
    this.id = id;
    this.fullName = fullName;
    this.email = email;
    this.password = password;
  }

  // Static methods for array operations
  static addUser(user) {
    if (!(user instanceof Users)) {
      throw new Error('Can only add User instances');
    }
    Users.#users.push(user);
    return true;
  }

  static getAllUsers() {
    return Users.#users;
  }

  static getUserById(id) {
    return Users.#users.find(user => user.id === id);
  }

  static getUserByEmail(email) {
    return Users.#users.find(user => user.email === email);
  }

  static deleteUser(id) {
    const index = Users.#users.findIndex(user => user.id === id);
    if (index !== -1) {
      Users.#users.splice(index, 1);
      return true;
    }
    return false;
  }

  // mothed
  getUserID() {
    return this.id;
  }

  setUserID(Id) {
    return this.id = Id;
  }

  getFullName() {
    return this.fullName;
  }

  setFullName(name) {
    return this.fullName = name;
  }

  getEmail() {
    return this.email;
  }

  setEmail(email) {
    return this.email = email
  }

  getPassword(){
    return this.password.value;
  }
  setPassword(password) {
       const strength = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

       if (strength.test(password)) {
           this.password = password;
           return 'strong';
       }else{
         return 'weak';
       }
        
    }
      
  /**
   * Logs out the current user
   * @returns {Object} Status object indicating success/failure
   */
  logout() {
    try {
      if (!this.id) {
        throw new Error('No user is currently logged in');
      }

      // In a real application, this would clear session/tokens
      return {
        success: true,
        message: 'User logged out successfully',
        userId: this.id
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }

  /**
   * Updates user profile information
   * @param {Object} profileData - New profile data to update
   * @returns {Object} Status object indicating success/failure
   */
  updateProfile(profileData = {}) {
    try {
      if (!this.id) {
        throw new Error('User ID is required for profile update');
      }

      // Validate email format if provided
      if (profileData.email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(profileData.email)) {
          throw new Error('Invalid email format');
        }
        this.email = profileData.email;
      }

      // Update fullName if provided
      if (profileData.fullName) {
        if (profileData.fullName.length < 2) {
          throw new Error('Full name must be at least 2 characters long');
        }
        this.fullName = profileData.fullName;
      }

      return {
        success: true,
        message: 'Profile updated successfully',
        user: {
          id: this.id,
          fullName: this.fullName,
          email: this.email
        }
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }
  
  /**
   * Changes user's password
   * @param {string} password - New password
   * @returns {Object} Status object indicating success/failure and password strength
   */
  changePassword(password) {
    try {
      if (!this.id) {
        throw new Error('User ID is required to change password');
      }

      const strength = this.setPassword(password);
      
      if (strength === 'weak') {
        throw new Error('Password must contain at least 8 characters, including uppercase, lowercase, number, and special character');
      }

      return {
        success: true,
        message: 'Password changed successfully',
        passwordStrength: strength
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
        passwordStrength: 'weak'
      };
    }
  }
}