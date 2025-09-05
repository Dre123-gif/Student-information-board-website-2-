 export class Results {
    // private
    #grade;
    constructor(courseId,courseName,studentId, academicYear, unite, marks, grade, status,publishedBy,publishedAt,creatAt, updatedAt) {
        this.courseId = courseId;
        this.courseName = courseName;
        this.studentId = studentId;
        this.academicYear = academicYear;
        this.unite = unite;
        this.marks = marks;
        this.#grade = grade;
        this.status =status;
        this.publishedBy = publishedBy;
        this.publishedAt = publishedAt;
        this.creatAt = creatAt;
        this.updatedAt = updatedAt;

    }
     

     
     
    // methods
    
    addResult(){};
    updateResult(){};
    deleteResult(){};
    viewResult(){};
}