'use strict';

function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
}

let htmlContent = '<ul>';
let roll;

do {
    roll = rollDice();
    htmlContent += `<li>${roll}</li>`;
} while (roll !== 6);

htmlContent += '</ul>';

document.querySelector('#target').innerHTML = htmlContent;