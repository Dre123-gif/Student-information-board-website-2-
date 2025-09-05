import { Users } from "./Users.mjs";

export class Students extends Users {
  constructor(id, fullName, department, level, email, year,enrollmentDate) {
    super(id, fullName, email); // Pass correct params to Users
    this.department = department;
    this.level = level;
    this.year = year;
    this.enrollmentDate = enrollmentDate;
  }

  // Getter and setter for department
  getDepartment() {
    return this.department;
  }
  setDepartment(department) {
    this.department = department;
  }

  // Getter and setter for level
  getLevel() {
    return this.level;
  }
  setLevel(level) {
    this.level = level;
  }

  // Methods to be implemented
  viewResults() {
    // Implement logic to view results
  }
  viewTimetable(timetable) {
    // Implement logic to view timetable
    return timetable;

  }
  viewAnnouncements() {
    // Implement logic to view announcements
  }
  viewEvents() {
    // Implement logic to view events
  }
  enrollCourses() {
    // Implement logic to register courses
  }
}

