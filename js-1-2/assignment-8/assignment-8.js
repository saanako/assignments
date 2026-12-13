'use strict';


const startYearInput = prompt('Enter the start year:');
const endYearInput = prompt('Enter the end year:');

const startYear = parseInt(startYearInput);
const endYear = parseInt(endYearInput);


let htmlContent = '<ul>';


for (let year = startYear; year <= endYear; year++) {
    
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        htmlContent += `<li>${year}</li>`;
    }
}

htmlContent += '</ul>';


document.querySelector('#target').innerHTML = htmlContent;