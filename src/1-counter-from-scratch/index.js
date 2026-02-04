const h1 = document.querySelector('h1');
const increment = document.querySelector('#increment');
const reset = document.querySelector('#reset');
let count = 0;

h1.textContent = count;

increment.addEventListener('click', () => {
    count++;
    h1.textContent = count;
});

reset.addEventListener('click', () => {
    count = 0;
    h1.textContent = count;
});