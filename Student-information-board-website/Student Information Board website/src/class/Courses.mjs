export class Courses {
    //  public field
     department = 'Software Engineering'
    constructor(courseId, courseName, courseCode, creditUnit, lecturer, semester,level,academicYear,department) {
        // field
        this.courseId = courseId;
        this.courseName = courseName;
        this.courseCode = courseCode;
        this.lecturer = lecturer;
        this.semester = semester;
        this.creditUnit = creditUnit;
        this.level = level;
        this.academicYear = academicYear;
        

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

    setCourseName(CourseName) { 
       this.courseName = courseName;
    };

    getCourseCode() { 
        return this.courseCode;
    };

    setCourseCode(CourseCode) {
        this.courseCode = this.courseCode;
     };

    getLecturer() {
        return this.lecturer;
     };
     
    setLecturer(lecturer) { 
       this.lecturer = lecturer
    };


    getSemester() { 
        return this.semester;
    };

    setsemester(semester) { 
        this.semester = semester
    };

    getCreditUnit(){
        return this.creditUnit;
    }

    setCreditUnit(Unit){
       this.creditUnit = Unit;
    }

    getLevel(){
        return this.level;
    }

    setLevel(courseLevel){
        this.level = courseLevel;
    }

    getAcademicYear(){
        return this.academicYear
    }

    setAcademicYear( academicYear){
        this.academicYear = academicYear;
    }


    // methods
    addCourse() { 
        
    }

    updateCourse() { 

    }

    deleteCourse() { 

    }

    assignTimetableSlot() { 

    }

} 
