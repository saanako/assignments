'use strict';

const dogs = [];

for (let i = 0; i < 6; i++) {
    const name = prompt(`Enter the name of dog ${i + 1}:`);
    dogs.push(name);
}

dogs.sort().reverse();

let htmlContent = '<ul>';
for (let i = 0; i < dogs.length; i++) {
    htmlContent += `<li>${dogs[i]}</li>`;
}
htmlContent += '</ul>';

document.querySelector('#target').innerHTML = htmlContent;