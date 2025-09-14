import { BTN_ELEMENT_NAME } from "./script.js";
import { SIZE_MEASUREMENT } from "./script.js";
import { BTN_POS_STYLE } from "./script.js";
import { MOVE_MEASUREMENT } from "./script.js";

/**
 * Represents a button.
 * @class
 * @author Alfredo Luzardo
 * @version 1.0
 */
export default class Button {

    /**
     * Creates an instance of a button.
     * @param {string} label - The label of the button.
     * @param {string} color - The background color of the button.
     * @param {number} heightEm - The height of the button.
     * @param {number} widthEm - The width of the button.
     * @param {number} order - The order of the button.
     */
    constructor(label, 
                color, 
                heightEm, 
                widthEm, 
                order){
        this.order = order;
        
        this.btn = document.createElement(BTN_ELEMENT_NAME);
        this.btn.innerText = label;
        this.btn.style.backgroundColor = color;
        this.btn.style.height = heightEm + SIZE_MEASUREMENT;
        this.btn.style.width = widthEm + SIZE_MEASUREMENT;
    }

    /**
     * Gets the order of the button.
     * @returns {number} The order of the button.
     */
    getOrder() { return this.order; }

    /**
     * Gets the label of the button.
     * @returns {string} The label of the button.
     */
    getLabel() { return this.btn.innerText; }

    /**
     * Gets the color of the button.
     * @returns {string} The color of the button.
     */
    getColor() { return this.btn.style.backgroundColor; }

    /**
     * Gets the height of the button.
     * @returns {string} The height of the button.
     */
    getHeight() { return this.btn.style.height; }

    /**
     * Gets the width of the button.
     * @returns {string} The width of the button.
     */
    getWidth() { return this.btn.style.width; }

    /**
     * Moves the button to a new position.
     * @param {number} x - The new x position of the button.
     * @param {number} y - The new y position of the button.
     */
    moveButton(x, y){
        this.btn.style.position = BTN_POS_STYLE;
        this.btn.style.left     = x + MOVE_MEASUREMENT;
        this.btn.style.top      = y + MOVE_MEASUREMENT;
    }

    /**
     * Reveals the order label of the button.
     */
    revealOrderLabel(){
        this.btn.innerText = this.order;
    }

    /**
     * Removes the order label of the button.
     */
    removeOrderLabel(){
        this.btn.innerText = "";
    }
}