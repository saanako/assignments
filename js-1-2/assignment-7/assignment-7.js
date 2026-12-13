'use strict';


const input = prompt('Enter the number of dice rolls:');
const numberOfRolls = parseInt(input);

let sum = 0;

 
for (let i = 0; i < numberOfRolls; i++) {
    
    const roll = Math.floor(Math.random() * 6) + 1;
    sum += roll; 
}


document.querySelector('#target').innerHTML = `The sum of the dice rolls is ${sum}.`;