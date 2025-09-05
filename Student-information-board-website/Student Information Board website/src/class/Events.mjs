export class Events {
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

    // method
    addEvent(){
        
    };

    updateEvent(){};

    deleteEvent(){};

    viewEvent(){};

}