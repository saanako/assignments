'use strict';

const input = prompt('Enter an integer:');
const num = parseInt(input);

let isPrime = true;


if (num <= 1) {
    isPrime = false; 
} else {
    
    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            isPrime = false;
            break; 
        }
    }
}

let message = '';
if (isPrime) {
    message = `${num} is a prime number.`;
} else {
    message = `${num} is not a prime number.`;
}


document.querySelector('#target').innerHTML = message;