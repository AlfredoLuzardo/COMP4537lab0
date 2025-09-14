const TEXT_AREA_ELEMENT = 'textarea';
const TEXT_AREA_HEIGHT_UNITS = 'em';
const TEXT_AREA_WIDTH_UNITS  = 'em';

/**
 * Represents a TextArea
 * @class
 * @author Alfredo Luzardo
 * @version 1.0
 */
export default class TextArea {

    /**
     * Creates an instance of TextArea.
     * @param {*} color - The color of the TextArea.
     * @param {number} heightEm - The height of the TextArea.
     * @param {number} widthEm - The width of the TextArea.
     */
    constructor(color, heightEm, widthEm) {
        this.textArea = document.createElement(TEXT_AREA_ELEMENT);
        this.textArea.style.backgroundColor = color;
        this.textArea.style.height  = `${heightEm}${TEXT_AREA_HEIGHT_UNITS}`;
        this.textArea.style.width   = `${widthEm}${TEXT_AREA_WIDTH_UNITS}`;
    }

    /**
     * Gets the textArea of the TextArea.
     * @returns {*} The textArea of the TextArea.
     */
    getTextArea() {
        return this.textArea;
    }

    /**
     * Gets the color of the TextArea.
     * @returns {*} The color of the TextArea.
     */
    getColor() {
        return this.textArea.style.backgroundColor;
    }

    /**
     * Gets the height of the TextArea.
     * @returns {number} The height of the TextArea.
     */
    getHeightEm() {
        return parseInt(this.textArea.style.height);
    }

    /**
     * Gets the width of the TextArea.
     * @returns {number} The width of the TextArea.
     */
    getWidthEm() {
        return parseInt(this.textArea.style.width);
    }
}