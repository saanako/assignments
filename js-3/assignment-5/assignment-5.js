'use strict';

const numbers = [];
let input = Number(prompt('Enter a number:'));

while (!numbers.includes(input)) {
    numbers.push(input);
    input = Number(prompt('Enter a number:'));
}

alert('The number has already been given!');
numbers.sort((a, b) => a - b);

for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}