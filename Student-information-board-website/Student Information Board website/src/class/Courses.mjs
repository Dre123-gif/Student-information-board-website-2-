export class Courses {
    // Static array to store all courses
    static #courses = [];

    //  public field
    department = 'Software Engineering'
    
    constructor(courseId,courseCode, courseName,description, academicYear,creditUnit,semester,lecturer,createAt,updatedAt,level) {
        // field
        this.courseId = courseId;
        this.courseCode = courseCode;
        this.courseName = courseName;
        this.description = description;
        this.academicYear = academicYear;
        this.creditUnit = creditUnit;
        this.semester = semester;
        this.lecturer = lecturer;
        this.createAt = createAt;
        this.updatedAt = updatedAt
        this.level = level;
        
       
        

    }

    // setters and getters
    getCourseId() {
        return this.courseId;
     };

    setCourseId(courseId) { 
       return this.courseId = courseId   
    };

    getCourseName() { 
      return this.courseName;
    };

    setCourseName(courseName) { 
       this.courseName = courseName;
    };

    getCourseCode() { 
        return this.courseCode;
    };

    setCourseCode(courseCode) {
        this.courseCode = courseCode;
     };

     getDescription(){
        return this.description;
     }
     setDescription(description){
        this.description = description;
     }

     getAcademicYear(){
        return this.academicYear
     }

     setAcademicYear(year){
        this.academicYear = year;
     }



    getLecturer() {
        return this.lecturer;
     };
     
    setLecturer(lecturer) { 
       this.lecturer = lecturer
    };


    getSemester() { 
        return this.semester;
    };

    setSemester(semester) { 
        this.semester = semester;
    };

    getCreditUnit(){
        return this.creditUnit;
    }

    setCreditUnit(Unite){
        // check if unit is a positive number
        if(typeof Unite === 'number' && Unite > 0 && Unite <= 6){
            this.creditUnit == Unite;
        }else{
            return  'The Unite must be a positive number and be less than 6 unite'
        }
    }

    getLevel(){
        return this.level;
    }

    setLevel(courseLevel){
       if(typeof courseLevel === 'number' && courseLevel > 0 && courseLevel <= 600){
         this.level = courseLevel;
       }else{
         return 'your level must be a positive number and be less than 600 level'
       }
    }

    getCreateAt() {
        return this.createAt;
    }

    setCreateAt(createAt) {
        this.createAt = createAt;
    }

    getUpdatedAt() {
        return this.updatedAt;
    }

    setUpdatedAt(updatedAt) {
        this.updatedAt = updatedAt;
    }

    // methods
    /**
     * Adds a new course to the system
     * @returns {Object} Status object indicating success/failure
     */
    addCourse() { 
        try {
            // Validate required fields
            if (!this.courseCode || !this.courseName || !this.creditUnit || !this.semester) {
                throw new Error('Missing required course information');
            }
            
            // Set creation timestamp
            this.createAt = new Date().toISOString();
            this.updatedAt = this.createAt;
            
            // In a real application, this would interact with Database.mjs
            return {
                success: true,
                message: 'Course added successfully',
                course: {
                    courseId: this.courseId,
                    courseCode: this.courseCode,
                    courseName: this.courseName,
                    description: this.description,
                    creditUnit: this.creditUnit,
                    semester: this.semester,
                    level: this.level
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
     * Updates an existing course's information
     * @returns {Object} Status object indicating success/failure
     */
    updateCourse() {
        try {
            // Validate course exists (in real app, would check database)
            if (!this.courseId) {
                throw new Error('Course ID is required for update');
            }
            
            // Update timestamp
            this.updatedAt = new Date().toISOString();
            
            return {
                success: true,
                message: 'Course updated successfully',
                course: {
                    courseId: this.courseId,
                    courseCode: this.courseCode,
                    courseName: this.courseName,
                    description: this.description,
                    creditUnit: this.creditUnit,
                    semester: this.semester,
                    level: this.level,
                    updatedAt: this.updatedAt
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
     * Deletes a course from the system
     * @returns {Object} Status object indicating success/failure
     */
    deleteCourse() {
        try {
            if (!this.courseId) {
                throw new Error('Course ID is required for deletion');
            }
            
            // In a real application, this would interact with Database.mjs
            return {
                success: true,
                message: 'Course deleted successfully',
                courseId: this.courseId
            };
        } catch (error) {
            return {
                success: false,
                message: error.message
            };
        }
    }

    /**
     * Assigns a timetable slot to the course
     * @param {Object} slot - The timetable slot details
     * @returns {Object} Status object indicating success/failure
     */
    assignTimetableSlot(slot) {
        try {
            if (!slot || !slot.dayOftheWeek || !slot.startTime || !slot.endTime || !slot.venue) {
                throw new Error('Invalid timetable slot information');
            }
            
            // In a real application, this would create a relationship in Database.mjs
            return {
                success: true,
                message: 'Timetable slot assigned successfully',
                courseId: this.courseId,
                slot: slot
            };
        } catch (error) {
            return {
                success: false,
                message: error.message
            };
        }
    }

} 
