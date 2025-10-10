# Student Information Board - Array Implementation Guide

## Table of Contents
1. [Overview](#overview)
2. [Class Implementations](#class-implementations)
   - [Users Storage](#users-storage)
   - [Courses Storage](#courses-storage)
   - [Events Storage](#events-storage)
   - [Results Storage](#results-storage)
   - [Students Storage](#students-storage)
   - [Announcements Storage](#announcements-storage)
   - [TimetableSlots Storage](#timetableslots-storage)
3. [Data Operations](#data-operations)
4. [Best Practices](#best-practices)

## Overview

Each class in the system uses static arrays to store and manage instances, providing in-memory data persistence and efficient data operations.

### Storage Pattern
```javascript
class BaseClass {
    static #items = [];  // Private static array
    
    static add(item) { }     // Create operation
    static get(id) { }       // Read operation
    static update(id) { }    // Update operation
    static delete(id) { }    // Delete operation
    static getAll() { }      // List operation
    static filter() { }      // Search operation
}
```

## Class Implementations

### Users Storage

```javascript
class Users {
    static #users = [];

    // Add new user
    static addUser(user) {
        if (!(user instanceof Users)) {
            throw new Error('Invalid user instance');
        }
        Users.#users.push(user);
    }

    // Get user by various criteria
    static getUserById(id) {
        return Users.#users.find(user => user.id === id);
    }

    static getUserByEmail(email) {
        return Users.#users.find(user => user.email === email);
    }

    static getAllUsers() {
        return Users.#users;
    }

    // Delete user
    static deleteUser(id) {
        const index = Users.#users.findIndex(user => user.id === id);
        if (index !== -1) {
            Users.#users.splice(index, 1);
            return true;
        }
        return false;
    }
}
```

### Courses Storage

```javascript
class Courses {
    static #courses = [];

    // Query methods
    static getAllCourses() {
        return Courses.#courses;
    }

    static getCourseById(courseId) {
        return Courses.#courses.find(course => course.courseId === courseId);
    }

    // Filter methods
    static getCoursesByLevel(level) {
        return Courses.#courses.filter(course => course.level === level);
    }

    static getCoursesBySemester(semester) {
        return Courses.#courses.filter(course => course.semester === semester);
    }

    static getCoursesByDepartment(department) {
        return Courses.#courses.filter(course => course.department === department);
    }

    // Data management
    static addCourse(course) {
        if (!(course instanceof Courses)) {
            throw new Error('Invalid course instance');
        }
        Courses.#courses.push(course);
    }

    static deleteCourse(courseId) {
        const index = Courses.#courses.findIndex(course => course.courseId === courseId);
        if (index !== -1) {
            Courses.#courses.splice(index, 1);
            return true;
        }
        return false;
    }
}
```

### Events Storage

```javascript
class Events {
    static #events = [];

    // Basic CRUD operations
    static getAllEvents() {
        return Events.#events;
    }

    static getEventById(eventId) {
        return Events.#events.find(event => event.eventId === eventId);
    }

    // Time-based filtering
    static getUpcomingEvents() {
        const now = new Date();
        return Events.#events.filter(event => new Date(event.startDate) > now);
    }

    static getPastEvents() {
        const now = new Date();
        return Events.#events.filter(event => new Date(event.endDate) < now);
    }

    // Advanced filtering
    static getEventsByDateRange(startDate, endDate) {
        return Events.#events.filter(event => 
            new Date(event.startDate) >= new Date(startDate) &&
            new Date(event.endDate) <= new Date(endDate)
        );
    }

    static getEventsByVenue(venue) {
        return Events.#events.filter(event => event.venue === venue);
    }
}
```

## Data Operations

### Creating Records
```javascript
// Example: Creating a new course
const course = new Courses('CS101', 'Introduction to Programming', ...);
Courses.addCourse(course);

// Example: Creating a new event
const event = new Events('E101', 'Orientation Day', ...);
Events.addEvent(event);
```

### Querying Records
```javascript
// Get all records
const allCourses = Courses.getAllCourses();

// Get by ID
const specificCourse = Courses.getCourseById('CS101');

// Filtered query
const levelCourses = Courses.getCoursesByLevel(100);
```

### Updating Records
```javascript
// Update course example
const course = Courses.getCourseById('CS101');
course.setCourseName('Advanced Programming');
Courses.updateCourse('CS101', course);
```

### Deleting Records
```javascript
// Delete by ID
Courses.deleteCourse('CS101');
```

## Best Practices

### 1. Data Validation
```javascript
static addItem(item) {
    // Type checking
    if (!(item instanceof ThisClass)) {
        throw new Error('Invalid instance type');
    }

    // Required fields
    if (!item.id || !item.name) {
        throw new Error('Missing required fields');
    }

    // Add to storage
    this.#items.push(item);
}
```

### 2. Error Handling
```javascript
try {
    const result = ThisClass.addItem(item);
    return {
        success: true,
        data: result
    };
} catch (error) {
    return {
        success: false,
        error: error.message
    };
}
```

### 3. Data Consistency
- Always validate before adding/updating
- Maintain referential integrity
- Use appropriate data types
- Handle null/undefined values

### 4. Performance Optimization
- Use appropriate array methods
- Consider pagination for large datasets
- Implement efficient search algorithms
- Cache frequently accessed data

### 5. Security Considerations
- Validate input data
- Sanitize outputs
- Implement access control
- Handle sensitive data appropriately

## Common Patterns

### Filter Pattern
```javascript
static filterBy(criteria) {
    return this.#items.filter(item => {
        return Object.entries(criteria).every(([key, value]) => 
            item[key] === value
        );
    });
}
```

### Search Pattern
```javascript
static search(query) {
    return this.#items.filter(item => {
        return Object.values(item).some(value => 
            String(value).toLowerCase().includes(query.toLowerCase())
        );
    });
}
```

### Sort Pattern
```javascript
static sortBy(field, ascending = true) {
    return [...this.#items].sort((a, b) => {
        return ascending ? 
            a[field] > b[field] ? 1 : -1 :
            a[field] < b[field] ? 1 : -1;
    });
}
```

## Integration Example

```javascript
// Course registration example
class StudentCourseRegistration {
    static register(studentId, courseId) {
        const student = Students.getStudentById(studentId);
        const course = Courses.getCourseById(courseId);

        if (!student || !course) {
            throw new Error('Invalid student or course');
        }

        // Check prerequisites
        if (!this.checkPrerequisites(student, course)) {
            throw new Error('Prerequisites not met');
        }

        // Add to registration
        return this.addRegistration(student, course);
    }
}
```

This documentation provides a comprehensive guide to implementing and using the array-based storage system in the Student Information Board application.
