import { WIN_MESSAGE, LOSE_MESSAGE } from '../lang/messages/en/user.js';
import Button from './Button.js';
import Shuffle from './Shuffle.js';
import { 
    BTN_PARENT_CONTAINER, 
    BUTTON_HEIGHT_EM, 
    BUTTON_WIDTH_EM, 
    FIRST_BUTTON, 
    INITIAL_BUTTON_ORDER, 
    INITIAL_CLICKED_COUNT, 
    SECOND_MODIFIER,
    NO_CLICK_CLASS
} from './script.js';

/**
 * Represents the game.
 * @class
 * @author Alfredo Luzardo
 * @version 1.0
 *
 * Used help of ChatGPT for the shuffleButtons function 
 * and handleButtonClick.
 */
export default class Game {
   
    /**
     * Creates a Game instance.
     * @param {number} numButtons - The number of buttons to create.
     */
    constructor(numButtons) {
        this.colorsTaken = [];
        this.buttons    = [];
        this.numButtons = 5;
        this.shuffle    = new Shuffle(numButtons);
        this.nextOrder  = INITIAL_BUTTON_ORDER;
        this.clickedCount = INITIAL_CLICKED_COUNT;
    }

    /**
     * Gets the buttons in the game.
     * @returns {Array} The array of buttons in the game.
     */
    getButtons() { return this.buttons; }

    /**
     * Adds a button to the game.
     * @param {Button} button - The button to add.
     */
    addButton(button) {
        this.buttons.push(button);
        document.querySelector(BTN_PARENT_CONTAINER).appendChild(button.btn);
        button.btn.onclick = () => this.handleButtonClick(button);
    }

    /**
     * Gets the number of buttons in the game.
     * @returns {number} The number of buttons in the game.
     */
    getNumButtons() { return this.numButtons; }

    /**
     * Gets the next order number to be clicked.
     * @returns {number} The next order number to be clicked.
     */
    getNextOrder() { return this.nextOrder; }

    /**
     * Gets the count of clicked buttons.
     * @returns {number} The count of clicked buttons.
     */
    getClickedCount() { return this.clickedCount; }

    /**
     * Starts the game by creating and shuffling buttons.
     */
    start() {
        this.createButtons(this.numButtons);
        this.shuffleButtons();
    }

    /**
     * Creates buttons and adds them to the game.
     * @param {number} numButtons - The number of buttons to create.
     */
    createButtons(numButtons) {
        for (let i = FIRST_BUTTON; i <= numButtons; i++) {
            let color = this.shuffle.getRandColor();

            while (this.colorsTaken.includes(color)) {
                color = this.shuffle.getRandColor();
            }

            this.colorsTaken.push(color);

            const button = new Button(
                i, 
                color, 
                BUTTON_HEIGHT_EM, 
                BUTTON_WIDTH_EM, 
                i
            );
            button.btn.classList.add(NO_CLICK_CLASS);
            this.addButton(button);
        }
    }

    /**
     * Shuffles the buttons in the game.
     * Used help of ChatGPT for this function.
     */
    shuffleButtons() {
        setTimeout(() => {
            this.shuffle.moveRandom(this.buttons, () => {
                this.buttons.forEach((button) => {
                    button.removeOrderLabel();
                    button.btn.classList.remove(NO_CLICK_CLASS);
                });
            });
        }, this.numButtons * SECOND_MODIFIER);
    }

    /**
     * Handles the button click event.
     * @param {Button} button - The button that was clicked.
     * 
     * Used help of ChatGPT for this function.
     */
    handleButtonClick(button) {
        if (button.order === this.nextOrder) {
            this.clickedCount++;
            this.nextOrder++;

            button.btn.classList.add(NO_CLICK_CLASS);
            button.revealOrderLabel();

            if (this.clickedCount === this.numButtons) {
                alert(WIN_MESSAGE);
            }

        } else {
            alert(LOSE_MESSAGE);

            this.buttons.forEach(btn => {
                btn.revealOrderLabel();
                btn.btn.classList.add(NO_CLICK_CLASS);
            });
        }
    }
}