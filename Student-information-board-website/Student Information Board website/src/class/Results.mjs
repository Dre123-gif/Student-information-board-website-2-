 export class Results {
    // Static array to store all results
    static #results = [];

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

    // Getters and setters
    getCourseId() {
        return this.courseId;
    }

    setCourseId(courseId) {
        this.courseId = courseId;
    }

    getCourseName() {
        return this.courseName;
    }

    setCourseName(courseName) {
        this.courseName = courseName;
    }

    getStudentId() {
        return this.studentId;
    }

    setStudentId(studentId) {
        this.studentId = studentId;
    }

    getAcademicYear() {
        return this.academicYear;
    }

    setAcademicYear(academicYear) {
        this.academicYear = academicYear;
    }

    getUnite() {
        return this.unite;
    }

    setUnite(unite) {
        this.unite = unite;
    }

    getMarks() {
        return this.marks;
    }

    setMarks(marks) {
        this.marks = marks;
    }

    getGrade() {
        return this.#grade;
    }

    setGrade(grade) {
        this.#grade = grade;
    }

    getStatus() {
        return this.status;
    }

    setStatus(status) {
        this.status = status;
    }

    getPublishedBy() {
        return this.publishedBy;
    }

    setPublishedBy(publishedBy) {
        this.publishedBy = publishedBy;
    }

    getPublishedAt() {
        return this.publishedAt;
    }

    setPublishedAt(publishedAt) {
        this.publishedAt = publishedAt;
    }

    getCreatAt() {
        return this.creatAt;
    }

    setCreatAt(creatAt) {
        this.creatAt = creatAt;
    }

    getUpdatedAt() {
        return this.updatedAt;
    }

    setUpdatedAt(updatedAt) {
        this.updatedAt = updatedAt;
    }

    /**
     * Static methods for array operations
     */
    static getAllResults() {
        return [...Results.#results];
    }

    static getResultsByStudent(studentId) {
        return Results.#results.filter(r => r.getStudentId() === studentId);
    }

    static getResultsByCourse(courseId) {
        return Results.#results.filter(r => r.getCourseId() === courseId);
    }

    static getResultByStudentAndCourse(studentId, courseId) {
        return Results.#results.find(r => 
            r.getStudentId() === studentId && 
            r.getCourseId() === courseId
        );
    }

    static getResultsByAcademicYear(academicYear) {
        return Results.#results.filter(r => r.getAcademicYear() === academicYear);
    }

    static getPublishedResults() {
        return Results.#results.filter(r => r.getPublishedAt() !== null);
    }

    static calculateStudentGPA(studentId, academicYear) {
        const results = Results.#results.filter(r => 
            r.getStudentId() === studentId && 
            r.getAcademicYear() === academicYear
        );

        if (results.length === 0) return 0;

        let totalPoints = 0;
        let totalUnits = 0;

        results.forEach(result => {
            const unit = result.getUnite() || 1; // Default to 1 if unite is not specified
            const grade = result.getGrade();
            let points = 0;

            switch(grade) {
                case 'A': points = 5; break;
                case 'B': points = 4; break;
                case 'C': points = 3; break;
                case 'D': points = 2; break;
                case 'E': points = 1; break;
                case 'F': points = 0; break;
            }

            totalPoints += points * unit;
            totalUnits += unit;
        });

        return totalUnits === 0 ? 0 : (totalPoints / totalUnits).toFixed(2);
    }

    /**
     * Adds a new result record
     * @returns {Object} Status object indicating success/failure
     */
    addResult() {
        try {
            // Validate required fields
            if (!this.courseId || !this.studentId || this.marks === undefined) {
                throw new Error('Missing required result information');
            }

            // Validate marks range
            if (this.marks < 0 || this.marks > 100) {
                throw new Error('Marks must be between 0 and 100');
            }

            // Check if result already exists
            if (Results.getResultByStudentAndCourse(this.studentId, this.courseId)) {
                throw new Error('Result already exists for this student and course');
            }

            // Calculate grade based on marks
            this.#calculateGrade();

            // Set timestamps
            this.creatAt = new Date().toISOString();
            this.updatedAt = this.creatAt;

            // Add to static array
            Results.#results.push(this);

            return {
                success: true,
                message: 'Result added successfully',
                result: {
                    courseId: this.courseId,
                    studentId: this.studentId,
                    marks: this.marks,
                    grade: this.#grade,
                    status: this.status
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
     * Updates an existing result record
     * @returns {Object} Status object indicating success/failure
     */
    updateResult() {
        try {
            if (!this.courseId || !this.studentId) {
                throw new Error('Course ID and Student ID are required for update');
            }

            const existingResult = Results.getResultByStudentAndCourse(this.studentId, this.courseId);
            if (!existingResult) {
                throw new Error('Result not found');
            }

            if (this.marks !== undefined) {
                if (this.marks < 0 || this.marks > 100) {
                    throw new Error('Marks must be between 0 and 100');
                }
                this.#calculateGrade();

                existingResult.setMarks(this.marks);
                existingResult.setGrade(this.#grade);
            }

            if (this.courseName) existingResult.setCourseName(this.courseName);
            if (this.academicYear) existingResult.setAcademicYear(this.academicYear);
            if (this.unite) existingResult.setUnite(this.unite);
            if (this.status) existingResult.setStatus(this.status);

            existingResult.setUpdatedAt(new Date().toISOString());

            return {
                success: true,
                message: 'Result updated successfully',
                result: {
                    courseId: existingResult.getCourseId(),
                    studentId: existingResult.getStudentId(),
                    marks: existingResult.getMarks(),
                    grade: existingResult.getGrade(),
                    status: existingResult.getStatus(),
                    updatedAt: existingResult.getUpdatedAt()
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
     * Deletes a result record
     * @returns {Object} Status object indicating success/failure
     */
    deleteResult() {
        try {
            if (!this.courseId || !this.studentId) {
                throw new Error('Course ID and Student ID are required for deletion');
            }

            const index = Results.#results.findIndex(r => 
                r.getStudentId() === this.studentId && 
                r.getCourseId() === this.courseId
            );

            if (index === -1) {
                throw new Error('Result not found');
            }

            // Remove from static array
            Results.#results.splice(index, 1);

            return {
                success: true,
                message: 'Result deleted successfully',
                courseId: this.courseId,
                studentId: this.studentId
            };
        } catch (error) {
            return {
                success: false,
                message: error.message
            };
        }
    }

    /**
     * Views a result record
     * @returns {Object} The result information
     */
    viewResult() {
        try {
            if (!this.courseId || !this.studentId) {
                throw new Error('Course ID and Student ID are required to view result');
            }

            const result = Results.getResultByStudentAndCourse(this.studentId, this.courseId);
            if (!result) {
                throw new Error('Result not found');
            }

            return {
                success: true,
                result: {
                    courseId: result.getCourseId(),
                    courseName: result.getCourseName(),
                    studentId: result.getStudentId(),
                    academicYear: result.getAcademicYear(),
                    unite: result.getUnite(),
                    marks: result.getMarks(),
                    grade: result.getGrade(),
                    status: result.getStatus()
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
     * Private method to calculate grade based on marks
     * @private
     */
    #calculateGrade() {
        if (this.marks >= 70) this.#grade = 'A';
        else if (this.marks >= 60) this.#grade = 'B';
        else if (this.marks >= 50) this.#grade = 'C';
        else if (this.marks >= 45) this.#grade = 'D';
        else if (this.marks >= 40) this.#grade = 'E';
        else this.#grade = 'F';
    }
}