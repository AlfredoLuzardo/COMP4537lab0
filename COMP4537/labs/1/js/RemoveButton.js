import Button from './Button.js';

const REMOVE_BUTTON_CLASS = 'remove-btn';

/**
 * Represents a RemoveButton
 * @class
 * @author Alfredo Luzardo
 * @version 1.0
 */
export default class RemoveButton extends Button {
    
    /**
     * Creates an instance of a Remove Button.
     * @param {*} label 
     * @param {*} color 
     * @param {*} heightEm 
     * @param {*} widthEm 
     */
    constructor(label, color, heightEm, widthEm) {
        super(label, color, heightEm, widthEm);
        this.button.classList.add(REMOVE_BUTTON_CLASS);
    }

    /**
     * Removes a note from the document.
     */
    removeNote(key) {
        localStorage.removeItem(key);
    }
}