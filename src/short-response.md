# Short Response Questions

Answer the following questions in 2-4 sentences each. Be specific and use vocabulary from the lessons. Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

## Question 1: Loading JavaScript

Examine the HTML code below:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Button Clicker</title>
    <link rel="stylesheet" href="style.css" />
    <script src="index.js"></script>
  </head>
  <body>
    <h1>Button Clicker</h1>
    <button id="my-button">Click Me!</button>
  </body>
</html>
```

In the `index.js` file, they have the code:

```js
document.querySelector('#my-button').style.color = 'red';
```

But an error is thrown.

1. What is the error (be specific)?
2. Why does this error occur?
3. What can be done to fix it?

**Your Answer:**

1. The error that is being thrown in the code above is a `TypeError`.
2. This error occurs because the `#my-button` element does not exist yet when the `index.js` file is being executed.
3. To fix this, we would have to place the `script` tag all the way to the end of the body.

## Question 2: event.target vs event.currentTarget

Consider this HTML:

```html
<div id='button-container'>
  <button>Click Me</button>
</div>
```

And this JavaScript:

```js
const div = document.querySelector('#button-container');
div.addEventListener('click', (event) => {
  console.log(event.target);
  console.log(event.currentTarget);
});
```

When a user clicks the button, both `event.target` and `event.currentTarget` are logged. Explain what each property represents in this scenario and why they might be different.

**Your Answer:**
In this scenario, `event.target` represents the `button` element while `event.currentTarget` represents the `#button-container` element. These two properties represent different things because `event.target` is the element that was clicked on while `event.currentTarget` is the element that is handling the event and has the event listener attached to it.

## Question 3: Creating Elements Dynamically

Look at the JavaScript code below that is attempting to create a product card dynamically and add it to the body.

```js
const product = {
  name: 'iPhone 17',
  price: 1099.99,
  img: './images/iphone17.png'
}

/* Desired structure: 
<div>
  <img src="./images/iphone17.png">
  <h3>iPhone 17</h3>
  <p>$1099.99</p>
</div>
*/

const productCard = document.createElement('div');
const productImage = document.createElement('img');
const productName = document.createElement('h3');
const productPrice = document.createElement('p');

productImage.src = product.img;
productName.textContent = product.name;
productPrice.textContent = `$${product.price}`;

document.body.append(productCard);
```

However, when the page loads and the code is executed, the user isn't able to see the image, product name or product price. What is the issue with this code?

**Your Answer:**
The issue with the code is that  the `img`,  `h3`, and `p`  elements were not appended to the  div  parent element. First the  productImage ,  productName , and  productPrice  need to be appended to  productCard , making them its children elements. Lastly, we can write  productCard.append(productImage, productName, productPrice)  before  document.body.append(productCard)  to ensure it's appended correctly.

## Question 4: Event Delegation and event.target.closest()

Consider this HTML:

```html
<ul id="todo-list">
  <li id="todo-1">
    <p class='description'>Walk the dog</p>
    <p class='is-complete'>✅</p>
  </li>
  <li id="todo-2">
    <p class='description'>Take out the trash</p>
    <p class='is-complete'>❌</p>
  </li>
  <li id="todo-3">
    <p class='description'>Wash the dishes</p>
    <p class='is-complete'>❌</p>
  </li>
</ul>
```

And this JavaScript:

```js
const todoList = document.querySelector('#todo-list');
todoList.addEventListener('click', (event) => {
  const clickedLi = event.target.closest('li');

  if (!clickedLi) return;

  clickedLi.querySelector('.is-complete').textContent = "✅";
});
```

1. What is the name for this approach to event handling? What is the alternative and why is this approach better?
2. Explain what the `event.target.closest('li')` method does and why it is essential to this approach.

**Your Answer:**
1. The name for this approach to event handling is called **event delegation**. The alternative approach to this would be to add an event listener to every list item within the `#todo-list` element. This is not very efficient. because now every one of those list items will be listening for a click rather than just the `#todo-list` element from the event delegation approach.

2. The `event.target.closest('li')` method finds the nearest `li` ancestor to the element that was clicked within the event listener. This method is important to this approach because if we were to click smaller elements within the `li` like a `p` element without the method, only that `p` element would be targeted and could affect our program.

## Question 5: NodeList

Do some independent learning and reading about the `querySelectorAll()` method. Then, answer these questions:

1. What is the difference between `querySelectorAll()` and `querySelector()`. Give an example of when you would use `querySelectorAll()`.
2. What is the difference between a `NodeList` and an array? Why is it important to know this difference?

**Your Answer:**

1. The difference between `querySelectorAll()` and `querySelector()` is in how many elements are being targeted. `querySelector()` returns only the first element matching the CSS selector while `querySelectorAll()` returns a `NodeList` of all the elements that match the CSS selector. An example of when you would use `querySelectorAll()` is when you have multiple of the same elements in your program that you want to be interactive in the same way.

2. While both a `NodeList` and an **array** are objects that can hold collections of data, arrays can hold any data type while a `NodeList` can only store **DOM** nodes. It's important to know the difference between the two because most array methods do not work on a `NodeList`.