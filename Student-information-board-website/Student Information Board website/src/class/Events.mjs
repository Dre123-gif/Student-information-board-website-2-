export class Events {
    // Static array to store all events
    static #events = [];

    constructor(eventId,title,description,eventPicture,startDate,endDate,venue,organizer,endDateTime) {
        // field
        this.eventId = eventId;
        this.title = title;
        this.description = description;
        this.eventPicture = eventPicture;
        this.startDate = startDate;
        this.endDate = endDate;
        this.venue = venue;
        this.organizer = organizer;
        this.time = time;
    }

    getEventId(){
        return this.eventId;
    }
    
    setEventId(eventId){
        this.eventID = eventId;
    }

    getTitle(){
       return this.title;
    }

    setTitle(title){
        this.title = title;
    }

    getDescription(){
       return this.description;
    }

    setDescription(Description){
        this.description = Description
    }

    getEventPicture(){
        return this.eventPicture;
    }

    setEventPicture(eventPicture){
        this.eventPicture = eventPicture
    }

    getStartDate(){
        return this.startDate;
    }

    setstartDate(startDate){
       this.setstartDate = startDate;
    }

    getEndDate(){
        return this.endDate;
    }

    setEndDate(endDate){
       this.endDate = endDate;
    }
    setDate(date){
        this.date = date;
    }

    getVenue(){
        return this.venue;
    }

    setVenue(value){
       this.venue = value;
    }

    getTime(){
        return this.time;
    }

    setTime(time){
       this.time = time;
    }

    // Static methods for array operations
    static getAllEvents() {
        return Events.#events;
    }

    static getEventById(eventId) {
        return Events.#events.find(event => event.eventId === eventId);
    }

    static getUpcomingEvents() {
        const now = new Date();
        return Events.#events.filter(event => new Date(event.startDate) > now);
    }

    static getPastEvents() {
        const now = new Date();
        return Events.#events.filter(event => new Date(event.endDate) < now);
    }

    static getEventsByDateRange(startDate, endDate) {
        return Events.#events.filter(event => 
            new Date(event.startDate) >= new Date(startDate) &&
            new Date(event.endDate) <= new Date(endDate)
        );
    }

    static getEventsByVenue(venue) {
        return Events.#events.filter(event => event.venue === venue);
    }

    static deleteEvent(eventId) {
        const index = Events.#events.findIndex(event => event.eventId === eventId);
        if (index !== -1) {
            Events.#events.splice(index, 1);
            return true;
        }
        return false;
    }

    // Instance methodss
    /**
     * Adds a new event to the system
     * @returns {Object} Status object indicating success/failure
     */
    addEvent() {
        try {
            // Validate required fields
            if (!this.title || !this.startDate || !this.venue) {
                throw new Error('Title, start date, and venue are required for creating an event');
            }

            // Validate dates
            const now = new Date();
            const startDate = new Date(this.startDate);
            const endDate = this.endDate ? new Date(this.endDate) : null;

            if (startDate < now) {
                throw new Error('Event start date cannot be in the past');
            }

            if (endDate && endDate <= startDate) {
                throw new Error('Event end date must be after start date');
            }

            // In a real application, this would interact with Database.mjs
            return {
                success: true,
                message: 'Event added successfully',
                event: {
                    eventId: this.eventId,
                    title: this.title,
                    description: this.description,
                    eventPicture: this.eventPicture,
                    startDate: this.startDate,
                    endDate: this.endDate,
                    venue: this.venue,
                    organizer: this.organizer,
                    time: this.time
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
     * Updates an existing event
     * @returns {Object} Status object indicating success/failure
     */
    updateEvent() {
        try {
            // Validate event exists
            if (!this.eventId) {
                throw new Error('Event ID is required for update');
            }

            // Validate dates if they're being updated
            if (this.startDate && this.endDate) {
                const startDate = new Date(this.startDate);
                const endDate = new Date(this.endDate);
                
                if (endDate <= startDate) {
                    throw new Error('Event end date must be after start date');
                }
            }

            return {
                success: true,
                message: 'Event updated successfully',
                event: {
                    eventId: this.eventId,
                    title: this.title,
                    description: this.description,
                    eventPicture: this.eventPicture,
                    startDate: this.startDate,
                    endDate: this.endDate,
                    venue: this.venue,
                    organizer: this.organizer,
                    time: this.time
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
     * Deletes an event from the system
     * @returns {Object} Status object indicating success/failure
     */
    deleteEvent() {
        try {
            if (!this.eventId) {
                throw new Error('Event ID is required for deletion');
            }

            // Check if event has already started
            const now = new Date();
            const startDate = new Date(this.startDate);

            if (startDate < now) {
                throw new Error('Cannot delete an event that has already started');
            }

            return {
                success: true,
                message: 'Event deleted successfully',
                eventId: this.eventId
            };
        } catch (error) {
            return {
                success: false,
                message: error.message
            };
        }
    }

    /**
     * Views event details
     * @returns {Object} Event information or error message
     */
    viewEvent() {
        try {
            if (!this.eventId) {
                throw new Error('Event ID is required to view event details');
            }

            const now = new Date();
            const startDate = new Date(this.startDate);
            const endDate = this.endDate ? new Date(this.endDate) : null;

            // Determine event status
            let status = 'upcoming';
            if (endDate && endDate < now) {
                status = 'completed';
            } else if (startDate <= now && (!endDate || endDate >= now)) {
                status = 'ongoing';
            }

            return {
                success: true,
                message: 'Event details retrieved successfully',
                event: {
                    eventId: this.eventId,
                    title: this.title,
                    description: this.description,
                    eventPicture: this.eventPicture,
                    startDate: this.startDate,
                    endDate: this.endDate,
                    venue: this.venue,
                    organizer: this.organizer,
                    time: this.time,
                    status: status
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