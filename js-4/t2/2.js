'use strict';

const targetElement = document.querySelector('#target');

const li1 = document.createElement('li');
li1.textContent = 'First item';
targetElement.appendChild(li1);

const li2 = document.createElement('li');
li2.textContent = 'Second item';
li2.className = 'my-item';
targetElement.appendChild(li2);

const li3 = document.createElement('li');
li3.textContent = 'Third item';
targetElement.appendChild(li3);