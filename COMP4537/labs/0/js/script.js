import { BTN_AMNT_ERR } from '../lang/messages/en/user.js';
import Game from './Game.js';

/**
 * Constants used throughout the application.
 * @constant
 */
export const BTN_ELEMENT_NAME = 'button';
export const SIZE_MEASUREMENT = 'em';
export const MOVE_MEASUREMENT = 'px';
export const BTN_POS_STYLE = 'absolute';
export const BUTTON_HEIGHT_EM = 5;
export const BUTTON_WIDTH_EM = 10;
export const INITIAL_BUTTON_ORDER = 1;
export const INITIAL_CLICKED_COUNT = 0;
export const BTN_PARENT_CONTAINER = '#btnContainer';
export const FIRST_BUTTON = 1;
export const SECOND_MODIFIER = 1000;
export const INTERVAL_MS = 2000
export const NO_CLICK_CLASS = 'no-click';
export const COLORS = ['red', 
                'blue', 
                'green', 
                'yellow', 
                'purple', 
                'orange', 
                'pink', 
                'cyan'];
const MIN_BUTTONS = 3;
const MAX_BUTTONS = 7;
const BASE_10 = 10;
const START_BUTTON = 'goBtn';
const BTN_CONTAINER = 'btnContainer';
const EMPTY = '';
const INPUT_COUNT_CONTAINER = 'btnCount';

/**
 * Event listener for the "Go" button to start the game.
 */
document.getElementById(START_BUTTON).addEventListener('click', () => {
    document.getElementById(BTN_CONTAINER).innerHTML = EMPTY;

    const numButtons = parseInt(document.getElementById(INPUT_COUNT_CONTAINER).value, BASE_10);

    if (isNaN(numButtons) || numButtons < MIN_BUTTONS || numButtons > MAX_BUTTONS) {
        alert(BTN_AMNT_ERR);
    }else {
        const game = new Game(numButtons);
        game.start();
    }
});