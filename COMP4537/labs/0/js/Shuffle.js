import {BTN_PARENT_CONTAINER, COLORS, INTERVAL_MS} from "./script.js";

/**
 * Includes a set of functions related to shuffling and randomization.
 * @class
 * @author Alfredo Luzardo
 * @version 1.0
 * 
 * Used help of ChatGPT for the moveRandom function.
 */
export default class Shuffle {

    /**
     * Creates an instance of the Shuffle class.
     * @param {number} numButtons - The number of buttons to shuffle.
     */
    constructor(numButtons) {
        this.numButtons = numButtons;
    }

    /**
     * Gets the number of buttons to shuffle.
     * @returns {number} The number of buttons.
     */
    getNumButtons() { return this.numButtons; }

    /**
     * Generates a random color in hexadecimal format.
     * @returns {string} A random color in the format '#RRGGBB'.
     */
    getRandColor(){
        return COLORS[Math.floor(Math.random() * COLORS.length)];
    }

    /**
     * Moves the first element of the array to a random location at regular intervals.
     * @param {Array} array - The array containing elements to move.
     * @param {function} onComplete - Callback function to execute after all movements 
     * are complete.
     * 
     * Used help of ChatGPT for this function.
     */
    moveRandom(array, onComplete) { 
        const container = document.querySelector(BTN_PARENT_CONTAINER);
        const numTimes = this.numButtons;
        let count = 0;

        const intervalId = setInterval(() => {
            const maxX = container.clientWidth;
            const maxY = container.clientHeight;

            array.forEach(btn => {
                const btnWidth = btn.btn.offsetWidth;
                const btnHeight = btn.btn.offsetHeight;

                const x = Math.floor(Math.random() * (maxX - btnWidth));
                const y = Math.floor(Math.random() * (maxY - btnHeight));

                btn.moveButton(x, y);
            });

            count++;
            if (count === numTimes) {
                clearInterval(intervalId);
                onComplete();
            }
        }, INTERVAL_MS);
    }
}