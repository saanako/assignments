let number1 = Number(prompt(parseInt("give first number")));
let number2 = Number(prompt(parseInt("give second number")));
let number3 = Number(prompt(parseInt("give third number")));
let sum = number1 + number2 + number3;
let product = number1 * number2 * number3;
let average = sum / 3;

console.log("Sum:" + sum);
console.log("Product:" + product);
console.log("Average:" + average);

 document.querySelector("#target").innerHTML =
    "sum: " + sum + "<br>" + 
    "product: " + product + "<br>" +
    "average: " + average ; 