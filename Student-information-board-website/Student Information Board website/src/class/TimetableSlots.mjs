export class TimetableSlots {
    // Static array to store all timetable slots
    static #slots = [];

    constructor(slotId, courseId, dayOftheWeek, startTme, endTime, venue, validFrom, validTo,updatedAt) {
       this.slotID = slotId;
       this.courseId = courseId;
       this.dayOftheWeek = dayOftheWeek;
       this.startTme = startTme;
       this.endTime = endTime;
       this.time = time;
       this.venue = venue;
       this.validFrom = validFrom;
       this.validTo = validTo;
       this.updatedAt = updatedAt

    }

    // getter and setter
    getSlotId() {
        return this.slotID;
    }

    setSlotId(slotId) {
        this.slotID = slotId;
    }

    getCourseId() {
        return this.courseId;
    }

    setCourseId(courseId) {
        this.courseId = courseId;
    }

    getDayOftheWeek() {
        return this.dayOftheWeek;
    }

    setDayOftheWeek(dayOftheWeek) {
        this.dayOftheWeek = dayOftheWeek;
    }

    getStartTime() {
        return this.startTme;
    }

    setStartTime(startTime) {
        this.startTme = startTime;
    }

    getEndTime() {
        return this.endTime;
    }

    setEndTime(endTime) {
        this.endTime = endTime;
    }

    getVenue() {
        return this.venue;
    }

    setVenue(venue) {
        this.venue = venue;
    }

    getValidFrom() {
        return this.validFrom;
    }

    setValidFrom(validFrom) {
        this.validFrom = validFrom;
    }

    getValidTo() {
        return this.validTo;
    }

    setValidTo(validTo) {
        this.validTo = validTo;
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
    static getAllSlots() {
        return [...TimetableSlots.#slots];
    }

    static getSlotById(slotId) {
        return TimetableSlots.#slots.find(s => s.getSlotId() === slotId);
    }

    static getSlotsByCourse(courseId) {
        return TimetableSlots.#slots.filter(s => s.getCourseId() === courseId);
    }

    static getSlotsByDay(dayOfTheWeek) {
        return TimetableSlots.#slots.filter(s => s.getDayOftheWeek() === dayOfTheWeek);
    }

    static getActiveSlots() {
        const now = new Date();
        return TimetableSlots.#slots.filter(s => {
            const validFrom = s.getValidFrom() ? new Date(s.getValidFrom()) : new Date(0);
            const validTo = s.getValidTo() ? new Date(s.getValidTo()) : new Date(8640000000000000); // Max date
            return validFrom <= now && now <= validTo;
        });
    }

    static checkSlotConflict(newSlot) {
        return TimetableSlots.#slots.some(slot => {
            if (slot.getDayOftheWeek() !== newSlot.getDayOftheWeek()) return false;
            
            const existingStart = new Date(`1970-01-01T${slot.getStartTime()}`);
            const existingEnd = new Date(`1970-01-01T${slot.getEndTime()}`);
            const newStart = new Date(`1970-01-01T${newSlot.getStartTime()}`);
            const newEnd = new Date(`1970-01-01T${newSlot.getEndTime()}`);

            return (newStart < existingEnd && newEnd > existingStart);
        });
    }

    /**
     * Schedules a new class in the timetable
     * @returns {Object} Status object indicating success/failure
     */
    scheduleClass() {
        try {
            // Validate required fields
            if (!this.courseId || !this.dayOftheWeek || !this.startTme || !this.endTime || !this.venue) {
                throw new Error('Missing required timetable information');
            }

            // Validate time format and logic
            if (this.startTme >= this.endTime) {
                throw new Error('Start time must be before end time');
            }

            // Check for time slot conflicts
            if (TimetableSlots.checkSlotConflict(this)) {
                throw new Error('Time slot conflicts with an existing class');
            }

            this.updatedAt = new Date().toISOString();

            // Add to static array
            TimetableSlots.#slots.push(this);

            return {
                success: true,
                message: 'Class scheduled successfully',
                slot: {
                    slotID: this.slotID,
                    courseId: this.courseId,
                    dayOftheWeek: this.dayOftheWeek,
                    startTime: this.startTme,
                    endTime: this.endTime,
                    venue: this.venue,
                    validFrom: this.validFrom,
                    validTo: this.validTo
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
     * Updates an existing timetable slot
     * @returns {Object} Status object indicating success/failure
     */
    updateSlot() {
        try {
            if (!this.slotID) {
                throw new Error('Slot ID is required for update');
            }

            const existingSlot = TimetableSlots.getSlotById(this.slotID);
            if (!existingSlot) {
                throw new Error('Slot not found');
            }

            // Check for time slot conflicts with other slots
            if (TimetableSlots.checkSlotConflict(this)) {
                throw new Error('Time slot conflicts with an existing class');
            }

            // Update the existing slot
            existingSlot.setCourseId(this.courseId);
            existingSlot.setDayOftheWeek(this.dayOftheWeek);
            existingSlot.setStartTime(this.startTme);
            existingSlot.setEndTime(this.endTime);
            existingSlot.setVenue(this.venue);
            existingSlot.setValidFrom(this.validFrom);
            existingSlot.setValidTo(this.validTo);
            existingSlot.setUpdatedAt(new Date().toISOString());

            return {
                success: true,
                message: 'Slot updated successfully',
                slot: {
                    slotID: existingSlot.getSlotId(),
                    courseId: existingSlot.getCourseId(),
                    dayOftheWeek: existingSlot.getDayOftheWeek(),
                    startTime: existingSlot.getStartTime(),
                    endTime: existingSlot.getEndTime(),
                    venue: existingSlot.getVenue(),
                    validFrom: existingSlot.getValidFrom(),
                    validTo: existingSlot.getValidTo(),
                    updatedAt: existingSlot.getUpdatedAt()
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
     * Cancels a scheduled slot
     * @returns {Object} Status object indicating success/failure
     */
    cancelSlot() {
        try {
            if (!this.slotID) {
                throw new Error('Slot ID is required for cancellation');
            }

            const index = TimetableSlots.#slots.findIndex(s => s.getSlotId() === this.slotID);
            if (index === -1) {
                throw new Error('Slot not found');
            }

            // Remove from static array
            TimetableSlots.#slots.splice(index, 1);

            return {
                success: true,
                message: 'Slot cancelled successfully',
                slotID: this.slotID
            };
        } catch (error) {
            return {
                success: false,
                message: error.message
            };
        }
    }

    /**
     * Views the timetable slot details
     * @returns {Object} The timetable slot information
     */
    viewTimetable() {
        try {
            if (!this.slotID) {
                throw new Error('Slot ID is required to view timetable');
            }

            const slot = TimetableSlots.getSlotById(this.slotID);
            if (!slot) {
                throw new Error('Slot not found');
            }

            return {
                success: true,
                slot: {
                    slotID: slot.getSlotId(),
                    courseId: slot.getCourseId(),
                    dayOftheWeek: slot.getDayOftheWeek(),
                    startTime: slot.getStartTime(),
                    endTime: slot.getEndTime(),
                    venue: slot.getVenue(),
                    validFrom: slot.getValidFrom(),
                    validTo: slot.getValidTo()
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