const BTN_HEIGHT_UNITS = "em";
const BTN_WIDTH_UNITS  = "em";
const BTN_ELEMENT      = "button";

/**
 * Represents a button.
 * @class
 * @author Alfredo Luzardo
 * @version 1.0
 */
export default class Button {

    /**
     * Creates an instance of a button.
     * @param {*} label 
     * @param {*} color 
     * @param {*} heightEm 
     * @param {*} widthEm 
     */
    constructor(label, color, heightEm, widthEm){
        this.button = document.createElement(BTN_ELEMENT);
        this.button.innerText             = label;
        this.button.style.backgroundColor = color;
        this.button.style.height          = `${heightEm}${BTN_HEIGHT_UNITS}`;
        this.button.style.width           = `${widthEm}${BTN_WIDTH_UNITS}`;
    }

    /**
     * Gets the button of the button.
     * @returns {*} The button of the button.
     */
    getButton() { return this.button; }

    /**
     * Gets the label of the button.
     * @returns {string} The label of the button.
     */
    getLabel() { return this.button.innerText; }

    /**
     * Gets the color of the button.
     * @returns {string} The color of the button.
     */
    getColor() { return this.button.style.backgroundColor; }

    /**
     * Gets the height of the button.
     * @returns {string} The height of the button.
     */
    getHeight() { return this.button.style.height; }

    /**
     * Gets the width of the button.
     * @returns {string} The width of the button.
     */
    getWidth() { return this.button.style.width; }
}