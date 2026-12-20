# GitHub Issues Tracker

A simple issues tracker made with HTML, CSS and Vanilla JavaScript. You sign in with the demo admin account, then you can see all the issues, filter them by Open or Closed, search them and click a card to see the full details.

## Features

- Login page with default admin credentials
- Load all issues from the API and show them in a 4 column card layout
- All, Open and Closed tabs with active button
- Open card has a green top border, closed card has a purple top border
- Loading spinner while data is loading
- Search issues by text
- Click a card to see all the information in a modal
- Responsive for mobile devices

## Demo Credentials

```
Username: admin
Password: admin123
```

## Technology

- HTML
- CSS
- JavaScript (Vanilla)

## API

- All issues: `https://phi-lab-server.vercel.app/api/v1/lab/issues`
- Single issue: `https://phi-lab-server.vercel.app/api/v1/lab/issue/{id}`
- Search: `https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q={searchText}`

---

## Questions and Answers

### 1️⃣ What is the difference between var, let, and const?

- `var` is the old way. It is function scoped, so it can be used outside a block like `if` or `for`. We can declare it again and change it.
- `let` is block scoped, so it only works inside the `{ }` where it was made. We can change its value but we can't declare it again in the same block.
- `const` is also block scoped, but we can't change its value after we set it. For arrays and objects we can still change what is inside, but we can't give it a new value.

In short: use `const` by default, use `let` when the value will change, and try not to use `var`.

### 2️⃣ What is the spread operator (...)?

The spread operator `...` opens up (spreads) the items of an array or the properties of an object. It is useful for copying or joining them.

```js
const numbers = [1, 2, 3];
const moreNumbers = [...numbers, 4, 5]; // [1, 2, 3, 4, 5]

const user = { name: "Rahim" };
const newUser = { ...user, age: 20 }; // { name: "Rahim", age: 20 }
```

### 3️⃣ What is the difference between map(), filter(), and forEach()?

- `forEach()` just runs a function for every item. It does not return anything. I use it when I only want to do something, like show cards on the page.
- `map()` runs a function for every item and returns a new array with the changed items. The new array has the same length.
- `filter()` checks every item with a condition and returns a new array with only the items that pass. In this project I used it to get only open or only closed issues.

```js
const nums = [1, 2, 3, 4];
nums.forEach(n => console.log(n));        // prints 1 2 3 4
const double = nums.map(n => n * 2);      // [2, 4, 6, 8]
const even = nums.filter(n => n % 2 === 0); // [2, 4]
```

### 4️⃣ What is an arrow function?

An arrow function is a shorter way to write a function using `=>`. If it has only one line, we don't need `{ }` or `return`.

```js
// normal function
function add(a, b) {
    return a + b;
}

// arrow function
const add = (a, b) => a + b;
```

One difference is that an arrow function does not have its own `this`.

### 5️⃣ What are template literals?

Template literals are strings written with backticks `` ` `` instead of quotes. We can put variables inside them with `${ }` and we can write strings on multiple lines easily. I used them a lot in this project to make the card HTML.

```js
const name = "Karim";
const message = `Hello, ${name}! You have ${2 + 3} new issues.`;
```
