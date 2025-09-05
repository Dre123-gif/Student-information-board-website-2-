import { Auth } from "../module/auth.mjs";

export class Login {
  constructor(studentId, password) { // Only if Users expects these
    // field
    this.studentId = studentId;
    this.password = password;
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

  setStudentPassword() {
    return this.password;
  }
  verifyLogins() {
    return Auth(this.getStudentId(), this.getStudentPassword());
  }



}
