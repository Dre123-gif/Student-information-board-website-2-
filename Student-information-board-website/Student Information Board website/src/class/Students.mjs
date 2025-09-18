import { Users } from "./Users.mjs";

export class Students extends Users {
  // Static array to store all students
  static #students = [];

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

  /**
   * Views academic results for the student
   * @returns {Object} Student's results or error message
   */
  viewResults() {
    try {
      if (!this.id) {
        throw new Error('Student ID is required to view results');
      }

      // In a real application, this would fetch from Results class/database
      return {
        success: true,
        message: 'Results retrieved successfully',
        data: {
          studentId: this.id,
          studentName: this.fullName,
          department: this.department,
          level: this.level,
          results: [] // Would be populated from Results class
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
   * Views timetable for student's registered courses
   * @param {Object} timetable - Optional timetable data
   * @returns {Object} Student's timetable or error message
   */
  viewTimetable(timetable) {
    try {
      if (!this.level || !this.department) {
        throw new Error('Student level and department are required to view timetable');
      }

      // If timetable is provided, filter it for student's level and department
      if (timetable) {
        return {
          success: true,
          message: 'Timetable retrieved successfully',
          data: {
            studentId: this.id,
            level: this.level,
            department: this.department,
            semester: 'current', // Would be determined by system date
            timetable: timetable
          }
        };
      }

      // If no timetable provided, return structure for fetching
      return {
        success: true,
        message: 'Ready to fetch timetable',
        filters: {
          level: this.level,
          department: this.department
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
   * Views announcements relevant to the student
   * @returns {Object} Relevant announcements or error message
   */
  viewAnnouncements() {
    try {
      if (!this.department || !this.level) {
        throw new Error('Student department and level are required to view announcements');
      }

      // In a real application, this would fetch from Announcements class/database
      return {
        success: true,
        message: 'Announcements retrieved successfully',
        data: {
          filters: {
            department: this.department,
            level: this.level,
            isActive: true
          },
          announcements: [] // Would be populated from Announcements class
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
   * Views events relevant to the student
   * @returns {Object} Relevant events or error message
   */
  viewEvents() {
    try {
      if (!this.department) {
        throw new Error('Student department is required to view events');
      }

      // In a real application, this would fetch from Events class/database
      return {
        success: true,
        message: 'Events retrieved successfully',
        data: {
          filters: {
            department: this.department,
            level: this.level,
            isUpcoming: true
          },
          events: [] // Would be populated from Events class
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
   * Enrolls student in courses for the current semester
   * @param {Array} courseIds - Array of course IDs to enroll in
   * @returns {Object} Enrollment status or error message
   */
  enrollCourses(courseIds) {
    try {
      if (!this.id || !this.level) {
        throw new Error('Student ID and level are required for course enrollment');
      }

      if (!Array.isArray(courseIds) || courseIds.length === 0) {
        throw new Error('Please provide valid course IDs for enrollment');
      }

      // Validate maximum number of courses (example: max 8 courses per semester)
      if (courseIds.length > 8) {
        throw new Error('Maximum number of courses exceeded. You can enroll in up to 8 courses per semester.');
      }

      // In a real application, this would:
      // 1. Validate course prerequisites
      // 2. Check for schedule conflicts
      // 3. Verify course availability
      // 4. Update database

      return {
        success: true,
        message: 'Course enrollment successful',
        data: {
          studentId: this.id,
          studentName: this.fullName,
          department: this.department,
          level: this.level,
          enrolledCourses: courseIds,
          enrollmentDate: new Date().toISOString(),
          semester: 'current' // Would be determined by system date
        }
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }
}

