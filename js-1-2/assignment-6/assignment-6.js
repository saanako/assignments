'use strict';


const shouldCalculate = confirm("Should I calculate the square root?");


const targetElement = document.querySelector("#target");


if (shouldCalculate) {
    
    let userInput = prompt("Enter a number:");
    let number = parseFloat(userInput);

    
    if (number < 0) {
        targetElement.textContent = "The square root of a negative number is not defined.";
    } else {
        
        let squareRoot = Math.sqrt(number);
        targetElement.textContent = `The square root of ${number} is ${squareRoot}.`;
    }
} else {
    
    targetElement.textContent = "The square root is not calculated.";
}