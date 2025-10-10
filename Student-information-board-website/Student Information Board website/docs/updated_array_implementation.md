# Array-Based Storage Implementation - Updated Guide

## Overview

This document provides the complete implementation details for array-based storage across all classes in the Student Information Board system.

## Class Storage Implementations

### 1. Users Storage
```javascript
class Users {
    static #users = [];
    
    // CRUD Operations
    static addUser(user) { }
    static getUserById(id) { }
    static updateUser(id, data) { }
    static deleteUser(id) { }
    
    // Query Operations
    static getAllUsers() { }
    static getUserByEmail(email) { }
}
```

### 2. Courses Storage
```javascript
class Courses {
    static #courses = [];
    
    // Query Methods
    static getAllCourses() { }
    static getCourseById(id) { }
    static getCoursesByLevel(level) { }
    static getCoursesBySemester(semester) { }
    static getCoursesByDepartment(department) { }
}
```

### 3. TimetableSlots Storage
```javascript
class TimetableSlots {
    static #slots = [];
    
    // Query Methods
    static getAllSlots() { }
    static getSlotById(id) { }
    static getSlotsByDay(day) { }
    static getSlotsByCourse(courseId) { }
    static getSlotsByVenue(venue) { }
    
    // Validation Methods
    static checkTimeConflicts(newSlot) { }
}
```

### 4. Announcements Storage
```javascript
class Announcements {
    static #announcements = [];
    
    // Query Methods
    static getAllAnnouncements() { }
    static getAnnouncementByTitle(title) { }
    static getAnnouncementsByAuthor(authorId) { }
    static getActiveAnnouncements() { }
    static getAnnouncementsByPriority(priority) { }
}
```

### 5. Events Storage
```javascript
class Events {
    static #events = [];
    
    // Query Methods
    static getAllEvents() { }
    static getEventById(id) { }
    static getUpcomingEvents() { }
    static getPastEvents() { }
    static getEventsByDateRange(start, end) { }
}
```

## Implementation Examples

### 1. Adding Records
```javascript
// Adding a new course
const course = new Courses('CS101', 'Programming', ...);
Courses.#courses.push(course);

// Adding a new event
const event = new Events('E1', 'Orientation', ...);
Events.#events.push(event);
```

### 2. Querying Records
```javascript
// Get all records
const allCourses = Courses.getAllCourses();

// Get by ID
const course = Courses.getCourseById('CS101');

// Filter records
const levelCourses = Courses.getCoursesByLevel(100);
```

### 3. Updating Records
```javascript
// Update a course
const courseIndex = Courses.#courses.findIndex(c => c.id === 'CS101');
if (courseIndex !== -1) {
    Courses.#courses[courseIndex] = updatedCourse;
}
```

### 4. Deleting Records
```javascript
// Delete by ID
const index = Courses.#courses.findIndex(c => c.id === courseId);
if (index !== -1) {
    Courses.#courses.splice(index, 1);
}
```

## Common Functionality Patterns

### 1. Search Pattern
```javascript
static searchBy(field, value) {
    return this.#items.filter(item => item[field] === value);
}
```

### 2. Date Range Filter
```javascript
static getByDateRange(startDate, endDate) {
    return this.#items.filter(item => 
        new Date(item.date) >= new Date(startDate) &&
        new Date(item.date) <= new Date(endDate)
    );
}
```

### 3. Status Check
```javascript
static getActive() {
    const now = new Date();
    return this.#items.filter(item => 
        new Date(item.startDate) <= now &&
        new Date(item.endDate) >= now
    );
}
```

## Error Handling

### 1. Validation Checks
```javascript
static validate(item) {
    if (!item.id) throw new Error('ID is required');
    if (!item.name) throw new Error('Name is required');
    // Additional validation...
}
```

### 2. Duplicate Checks
```javascript
static checkDuplicate(id) {
    return this.#items.some(item => item.id === id);
}
```

## Best Practices

1. **Data Integrity**
   - Always validate before adding/updating
   - Check for duplicates
   - Maintain referential integrity
   - Use appropriate data types

2. **Performance**
   - Use appropriate array methods
   - Implement efficient search
   - Consider pagination
   - Cache frequent queries

3. **Security**
   - Validate inputs
   - Sanitize data
   - Handle sensitive information
   - Implement access control

4. **Code Organization**
   - Group related methods
   - Use consistent naming
   - Document complex logic
   - Follow SOLID principles

## Usage Examples

### Course Registration System
```javascript
class CourseRegistration {
    static #registrations = [];

    static register(studentId, courseId) {
        // Validate student
        const student = Students.getStudentById(studentId);
        if (!student) throw new Error('Student not found');

        // Validate course
        const course = Courses.getCourseById(courseId);
        if (!course) throw new Error('Course not found');

        // Check prerequisites
        if (!this.checkPrerequisites(student, course)) {
            throw new Error('Prerequisites not met');
        }

        // Add registration
        const registration = {
            studentId,
            courseId,
            date: new Date().toISOString()
        };
        
        this.#registrations.push(registration);
        return registration;
    }
}
```

## Testing and Debugging

```javascript
// Example test case
function testCourseOperations() {
    // Add course
    const course = new Course('CS101', 'Programming');
    Courses.addCourse(course);
    
    // Verify addition
    const found = Courses.getCourseById('CS101');
    assert(found !== undefined);
    
    // Update course
    course.setName('Advanced Programming');
    Courses.updateCourse(course);
    
    // Verify update
    const updated = Courses.getCourseById('CS101');
    assert(updated.name === 'Advanced Programming');
    
    // Delete course
    Courses.deleteCourse('CS101');
    
    // Verify deletion
    const deleted = Courses.getCourseById('CS101');
    assert(deleted === undefined);
}
```
