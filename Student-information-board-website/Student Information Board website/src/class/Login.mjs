import { Auth } from "../module/auth.mjs";

export class Login {
  // Static array to store active login sessions
  static #activeSessions = [];

  constructor(studentId, password) { // Only if Users expects these
    // field
    this.studentId = studentId;
    this.password = password;
  }

  // Static methods for session management
  static addSession(session) {
    Login.#activeSessions.push(session);
  }

  static removeSession(studentId) {
    const index = Login.#activeSessions.findIndex(session => session.studentId === studentId);
    if (index !== -1) {
      Login.#activeSessions.splice(index, 1);
      return true;
    }
    return false;
  }

  static getActiveSession(studentId) {
    return Login.#activeSessions.find(session => session.studentId === studentId);
  }

  static getAllActiveSessions() {
    return Login.#activeSessions;
  }

  static clearExpiredSessions() {
    const now = new Date();
    Login.#activeSessions = Login.#activeSessions.filter(session => 
      new Date(session.expiryTime) > now
    );
  }
  // mothed
  getStudentId() {
    return this.studentId;
  }

  setStudentId(studentId) {
    return this.studentId = studentId;
  }

  getStudentPassword() {
    return this.password;
  }

  setStudentPassword(password) {
    return this.password = password;
  }
  verifyLogins() {
    try {
      const isAuthenticated = Auth(this.getStudentId(), this.getStudentPassword());
      
      if (isAuthenticated) {
        // Create new session
        const session = {
          studentId: this.studentId,
          loginTime: new Date().toISOString(),
          expiryTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24 hours from now
          isActive: true
        };

        // Remove any existing session for this student
        Login.removeSession(this.studentId);
        
        // Add new session
        Login.addSession(session);

        return {
          success: true,
          message: 'Login successful',
          session: session
        };
      }

      return {
        success: false,
        message: 'Invalid credentials'
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }

  logout() {
    try {
      const success = Login.removeSession(this.studentId);
      return {
        success,
        message: success ? 'Logout successful' : 'No active session found'
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }

  isSessionActive() {
    const session = Login.getActiveSession(this.studentId);
    if (!session) return false;

    const now = new Date();
    const expiryTime = new Date(session.expiryTime);
    
    return session.isActive && expiryTime > now;
  }
}
