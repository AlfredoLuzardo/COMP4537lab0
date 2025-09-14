import Button from './Button.js';
import RemoveButton from './RemoveButton.js';
import TextArea from './TextArea.js';
import Note from './Note.js';
import { REMOVE_BUTTON_LABEL } from '../lang/messages/en/user.js';

const ADD_NOTE_CONTAINER_ID   = 'add-note-container';
const NEW_DIV_ELEMENT         = 'div';
const NEW_DIV_CLASS_NAME      = 'note';
const TEXT_AREA_COLOR         = '#3366cc';
const TEXT_AREA_HEIGHT_EM     = 5;
const TEXT_AREA_WIDTH_EM      = 20;
const REMOVE_BUTTON_COLOR     = 'orange';
const REMOVE_BUTTON_HEIGHT_EM = 3;
const REMOVE_BUTTON_WIDTH_EM  = 10;
const REMOVE_BUTTON_EVENT     = 'click';

/**
 * Represents an Add Button
 * I used help of ChatGPT to complete the addNote method.
 * 
 * @class
 * @author Alfredo Luzardo
 * @version 1.0
 */
export default class AddButton extends Button {
    
    /**
     * Creates an instance of an Add Button.
     * @param {*} label 
     * @param {*} color 
     * @param {*} heightEm 
     * @param {*} widthEm 
     */
    constructor(label, color, heightEm, widthEm) {
        super(label, color, heightEm, widthEm);
    }

    /**
     * Adds a note to the document.
     */
    addNote() {
        const addNoteContainer = document.getElementById(ADD_NOTE_CONTAINER_ID);
        const newDiv           = document.createElement(NEW_DIV_ELEMENT);
        const textArea = new TextArea(
            TEXT_AREA_COLOR, 
            TEXT_AREA_HEIGHT_EM, 
            TEXT_AREA_WIDTH_EM
        );
        const removeButton = new RemoveButton(
            REMOVE_BUTTON_LABEL, 
            REMOVE_BUTTON_COLOR, 
            REMOVE_BUTTON_HEIGHT_EM, 
            REMOVE_BUTTON_WIDTH_EM
        );
        const note = new Note(removeButton, textArea, new Date());
        
        newDiv.className = NEW_DIV_CLASS_NAME;
        newDiv.appendChild(textArea.getTextArea());
        newDiv.appendChild(removeButton.getButton());
        newDiv.noteObj = note;

        removeButton.getButton().addEventListener(REMOVE_BUTTON_EVENT, () => {
            removeButton.removeNote(note.dateCreated);
            addNoteContainer.removeChild(newDiv);
        });

        addNoteContainer.appendChild(newDiv);
    }
}