import AddButton from './AddButton.js';
import RemoveButton from './RemoveButton.js';
import TextArea from './TextArea.js';
import Note from './Note.js';
import { ADD_BUTTON_LABEL, 
         REMOVE_BUTTON_LABEL, 
         WEB_STORAGE_UNSUPPORTED_MSG, 
         UPDATE_MSG, 
         STORE_MSG } from '../lang/messages/en/user.js';

const READ_NOTE_CONTAINER_ID   = 'read-note-container';
const READ_NOTE_DIV_TYPE       = 'div';
const READ_NOTE_CLASS          = 'read-note';
const ADD_NOTE_CONTAINER_ID    = 'add-note-container';
const UPDATED_TIME_ID          = 'last-updated';
const STORED_TIME_ID           = 'last-stored';
const ADD_BUTTON_CONTAINER_ID  = 'addButtonContainer';
const ADD_BUTTON_EVENT_TYPE    = 'click';
const ADD_BUTTON_COLOR         = 'green';
const ADD_BUTTON_HEIGHT_EM     = 2;
const ADD_BUTTON_WIDTH_EM      = 5;
const CLEAR_NOTES              = "";
const NEW_DIV_TYPE             = 'div';
const NEW_DIV_CLASS_NAME       = 'note';
const NEW_DIV_CLASS            = '.note';
const TEXT_AREA_COLOR          = '#3366cc';
const TEXT_AREA_HEIGHT_EM      = 5;
const TEXT_AREA_WIDTH_EM       = 20;
const REMOVE_BUTTON_COLOR      = 'orange';
const REMOVE_BUTTON_HEIGHT_EM  = 3;
const REMOVE_BUTTON_WIDTH_EM   = 10;
const REMOVE_BUTTON_EVENT      = 'click';
const STORAGE_TYPE_UNDEFINED   = "undefined";
const TIME_MS                  = 2000;

/**
 * Main class for the application.
 * I used ChatGPT to help me complete the pullNotesForWriting,
 * addNoteToStorage, and pullNotesForReading methods.
 * 
 * @class Main
 * @author Alfredo Luzardo
 * @version 1.0
 */
export default class Main {

    /**
     * Runs the main functionality.
     */
    run() {
        if (document.getElementById(READ_NOTE_CONTAINER_ID)) {
            this.runReader();
        } 
        else if (document.getElementById(ADD_NOTE_CONTAINER_ID)) {
            this.runWriter();
        }
    }

    /**
     * Runs the reader functionality.
     */
    runReader() {
        const readNoteContainer = document.getElementById(READ_NOTE_CONTAINER_ID);

        this.pullNotesForReading(readNoteContainer);

        document.getElementById(UPDATED_TIME_ID)
            .textContent = `${UPDATE_MSG} ${new Date().toLocaleTimeString()}`;

        setInterval(() => {
            this.pullNotesForReading(readNoteContainer);
            document.getElementById(UPDATED_TIME_ID)
                .textContent = `${UPDATE_MSG} ${new Date().toLocaleTimeString()}`;
        }, TIME_MS);
    }
    
    /**
     * Runs the writer functionality.
     */
    runWriter() {
        const addButtonContainer = document.getElementById(ADD_BUTTON_CONTAINER_ID);
        const addNoteContainer   = document.getElementById(ADD_NOTE_CONTAINER_ID);
        const addButton = new AddButton(
            ADD_BUTTON_LABEL, 
            ADD_BUTTON_COLOR, 
            ADD_BUTTON_HEIGHT_EM, 
            ADD_BUTTON_WIDTH_EM
        );

        addButtonContainer.appendChild(addButton.getButton());

        addButton.getButton().addEventListener(ADD_BUTTON_EVENT_TYPE, () => {
            addButton.addNote();
        });

        this.pullNotesForWriting(addNoteContainer);

        setInterval(() => {
            this.addNoteToStorage(addNoteContainer);

            document.getElementById(STORED_TIME_ID)
                .textContent = `${STORE_MSG} ${new Date().toLocaleTimeString()}`;
        }, TIME_MS);
    }

    /**
     * Pulls notes from localStorage for reading.
     * @param {*} container - The container of the notes.
     */
    pullNotesForReading(container) {
        container.innerHTML = CLEAR_NOTES;

        const keys = Object.keys(localStorage);
        keys.sort((a, b) => new Date(a) - new Date(b));

        keys.forEach((key) => {
            const value       = localStorage.getItem(key);
            const readNoteDiv = document.createElement(READ_NOTE_DIV_TYPE);

            readNoteDiv.className   = READ_NOTE_CLASS;
            readNoteDiv.textContent = value;

            container.appendChild(readNoteDiv);
        });
    }

    /**
     * Pulls notes from localStorage for writing.
     * @param {*} container - The container of the notes.
     */
    pullNotesForWriting(container) {
        container.innerHTML = CLEAR_NOTES;

        if (typeof(Storage) === STORAGE_TYPE_UNDEFINED) {
            alert(WEB_STORAGE_UNSUPPORTED_MSG);
            window.stop();
        }

        Object.keys(localStorage).forEach((key) => {
            const value     = localStorage.getItem(key);
            const newDiv    = document.createElement(NEW_DIV_TYPE);
            const textArea  = new TextArea(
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
            const note = new Note(removeButton, textArea, new Date(key));
            
            newDiv.className = NEW_DIV_CLASS_NAME;

            textArea.getTextArea().value = value;
            newDiv.appendChild(textArea.getTextArea());
            newDiv.appendChild(removeButton.getButton());

            newDiv.noteObj = note;

            removeButton.getButton().addEventListener(REMOVE_BUTTON_EVENT, () => {
                removeButton.removeNote(key);
                container.removeChild(newDiv);
            });

            container.appendChild(newDiv);
        });
    }

    /**
     * Adds a notes to localStorage.
     * @param {*} container - The container of the notes.
     */
    addNoteToStorage(container) {
        container.querySelectorAll(NEW_DIV_CLASS).forEach(noteDiv => {
            const note = noteDiv.noteObj;

            if (note) {
                const key   = note.getDateCreated().toString();
                const value = note.getTextArea().getTextArea().value;

                if (typeof(Storage) === STORAGE_TYPE_UNDEFINED) {
                    alert(WEB_STORAGE_UNSUPPORTED_MSG);
                    window.stop();
                }

                localStorage.setItem(key, value);
            }
        });
    }
}