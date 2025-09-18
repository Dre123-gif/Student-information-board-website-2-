export class Announcements {
    // Static array to store all announcements
    static #announcements = [];

    constructor(title, content, authorId, publishDate, expiryDate, priority) {
      this.title = title;
      this.content = content;
      this.authorId = authorId;
      this.publishDate = publishDate;
      this.expiryDate = expiryDate;
      this.priority = priority;
      
    }
   //  getter and setter
    getTitle() {
        return this.title;
    }

    setTitle(title) {
        this.title = title;
    }

    getContent() {
        return this.content;
    }

    setContent(content) {
        this.content = content;
    }

    getAuthorId() {
        return this.authorId;
    }

    setAuthorId(authorId) {
        this.authorId = authorId;
    }

    getPublishDate() {
        return this.publishDate;
    }

    setPublishDate(publishDate) {
        this.publishDate = publishDate;
    }

    getExpiryDate() {
        return this.expiryDate;
    }

    setExpiryDate(expiryDate) {
        this.expiryDate = expiryDate;
    }

    getPriority() {
        return this.priority;
    }

    setPriority(priority) {
        this.priority = priority;
    }


   
    /**
     * Static methods for array operations
     */
    static getAllAnnouncements() {
        return [...Announcements.#announcements];
    }

    static getAnnouncementByTitle(title) {
        return Announcements.#announcements.find(a => a.getTitle() === title);
    }

    static getAnnouncementsByAuthor(authorId) {
        return Announcements.#announcements.filter(a => a.getAuthorId() === authorId);
    }

    static getActiveAnnouncements() {
        const now = new Date();
        return Announcements.#announcements.filter(a => {
            const expiryDate = new Date(a.getExpiryDate());
            return !a.getExpiryDate() || expiryDate > now;
        });
    }

    /**
     * Adds a new announcement
     * @returns {Object} Status object indicating success/failure
     */
    addAnnouncement() {
        try {
            // Validate required fields
            if (!this.title || !this.content || !this.authorId) {
                throw new Error('Missing required announcement information');
            }

            // Set default priority if not specified
            if (!this.priority) {
                this.priority = 'normal';
            }

            // Check if announcement with same title already exists
            if (Announcements.getAnnouncementByTitle(this.title)) {
                throw new Error('An announcement with this title already exists');
            }

            // Add to static array
            Announcements.#announcements.push(this);

            return {
                success: true,
                message: 'Announcement added successfully',
                announcement: {
                    title: this.title,
                    content: this.content,
                    authorId: this.authorId,
                    publishDate: this.publishDate,
                    expiryDate: this.expiryDate,
                    priority: this.priority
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
     * Updates an existing announcement
     * @returns {Object} Status object indicating success/failure
     */
    updateAnnouncement() {
        try {
            if (!this.title || !this.content) {
                throw new Error('Title and content are required for update');
            }

            const existingAnnouncement = Announcements.getAnnouncementByTitle(this.title);
            if (!existingAnnouncement) {
                throw new Error('Announcement not found');
            }

            // Update the existing announcement
            existingAnnouncement.setContent(this.content);
            existingAnnouncement.setAuthorId(this.authorId);
            existingAnnouncement.setPublishDate(this.publishDate);
            existingAnnouncement.setExpiryDate(this.expiryDate);
            existingAnnouncement.setPriority(this.priority);

            return {
                success: true,
                message: 'Announcement updated successfully',
                announcement: {
                    title: this.title,
                    content: this.content,
                    authorId: this.authorId,
                    publishDate: this.publishDate,
                    expiryDate: this.expiryDate,
                    priority: this.priority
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
     * Deletes an announcement
     * @returns {Object} Status object indicating success/failure
     */
    deleteAnnouncement() {
        try {
            if (!this.title) {
                throw new Error('Announcement title is required for deletion');
            }

            const index = Announcements.#announcements.findIndex(a => a.getTitle() === this.title);
            if (index === -1) {
                throw new Error('Announcement not found');
            }

            // Remove from static array
            Announcements.#announcements.splice(index, 1);

            return {
                success: true,
                message: 'Announcement deleted successfully',
                title: this.title
            };
        } catch (error) {
            return {
                success: false,
                message: error.message
            };
        }
    }

    /**
     * Views announcement details
     * @returns {Object} The announcement information
     */
    viewAnnouncement() {
        try {
            if (!this.title) {
                throw new Error('Announcement title is required to view');
            }

            const announcement = Announcements.getAnnouncementByTitle(this.title);
            if (!announcement) {
                throw new Error('Announcement not found');
            }

            return {
                success: true,
                announcement: {
                    title: announcement.getTitle(),
                    content: announcement.getContent(),
                    authorId: announcement.getAuthorId(),
                    publishDate: announcement.getPublishDate(),
                    expiryDate: announcement.getExpiryDate(),
                    priority: announcement.getPriority()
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
     * Publishes an announcement
     * @returns {Object} Status object indicating success/failure
     */
    publishAnnouncement() {
        try {
            if (!this.title || !this.content) {
                throw new Error('Title and content are required for publication');
            }

            // Set publish date to current date if not specified
            this.publishDate = this.publishDate || new Date().toISOString();

            // Add or update the announcement
            const existingAnnouncement = Announcements.getAnnouncementByTitle(this.title);
            if (existingAnnouncement) {
                return this.updateAnnouncement();
            } else {
                return this.addAnnouncement();
            }
        } catch (error) {
            return {
                success: false,
                message: error.message
            };
        }
    }
}