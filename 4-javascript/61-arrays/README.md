# Arrays

Lesson 61 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/61-arrays)

[![Watch the video: Arrays](figures/video.jpg)](https://www.youtube.com/watch?v=I0pexpkqJIs)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=I0pexpkqJIs)** · 12 min · available from 12 February 2027, 12:00 UTC

> In this lesson you'll keep a list of values in an array, read and change items, and loop over them.

## What you'll learn

- Keep a list of values in one array
- Read and replace an item by its index
- Add and remove items at either end
- Check whether an array contains a value
- Loop over an array, with and without the index

## Concept

An `array` is an ordered list of values kept in a single variable. You write it as square brackets with the values inside, separated by commas. Think of a shelf with numbered slots: the shelf has one name, and each book on it has a position.

| Position | Index | Item in `titles`       |
|----------|-------|------------------------|
| First    | 0     | `"Dune"`               |
| Second   | 1     | `"War and Peace"`      |
| Third    | 2     | `"Pride and Prejudice"` |

The position number is called the `index`, and it starts at zero, the same way the characters of a string are counted. Square brackets after the array's name read one item. The `length` of an array is the number of items, so the last index is always one less than the length.

| You write        | You get                  | Why                         |
|------------------|--------------------------|-----------------------------|
| `titles[0]`      | `"Dune"`                 | The first item is at zero   |
| `titles.length`  | `3`                      | Three items                 |
| `titles.at(-1)`  | `"Pride and Prejudice"`  | Minus one counts from the end |
| `titles[3]`      | `undefined`              | There is no fourth item     |

An array can change after it is created. Assigning to an index replaces that item. Four methods add or remove one item at an end: `push` and `pop` work at the back, `unshift` and `shift` work at the front. The two that remove an item also return it, so you can keep what you took.

```mermaid
flowchart LR
  A(["Front: unshift, shift"]) --- B["Dune"]
  B --- C["War and Peace"]
  C --- D["Pride and Prejudice"]
  D --- E(["Back: push, pop"])
```

*Two methods work at the front of an array and two at the back.*

Arrays are almost always declared with `const`, and they can still be changed. The keyword `const` stops the name from being pointed at a different array; it does not freeze what is inside. Calling `push` on a `const` array is fine. Assigning a whole new array to that name is an error.

An array becomes useful when you loop over it. A `for...of` loop hands you each item in order, which is what you want most of the time. When you also need the position, for numbering or for reading two arrays side by side, use a `for` loop that counts from zero to one less than the length.

| You need                    | Loop to use                              |
|-----------------------------|------------------------------------------|
| Each item                   | `for (const title of titles)`            |
| Each item and its position  | `for (let i = 0; i < titles.length; i++)` |

## Code

Create an array and read from it. Printing an array shows all its items inside square brackets.

```javascript
// create.js
const titles = ["Dune", "War and Peace", "Pride and Prejudice"];

console.log(titles);
console.log(titles.length);
console.log(titles[0]);
console.log(titles.at(-1));
console.log(titles[3]);
```

**What the code does**

- **Line 1**: Three strings in square brackets, separated by commas, stored under one name.
- **Line 3**: Print the whole array.
- **Line 4**: The number of items.
- **Line 5**: The item at index zero, the first one.
- **Line 6**: The last item, counted from the end.
- **Line 7**: An index with nothing at it.
- **Output**: The first line is how Node prints an array: brackets, with each string in single quotes. The last line is undefined, not an error. Reading past the end of an array is allowed and gives you nothing.

**Output**

```text
[ 'Dune', 'War and Peace', 'Pride and Prejudice' ]
3
Dune
Pride and Prejudice
undefined
```

Replace an item by assigning to its index. The array was declared with `const`, and the change still works.

```javascript
// replace.js
const prices = [12.99, 14.5, 9.99];

prices[1] = 13.5;
console.log(prices);

prices[2] = prices[2] - 1;
console.log(prices);
```

**What the code does**

- **Line 1**: An array of numbers.
- **Line 3**: Put a new value at index one. The old value there is gone.
- **Line 4**: The middle item has changed.
- **Line 6**: An item can be read and written in the same statement: take one off the last price.
- **Line 7**: The last item has changed.

**Output**

```text
[ 12.99, 13.5, 9.99 ]
[ 12.99, 13.5, 8.99 ]
```

Adding and removing at the ends. Follow the array through the four changes before you look at the output.

```javascript
// ends.js
const cart = ["Dune"];

cart.push("Frankenstein");
cart.unshift("Moby-Dick");
console.log(cart);

const last = cart.pop();
const first = cart.shift();
console.log(last, first);
console.log(cart, cart.length);
```

**What the code does**

- **Line 1**: A cart with one book.
- **Line 3**: Add a book at the back.
- **Line 4**: Add a book at the front. Dune is now in the middle.
- **Line 5**: Three items.
- **Line 7**: Remove the item at the back and keep it under the name last.
- **Line 8**: Remove the item at the front and keep it under the name first.
- **Line 9**: The two items that were taken out.
- **Line 10**: What is left, and how many.

**Output**

```text
[ 'Moby-Dick', 'Dune', 'Frankenstein' ]
Frankenstein Moby-Dick
[ 'Dune' ] 1
```

Searching uses two names you know from strings. `includes` answers true or false, and `indexOf` gives the position, or minus one when the value is not there.

```javascript
// search.js
const titles = ["Dune", "War and Peace", "Pride and Prejudice"];

console.log(titles.includes("Dune"));
console.log(titles.includes("dune"));
console.log(titles.indexOf("War and Peace"));
console.log(titles.indexOf("Emma"));
```

**What the code does**

- **Line 1**: The same three titles.
- **Line 3**: Is this exact value in the array?
- **Line 4**: The same word with a small d.
- **Line 5**: At which index is this title?
- **Line 6**: A title the shop does not have.

**Output**

```text
true
false
1
-1
```

Looping with `for...of`. The loop variable receives one item per round, exactly as it received one character per round with a string.

```javascript
// each.js
const titles = ["Dune", "War and Peace", "Pride and Prejudice"];

for (const title of titles) {
  console.log(`On the shelf: ${title}`);
}
```

**What the code does**

- **Line 1**: Three titles.
- **Line 3**: For each title of titles. One round per item, in order.
- **Line 4**: Use the item.

**Output**

```text
On the shelf: Dune
On the shelf: War and Peace
On the shelf: Pride and Prejudice
```

Looping with an index. Two arrays hold titles and prices in the same order, and the counter `i` reads the matching item from each.

```javascript
// index.js
const titles = ["Dune", "Moby-Dick", "Frankenstein"];
const prices = [12.99, 11.25, 8.75];

for (let i = 0; i < titles.length; i++) {
  const price = prices[i].toFixed(2);
  console.log(`${i + 1}. ${titles[i]}: $${price}`);
}
```

**What the code does**

- **Lines 1-2**: Two arrays in the same order: the price at index zero belongs to the title at index zero.
- **Line 4**: Start at zero, and continue while i is less than the length. The last round has i equal to 2.
- **Line 5**: Read the price at this index and format it.
- **Line 6**: Print a number for people, which is i plus one, then the title at this index and its price.

**Output**

```text
1. Dune: $12.99
2. Moby-Dick: $11.25
3. Frankenstein: $8.75
```

The accumulator pattern from the loops lesson, on real data: the prices of all six books in the catalog, added up.

```javascript
// total.js
const prices = [12.99, 14.5, 9.99, 11.25, 8.75, 10];
let total = 0;

for (const price of prices) {
  total += price;
}

console.log(`${prices.length} books, $${total.toFixed(2)}`);
```

**What the code does**

- **Line 1**: Six prices.
- **Line 2**: The running total, declared before the loop.
- **Lines 4-6**: Add each price to the total.
- **Line 8**: Print the count and the formatted total.

**Output**

```text
6 books, $67.48
```

Now an array that becomes part of a page. The HTML has a heading and an empty list.

```html
<!-- books.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <script src="books.js" defer></script>
  </head>
  <body>
    <h2>On our shelves</h2>
    <ul id="books"></ul>
  </body>
</html>
```

**What the code does**

- **Line 5**: The script.
- **Lines 8-9**: A heading, and a list with no items.

The script holds three titles in an array and adds one list item per title, with the same `innerHTML` line as in the loops lesson. The data is at the top, and the loop does not mention any book by name.

```javascript
// books.js
const titles = ["Dune", "War and Peace", "Pride and Prejudice"];
const list = document.querySelector("#books");

for (const title of titles) {
  list.innerHTML += `<li>${title}</li>`;
}

console.log(`${titles.length} books shown`);
```

**What the code does**

- **Line 1**: The data: three titles.
- **Line 2**: The empty list from the page.
- **Lines 4-6**: One list item per title.
- **Line 8**: Log how many were shown.

Three titles in the array, three items on the page.

![The list on the page was built from the array.](figures/fig-02.jpg)

*The list on the page was built from the array.*

Add the other three books of the catalog to the array. The loop and every other line stay exactly as they were.

```javascript
// books.js
const titles = ["Dune", "War and Peace", "Pride and Prejudice"];
titles.push("Moby-Dick", "Frankenstein", "The Odyssey");
const list = document.querySelector("#books");

for (const title of titles) {
  list.innerHTML += `<li>${title}</li>`;
}

console.log(`${titles.length} books shown`);
```

**What the code does**

- **Line 2**: The new line. push accepts several values at once and adds them all at the back.

The page follows the data. The array has six items, so the same loop wrote six list items.

![Six titles in the array, six items on the page.](figures/fig-03.jpg)

*Six titles in the array, six items on the page.*

## Try it yourself

Create `shelf.js` with an array of four book titles of your choice. Print the first title, the last title, and the length. Add a fifth title with `push`, remove the first with `shift`, and print the array. Then loop over it with a `for` loop that prints each title with its number, starting from 1.

## Common mistakes

- Using index 1 for the first item. Indexes start at zero, so `titles[1]` is the second item and `titles[titles.length]` is `undefined`.
- Writing `i <= titles.length` in a loop. The last index is one less than the length, so the final round reads `undefined`. Use `<`.
- Expecting `const` to protect the contents. `const` only stops you assigning a new array to the name. `push`, `pop`, and assigning to an index all still work.

## What's next

- An array is an ordered list in one variable. Items are read and replaced with an index that starts at zero.
- `push` and `pop` work at the back, `unshift` and `shift` at the front, and `length` always tells you how many items there are.
- Use `for...of` to visit every item, and a counting `for` loop when you need the position.

Every loop in this lesson did one of a few jobs: build something from each item, add the items up, or look for one. Those jobs are so common that arrays have a method for each of them, and every one takes a callback. The next lesson covers them.

---

The code from this lesson is in this folder: [`books.html`](books.html), [`books.js`](books.js), [`create.js`](create.js), [`each.js`](each.js), [`ends.js`](ends.js), [`index.js`](index.js), [`replace.js`](replace.js), [`search.js`](search.js), [`total.js`](total.js).

← [Scope, hoisting, and closures](../../4-javascript/60-scope-hoisting-and-closures) · [Contents](../../README.md) · [Array methods](../../4-javascript/62-array-methods) →
