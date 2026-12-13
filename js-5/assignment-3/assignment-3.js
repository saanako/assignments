'use strict';

const form = document.querySelector('form');
const resultsDiv = document.querySelector('#results');

form.addEventListener('submit', async function(evt) {
    evt.preventDefault();
    
    const searchTerm = document.querySelector('#query').value;
    const url = 'https://api.tvmaze.com/search/shows?q=' + searchTerm;

    const response = await fetch(url);
    const jsonData = await response.json();

    resultsDiv.innerHTML = '';

    jsonData.forEach(function(item) {
        const article = document.createElement('article');

        const h2 = document.createElement('h2');
        h2.textContent = item.show.name;
        article.appendChild(h2);

        const link = document.createElement('a');
        link.href = item.show.url;
        link.target = '_blank';
        link.textContent = 'Linkki sarjaan';
        article.appendChild(link);

        const img = document.createElement('img');
        if (item.show.image != null) {
            img.src = item.show.image.medium;
        }
        img.alt = item.show.name;
        article.appendChild(img);

        const div = document.createElement('div');
        div.innerHTML = item.show.summary;
        article.appendChild(div);

        resultsDiv.appendChild(article);
    });
});