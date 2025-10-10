# Student Information Board - Implementation Guide

## Table of Contents
1. [Class Overview](#class-overview)
2. [Classes Implementation](#classes-implementation)
   - [Students Class](#students-class)
   - [Courses Class](#courses-class)
   - [Results Class](#results-class)
   - [Admin Class](#admin-class)
   - [Announcements Class](#announcements-class)
   - [TimetableSlots Class](#timetableslots-class)
   - [Login Class](#login-class)
3. [Error Handling](#error-handling)
4. [Best Practices](#best-practices)

## Class Overview

The system consists of several interconnected classes that manage different aspects of the student information board:

```
Students ─────► Courses ◄────── Admin
    │            │                │
    │            │                │
    ▼            ▼                ▼
Results ◄──── TimetableSlots ◄── Announcements
```

## Classes Implementation

### Users Class

#### Properties
- id: User's unique identifier
- fullName: User's full name
- email: User's email address
- password: User's password (handled securely)

#### Methods

1. **getUserID() / setUserID()**
```javascript
// Usage
const user = new Users(id, fullName, email, password);
const userId = user.getUserID();
user.setUserID('USER123');
```
- Gets/Sets user's unique identifier
- Basic getter/setter functionality

2. **getFullName() / setFullName()**
```javascript
// Usage
const fullName = user.getFullName();
user.setFullName('John Doe');
```
- Gets/Sets user's full name
- Basic getter/setter functionality

3. **getEmail() / setEmail()**
```javascript
// Usage
const email = user.getEmail();
user.setEmail('john@example.com');
```
- Gets/Sets user's email
- Basic getter/setter functionality

4. **getPassword() / setPassword()**
```javascript
// Usage
user.setPassword('StrongP@ss123');
// Returns 'strong' or 'weak' based on password strength
```
- Handles password operations
- Includes password strength validation
- Enforces security requirements:
  - Minimum 8 characters
  - Must include uppercase
  - Must include lowercase
  - Must include number
  - Must include special character

5. **logout()**
```javascript
// Usage
const logoutResult = user.logout();
```
- Handles user logout process
- Validates active session
- Returns logout status

6. **updateProfile(profileData)**
```javascript
// Usage
const updateResult = user.updateProfile({
    fullName: 'New Name',
    email: 'new@email.com'
});
```
- Updates user profile information
- Validates email format
- Validates name length
- Returns updated profile data

7. **changePassword(password)**
```javascript
// Usage
const passwordResult = user.changePassword('NewStrongP@ss123');
```
- Changes user's password
- Validates password strength
- Returns password change status and strength

#### Security Features

1. **Password Strength Validation**
```javascript
// Password must match pattern:
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
```
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character

2. **Email Validation**
```javascript
// Email must match pattern:
/^[^\s@]+@[^\s@]+\.[^\s@]+$/
```
- Validates email format
- Prevents invalid email addresses

#### Error Handling

All methods implement consistent error handling:
```javascript
try {
    // Method logic
    return {
        success: true,
        message: 'Operation successful',
        data: resultData
    };
} catch (error) {
    return {
        success: false,
        message: error.message
    };
}
```

#### Usage Example
```javascript
const user = new Users('USER123', 'John Doe', 'john@example.com', 'InitialP@ss123');

// Update profile
const profileUpdate = user.updateProfile({
    fullName: 'John Smith',
    email: 'john.smith@example.com'
});

// Change password
const passwordChange = user.changePassword('NewStrongP@ss123');

// Logout
const logout = user.logout();
```

### Students Class

#### Properties
- id: Student's unique identifier
- fullName: Student's full name
- department: Student's department
- level: Current academic level
- email: Student's email address
- year: Academic year
- enrollmentDate: Date of enrollment

#### Methods

1. **viewResults()**
```javascript
// Usage
const student = new Students(id, fullName, department, level, email, year, enrollmentDate);
const results = student.viewResults();
```
- Returns student's academic results
- Validates student ID before fetching
- Returns structured response with results array

2. **viewTimetable(timetable)**
```javascript
// Usage
const timetable = student.viewTimetable();
// Or with existing timetable data
const filteredTimetable = student.viewTimetable(existingTimetableData);
```
- Shows course schedule for the student
- Filters by level and department
- Supports both fetch and filter operations

3. **viewAnnouncements()**
```javascript
// Usage
const announcements = student.viewAnnouncements();
```
- Displays relevant announcements
- Filters by department and level
- Shows only active announcements

4. **viewEvents()**
```javascript
// Usage
const events = student.viewEvents();
```
- Shows relevant events
- Filters by department
- Focuses on upcoming events

5. **enrollCourses(courseIds)**
```javascript
// Usage
const courseIds = ['CS101', 'CS102', 'MATH101'];
const enrollment = student.enrollCourses(courseIds);
```
- Handles course registration
- Validates maximum course limit (8)
- Records enrollment timestamp

### Courses Class

#### Properties
- courseId: Unique course identifier
- courseCode: Course code
- courseName: Name of the course
- description: Course description
- academicYear: Academic year
- creditUnit: Course credit units
- semester: Course semester
- lecturer: Course lecturer
- level: Course level

#### Methods

1. **addCourse()**
```javascript
// Usage
const course = new Courses(courseId, courseCode, courseName, /* other params */);
const result = course.addCourse();
```
- Creates new course entry
- Validates required fields
- Sets creation timestamp

2. **updateCourse()**
```javascript
// Usage
course.setCourseName('New Name');
const result = course.updateCourse();
```
- Updates existing course
- Validates course existence
- Updates modification timestamp

3. **deleteCourse()**
```javascript
// Usage
const result = course.deleteCourse();
```
- Removes course from system
- Validates course ID
- Checks for dependencies

4. **assignTimetableSlot(slot)**
```javascript
// Usage
const slot = {
    dayOftheWeek: 'Monday',
    startTime: '09:00',
    endTime: '11:00',
    venue: 'Room 101'
};
const result = course.assignTimetableSlot(slot);
```
- Links course to timetable
- Validates time slots
- Checks for conflicts

### Results Class

#### Properties
- courseId: Course identifier
- courseName: Course name
- studentId: Student identifier
- academicYear: Academic year
- unite: Course unit
- marks: Student's marks
- grade: Calculated grade (private)
- status: Result status

#### Methods

1. **addResult()**
```javascript
// Usage
const result = new Results(courseId, courseName, studentId, /* other params */);
const status = result.addResult();
```
- Creates new result record
- Calculates grade automatically
- Validates mark range (0-100)

2. **updateResult()**
```javascript
// Usage
result.setMarks(85);
const status = result.updateResult();
```
- Updates existing result
- Recalculates grade if marks change
- Updates timestamp

3. **deleteResult()**
```javascript
// Usage
const status = result.deleteResult();
```
- Removes result record
- Validates permissions
- Checks dependencies

4. **viewResult()**
```javascript
// Usage
const resultData = result.viewResult();
```
- Retrieves result details
- Includes course and student info
- Shows grade and status

### Admin Class

#### Methods

1. **manageCourses(action, courseData)**
```javascript
// Usage
const admin = new Admin(id, username, email, password);
const result = admin.manageCourses('add', {
    courseCode: 'CS101',
    courseName: 'Introduction to Programming'
});
```
- Handles course operations
- Supports add/update/delete/view
- Validates permissions

2. **manageResults(action, resultData)**
```javascript
// Usage
const result = admin.manageResults('update', {
    studentId: 'ST101',
    courseId: 'CS101',
    marks: 85
});
```
- Manages result records
- Validates data integrity
- Updates related records

### Announcements Class

#### Properties
- title: Announcement title
- content: Announcement content
- authorId: Author identifier
- publishDate: Publication date
- expiryDate: Expiry date
- priority: Announcement priority

#### Methods

1. **addAnnouncement()**
```javascript
// Usage
const announcement = new Announcements(title, content, authorId, /* other params */);
const result = announcement.addAnnouncement();
```
- Creates new announcement
- Sets default priority if none
- Validates required fields

2. **publishAnnouncement()**
```javascript
// Usage
const result = announcement.publishAnnouncement();
```
- Makes announcement visible
- Sets publish timestamp
- Validates content

### Events Class

#### Properties
- eventId: Unique event identifier
- title: Event title
- description: Event description
- eventPicture: URL or path to event image
- startDate: Event start date
- endDate: Event end date
- venue: Event location
- organizer: Event organizer
- time: Event time

#### Methods

1. **addEvent()**
```javascript
// Usage
const event = new Events(eventId, title, description, /* other params */);
const result = event.addEvent();
```
- Creates new event entry
- Validates required fields (title, start date, venue)
- Performs date validation
- Prevents creating past events

2. **updateEvent()**
```javascript
// Usage
event.setTitle('New Title');
event.setVenue('New Venue');
const result = event.updateEvent();
```
- Updates existing event details
- Validates event existence
- Ensures date logic (end after start)
- Returns updated event information

3. **deleteEvent()**
```javascript
// Usage
const result = event.deleteEvent();
```
- Removes event from system
- Prevents deleting started events
- Validates event ID
- Returns deletion status

4. **viewEvent()**
```javascript
// Usage
const eventDetails = event.viewEvent();
```
- Retrieves complete event details
- Calculates event status (upcoming/ongoing/completed)
- Includes all event information
- Returns formatted event data

### TimetableSlots Class

#### Properties
- slotId: Unique slot identifier
- courseId: Course identifier
- dayOftheWeek: Day of the week
- startTime: Start time
- endTime: End time
- venue: Class venue

#### Methods

1. **scheduleClass()**
```javascript
// Usage
const slot = new TimetableSlots(slotId, courseId, /* other params */);
const result = slot.scheduleClass();
```
- Creates new time slot
- Validates time logic
- Checks conflicts

2. **updateSlot()**
```javascript
// Usage
slot.setVenue('New Room 102');
const result = slot.updateSlot();
```
- Updates slot details
- Validates changes
- Updates timestamp

## Error Handling

All methods implement consistent error handling:

```javascript
try {
    // Method logic
    return {
        success: true,
        message: 'Operation successful',
        data: resultData
    };
} catch (error) {
    return {
        success: false,
        message: error.message
    };
}
```

## Best Practices

1. **Input Validation**
   - Always validate required fields
   - Check data types and ranges
   - Validate business rules

2. **Response Format**
   - Use consistent success/error format
   - Include meaningful messages
   - Return relevant data

3. **Security**
   - Validate permissions
   - Sanitize inputs
   - Handle sensitive data carefully

4. **Performance**
   - Optimize database queries
   - Consider caching
   - Handle large datasets efficiently

5. **Maintenance**
   - Document code changes
   - Follow naming conventions
   - Keep methods focused and single-purpose

## Integration Guidelines

1. **Database Integration**
```javascript
// Example using Database class
import { Database } from './Database.mjs';

class YourClass {
    async saveData() {
        const db = new Database();
        await db.connect();
        // Perform operations
        await db.disconnect();
    }
}
```

2. **Authentication**
```javascript
// Example using Auth module
import { Auth } from '../module/auth.mjs';

class YourClass {
    verifyAccess() {
        return Auth(this.getId(), this.getPassword());
    }
}
```

This documentation provides a foundation for implementing and maintaining the Student Information Board system. Each class and method is designed to be modular, maintainable, and secure.
