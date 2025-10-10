# Array-Based Storage Implementation Guide

## Overview

This document describes the array-based storage implementation for the Student Information Board system. Each class uses static arrays to maintain collections of instances, enabling efficient data management and operations.

## Implementation Details

### Base Pattern

Each class follows this basic pattern for array storage:

```javascript
class ExampleClass {
    // Private static array for storage
    static #items = [];

    // CRUD Operations
    static create(item) { }
    static read(id) { }
    static update(id, data) { }
    static delete(id) { }
    
    // Query Operations
    static getAll() { }
    static filter(criteria) { }
}
```

### Users Class Implementation

```javascript
class Users {
    static #users = [];

    // Create
    static addUser(user) {
        if (!(user instanceof Users)) {
            throw new Error('Can only add User instances');
        }
        Users.#users.push(user);
    }

    // Read
    static getAllUsers() {
        return Users.#users;
    }

    static getUserById(id) {
        return Users.#users.find(user => user.id === id);
    }

    static getUserByEmail(email) {
        return Users.#users.find(user => user.email === email);
    }

    // Delete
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

### Courses Class Implementation

```javascript
class Courses {
    static #courses = [];

    // Query Methods
    static getAllCourses() {
        return Courses.#courses;
    }

    static getCourseById(courseId) {
        return Courses.#courses.find(course => course.courseId === courseId);
    }

    static getCoursesByLevel(level) {
        return Courses.#courses.filter(course => course.level === level);
    }

    static getCoursesBySemester(semester) {
        return Courses.#courses.filter(course => course.semester === semester);
    }

    static getCoursesByDepartment(department) {
        return Courses.#courses.filter(course => course.department === department);
    }
}
```

## Usage Examples

### Working with Users

```javascript
// Creating a new user
const user = new Users('U123', 'John Doe', 'john@example.com', 'password123');
Users.addUser(user);

// Finding a user
const foundUser = Users.getUserById('U123');

// Getting all users
const allUsers = Users.getAllUsers();

// Deleting a user
Users.deleteUser('U123');
```

### Working with Courses

```javascript
// Adding a course
const course = new Courses('CS101', 'Intro to Programming', /* other params */);
Courses.addCourse(course);

// Finding courses by level
const levelCourses = Courses.getCoursesByLevel(100);

// Finding courses by semester
const semesterCourses = Courses.getCoursesBySemester('First');
```

## Best Practices

1. **Data Validation**
   - Always validate instances before adding to arrays
   - Check for duplicates where appropriate
   - Validate required fields

2. **Error Handling**
   ```javascript
   static addItem(item) {
       try {
           // Validate
           if (!item.id) throw new Error('ID required');
           
           // Check duplicates
           if (this.#items.some(i => i.id === item.id)) {
               throw new Error('Duplicate ID');
           }
           
           // Add
           this.#items.push(item);
           return true;
       } catch (error) {
           console.error(error);
           return false;
       }
   }
   ```

3. **Performance Considerations**
   - Use appropriate array methods (find vs filter)
   - Consider implementing indexing for large datasets
   - Implement pagination for large result sets

4. **Data Integrity**
   - Maintain referential integrity
   - Implement cascade deletes where appropriate
   - Keep arrays in sync

## Implementation Steps

1. Add static array to class
```javascript
static #items = [];
```

2. Implement CRUD methods
```javascript
static create() { }
static read() { }
static update() { }
static delete() { }
```

3. Add query methods
```javascript
static filter() { }
static sort() { }
static search() { }
```

4. Implement validation
```javascript
static validate() { }
```

5. Add error handling
```javascript
try {
    // operations
} catch (error) {
    // handle error
}
```

## Security Considerations

1. **Data Access**
   - Implement access control
   - Validate permissions
   - Filter sensitive data

2. **Input Validation**
   - Sanitize inputs
   - Validate data types
   - Check constraints

3. **Output Filtering**
   - Remove sensitive data
   - Format responses
   - Handle errors gracefully
