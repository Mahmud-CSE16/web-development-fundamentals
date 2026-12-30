# Array methods

Lesson 62 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/62-array-methods)

[![Watch the video: Array methods](figures/video.jpg)](https://www.youtube.com/watch?v=mwar1pMq8S0)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=mwar1pMq8S0)** · 15 min · available from 13 February 2027, 00:00 UTC

> In this lesson you'll transform, filter, total, search, and sort lists with map, filter, reduce, find, and sort.

## What you'll learn

- Transform every item of an array with `map`
- Keep the items that pass a test with `filter`, and find one with `find`
- Ask a yes or no question about a list with `some` and `every`
- Boil a list down to one value with `reduce`
- Sort text and numbers correctly, without changing the original array

## Concept

Most loops over an array do one of a few jobs: change every item, keep some items, look for one item, or add everything up. An `array method` is a loop that is already written for one of those jobs. You hand it a callback, the small function that says what to do with one item, and the method calls it once per item. It is like giving one instruction card to a helper who walks along the whole shelf for you.

```mermaid
flowchart LR
  A[An array] --> B[The method visits each item]
  B --> C[Your callback gets one item]
  C --> D([The method collects the answers])
```

*You write the callback. The method does the looping.*

The methods differ in what they do with the callback's answers, and so in what they give back. Knowing what comes back is the fastest way to pick one.

| Method            | Your callback returns | You get back                  |
|-------------------|-----------------------|-------------------------------|
| `map`             | A new value           | A new array, same length      |
| `filter`          | `true` or `false`     | A new array, the items kept   |
| `find`            | `true` or `false`     | The first match, or `undefined` |
| `some`, `every`   | `true` or `false`     | One `true` or `false`         |
| `reduce`          | The running result    | One value                     |

`map` builds a new array by running every item through the callback. Three items go in, three come out, in the same order. The original array is not touched.

```mermaid
flowchart LR
  A["'dune'"] -->|callback| D["'DUNE'"]
  B["'emma'"] -->|callback| E["'EMMA'"]
  C["'ulysses'"] -->|callback| F["'ULYSSES'"]
```

*map: one item in, one item out, every time.*

`filter` asks a yes or no question about every item. The callback returns `true` to keep the item and `false` to drop it. The result is a new array that can be shorter, or even empty.

| Price | Is it under 10? | Kept    |
|-------|-----------------|---------|
| 12.99 | `false`         | No      |
| 9.99  | `true`          | Yes     |
| 8.75  | `true`          | Yes     |

`reduce` turns a whole array into one value, such as a total. Its callback receives two things: the result so far, and the current item. Whatever the callback returns becomes the result so far for the next round. You also give `reduce` a starting value, which is zero for a sum.

| Round | Total so far | Item | Callback returns |
|-------|--------------|------|------------------|
| 1     | 0            | 2    | 2                |
| 2     | 2            | 1    | 3                |
| 3     | 3            | 3    | 6                |

`sort` has two surprises. It rearranges the original array instead of making a new one, and with no callback it compares items as text, so 100 comes before 9 the way "apple" comes before "b". For numbers you pass a compare function, and `toSorted` does the same job on a copy.

| You write                         | Result for 10, 9, 100 |
|-----------------------------------|-----------------------|
| `sort()`                          | 10, 100, 9            |
| `sort((a, b) => a - b)`           | 9, 10, 100            |
| `sort((a, b) => b - a)`           | 100, 10, 9            |

Because `map` and `filter` give back arrays, you can call another method on the result right away. This is called `chaining`, and it reads as a list of steps.

```mermaid
flowchart LR
  A[All prices] -->|filter| B[Prices under 12]
  B -->|map| C[Price labels]
  C -->|join| D([One line of text])
```

*A chain: each method works on what the one before it returned.*

## Code

Start with `map`. The catalog is two arrays in the same order, titles and prices. The first `map` makes a label from each price. The second uses the callback's optional second parameter, the index, to look up the matching price for each title.

```javascript
// map.js
const titles = ["Dune", "War and Peace", "Pride and Prejudice", "Moby-Dick", "Frankenstein", "The Odyssey"];
const prices = [12.99, 14.5, 9.99, 11.25, 8.75, 10];

const labels = prices.map((price) => `$${price.toFixed(2)}`);
console.log(labels);

const lines = titles.map((title, i) => `${title}: ${labels[i]}`);
console.log(lines[0]);
console.log(lines[5]);
console.log(prices);
```

**What the code does**

- **Lines 1-2**: Six titles and six prices. Item zero of one belongs with item zero of the other.
- **Lines 4-5**: map calls the arrow function once per price and collects the six strings it returns.
- **Line 7**: A callback can take a second parameter, the position of the item. Here it picks the label at the same position.
- **Lines 8-9**: Print the first and the last line.
- **Line 10**: Print the original prices again.
- **Output**: Six labels, each with two decimals. Then Dune and The Odyssey with their prices. The last line is the proof that map left the original numbers alone.

**Output**

```text
[ '$12.99', '$14.50', '$9.99', '$11.25', '$8.75', '$10.00' ]
Dune: $12.99
The Odyssey: $10.00
[ 12.99, 14.5, 9.99, 11.25, 8.75, 10 ]
```

`filter` and `find` take the same kind of callback, a test that returns `true` or `false`. `filter` gives back every item that passes. `find` stops at the first one and gives back that item alone.

```javascript
// filter.js
const titles = ["Dune", "War and Peace", "Pride and Prejudice", "Moby-Dick", "Frankenstein", "The Odyssey"];
const prices = [12.99, 14.5, 9.99, 11.25, 8.75, 10];

console.log(prices.filter((price) => price < 10));
console.log(titles.filter((title) => title.includes("and")));
console.log(prices.filter((price) => price > 20));

console.log(titles.find((title) => title.length > 10));
console.log(prices.find((price) => price > 20));
```

**What the code does**

- **Line 4**: Keep the prices under ten.
- **Line 5**: Keep the titles that contain the letters a, n, d.
- **Line 6**: Nothing costs more than twenty, so nothing passes.
- **Line 8**: find gives back the first title longer than ten characters, not all of them.
- **Line 9**: find with no match.
- **Output**: Two cheap prices. Two titles with and in them. An empty array, which is filter's way of saying no matches. One title. And undefined, which is find's way of saying the same thing.

**Output**

```text
[ 9.99, 8.75 ]
[ 'War and Peace', 'Pride and Prejudice' ]
[]
War and Peace
undefined
```

`some` and `every` answer with a single `true` or `false`. `some` asks whether at least one item passes the test, and `every` asks whether all of them do.

```javascript
// checks.js
const prices = [12.99, 14.5, 9.99, 11.25, 8.75, 10];

console.log(prices.some((price) => price < 9));
console.log(prices.every((price) => price < 9));
console.log(prices.every((price) => price > 0));
```

**What the code does**

- **Line 1**: The six prices again.
- **Line 3**: Is at least one price under nine?
- **Line 4**: Are all of them under nine?
- **Line 5**: Are all of them above zero?
- **Output**: True, because 8.75 is under nine. False, because the other five are not. True, because no price is zero or less.

**Output**

```text
true
false
true
```

`reduce` takes two arguments: the callback and the starting value. The callback's first parameter is the total so far, and what it returns becomes the total for the next item.

```javascript
// total.js
const quantities = [2, 1, 3];
const count = quantities.reduce((total, quantity) => total + quantity, 0);
console.log(count);

const prices = [12.99, 14.5, 9.99, 11.25, 8.75, 10];
const sum = prices.reduce((total, price) => total + price, 0);
console.log(sum);
console.log(`Average: $${(sum / prices.length).toFixed(2)}`);
```

**What the code does**

- **Lines 1-3**: Three quantities. The callback adds each one to the total, and the zero after the comma is where the total starts.
- **Lines 5-6**: The same callback shape on the six prices.
- **Line 7**: Divide the sum by the number of prices for the average.
- **Output**: Six, which is two plus one plus three. Then the price of all six books, and the average.

**Output**

```text
6
67.48
Average: $11.25
```

Now sorting. Watch the numbers: the first call has no compare function, the second has one.

```javascript
// sort.js
const stock = [10, 9, 100];
console.log(stock.toSorted());
console.log(stock.toSorted((a, b) => a - b));
console.log(stock);

const titles = ["Moby-Dick", "Dune", "Frankenstein"];
titles.sort();
console.log(titles);
```

**What the code does**

- **Lines 1-2**: toSorted with no callback compares the numbers as text.
- **Line 3**: The compare function gets two items. A negative result puts a first, a positive result puts b first, so a minus b sorts from small to large.
- **Line 4**: toSorted worked on a copy, so stock is unchanged.
- **Lines 6-8**: Plain sort is right for text. It also rearranges the titles array itself.
- **Output**: Line one is the trap: ten, one hundred, nine. Line two is the correct order. Line three is the original, untouched. The last line shows titles was changed in place.

**Output**

```text
[ 10, 100, 9 ]
[ 9, 10, 100 ]
[ 10, 9, 100 ]
[ 'Dune', 'Frankenstein', 'Moby-Dick' ]
```

The last example puts a chain on a page. The page has one empty paragraph with an id.

```html
<!-- deals.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <script src="deals.js" defer></script>
  </head>
  <body>
    <h2>Under twelve dollars</h2>
    <p id="deals"></p>
  </body>
</html>
```

**What the code does**

- **Line 5**: The script, loaded with defer.
- **Lines 8-9**: A heading and an empty paragraph for the script to fill.

The script filters, sorts, maps, and joins, one method per line. `join` glues the items of an array into one string with the text you give it in between.

```javascript
// deals.js
const prices = [12.99, 14.5, 9.99, 11.25, 8.75, 10];

const deals = prices
  .filter((price) => price < 12)
  .toSorted((a, b) => a - b)
  .map((price) => `$${price.toFixed(2)}`)
  .join(", ");

console.log(deals);
document.querySelector("#deals").textContent = deals;
```

**What the code does**

- **Lines 3-4**: Start from all prices and keep the ones under twelve.
- **Line 5**: Sort what is left, small to large, on a copy.
- **Line 6**: Turn each number into a label.
- **Line 7**: Join the labels into one string with a comma and a space between them.
- **Lines 9-10**: Log the string, then put it into the paragraph.

Four prices passed the filter, and they appear in order with two decimals, on the page and in the console.

![The result of the chain, as text on the page.](figures/fig-04.jpg)

*The result of the chain, as text on the page.*

## Try it yourself

Create `scores.js` with the array `[72, 95, 58, 88, 100, 64]`. Print the scores of 70 or more, the first score under 60, whether every score is at least 50, and the average. Then print the scores from highest to lowest and check that the original array is unchanged.

## Common mistakes

- Forgetting to return from the callback. With curly braces around the arrow function's body you need the word `return`; without it `map` gives back an array of `undefined`.
- Sorting numbers with plain `sort()`. It compares them as text, so 100 lands before 9. Pass `(a, b) => a - b`.
- Using `map` when nothing is collected. If you only want to do something for each item, such as logging it, a `for...of` loop says that more honestly.

## What's next

- `map` changes every item, `filter` keeps some, `find` returns one, `some` and `every` answer yes or no, and `reduce` produces a single value.
- None of those change the original array. `sort` does, so reach for `toSorted` or a compare function with care.
- Methods that return arrays can be chained, one step per line.

Titles in one array and prices in another only stay matched while nobody reorders either of them. The next lesson fixes that by keeping everything about one book together in an object, and looks at two relatives, `Map` and `Set`.

---

The code from this lesson is in this folder: [`checks.js`](checks.js), [`deals.html`](deals.html), [`deals.js`](deals.js), [`filter.js`](filter.js), [`map.js`](map.js), [`sort.js`](sort.js), [`total.js`](total.js).

← [Arrays](../../4-javascript/61-arrays) · [Contents](../../README.md) · [Objects, maps, and sets](../../4-javascript/63-objects-maps-and-sets) →
