/**
 * Represents a Note
 * @class
 * @author Alfredo Luzardo
 * @version 1.0
 */
export default class Note {

    /**
     * Creates an instance of Note.
     * @param {*} button - The button of the note.
     * @param {*} textArea - The textArea of the note.
     * @param {number} order - The order of the note.
     */
    constructor(button, textArea, dateCreated) {
        this.button      = button;
        this.textArea    = textArea;
        this.dateCreated = dateCreated;
    }

    /**
     * Gets the button of the note.
     * @returns {*} The button of the note.
     */
    getButton() { return this.button; }

    /**
     * Gets the textArea of the note.
     * @returns {*} The textArea of the note.
     */
    getTextArea() { return this.textArea; }

    /**
     * Gets the dateCreated date of the note.
     * @returns {Date} The dateCreated date of the note.
     */
    getDateCreated() { return this.dateCreated; }
}