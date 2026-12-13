'use strict';

const numbers = [];

for (let i = 0; i < 5; i++) {
    const input = prompt('Enter a number:');
    numbers.push(parseInt(input));
}

let result = '';

for (let i = numbers.length - 1; i >= 0; i--) {
    result += numbers[i] + (i > 0 ? ', ' : '');
}

console.log(result);