# Destructuring and spread

Lesson 64 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/64-destructuring-and-spread)

[![Watch the video: Destructuring and spread](figures/video.jpg)](https://www.youtube.com/watch?v=hSWLoxMwjS4)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=hSWLoxMwjS4)** · 15 min · available from 14 February 2027, 00:00 UTC

> In this lesson you'll unpack values from arrays and objects, copy and merge them with spread, and read missing data safely.

## What you'll learn

- Unpack several values from an object or an array in one statement
- Rename a value and give it a default while unpacking
- Copy and merge arrays and objects with the spread syntax
- Collect leftover values with rest
- Read data that may be missing with `?.` and `??`

## Concept

`Destructuring` unpacks values from an object or an array into variables in a single statement. The left side of the equals sign is a pattern shaped like the value on the right, and each name in the pattern receives the matching piece. It is like unpacking a labeled box: one move, and every item is on the table with its name.

| Way             | What you write                                  |
|-----------------|-------------------------------------------------|
| The long way    | `const title = book.title;` then again for `price` |
| Destructuring   | `const { title, price } = book;`                |

The two kinds match in different ways. An object pattern uses curly braces and matches by key, so the order you write the names in does not matter. An array pattern uses square brackets and matches by position, so the order is everything and the names are yours to choose.

| Pattern             | Written with    | Matches by |
|---------------------|-----------------|------------|
| `{ title, price }`  | Curly braces    | Key        |
| `[first, second]`   | Square brackets | Position   |

An object pattern can do two more things while it unpacks. A colon gives the value a different variable name, and an equals sign supplies a default that is used when the property is missing.

| You write          | Variable created | If the key is missing |
|--------------------|------------------|-----------------------|
| `{ title }`        | `title`          | `undefined`           |
| `{ title: name }`  | `name`           | `undefined`           |
| `{ pages = 0 }`    | `pages`          | `0`                   |

A pattern can also stand in a function's parameter list. The function then receives one object and unpacks the keys it needs right there. The caller passes named values instead of remembering an order, which is why functions that take several options are usually written this way.

```mermaid
flowchart LR
  A["label(book)"] --> B["function label({ title, price })"]
  B --> C[title]
  B --> D[price]
```

*The parameter is a pattern, so the object is unpacked on the way in.*

`Spread` is three dots in front of an array or an object. It pours the items out into the place where it is written: inside square brackets to build a new array, or inside curly braces to build a new object. That is how you make a real copy, the thing an equals sign could not do in the previous lesson.

```mermaid
flowchart LR
  A["classics: 2 titles"] --> C(["[...classics, ...modern]"])
  B["modern: 1 title"] --> C
  C --> D["A new array: 3 titles"]
```

*Spread pours two arrays into one new array.*

With objects, spread copies every property, and you can write more properties after it. When a key appears twice, the last one written wins. So "a copy of this book, with a different price" is one short line, and the original stays as it was.

```mermaid
flowchart LR
  A["book: price 12.99"] --> B["{ ...book, price: 9.99 }"]
  B --> C(["A new object: price 9.99"])
  A --> D(["book is unchanged"])
```

*Copy first, then override. The last key wins.*

The same three dots do the opposite job when they appear in a pattern or a parameter list. There they are called `rest`: they gather everything that was not unpacked by name into one new array or object.

| Three dots appear             | Name   | What they do              |
|-------------------------------|--------|---------------------------|
| In a value being built        | Spread | Pour the items out        |
| In a pattern or parameters    | Rest   | Gather the leftovers      |

Real data has gaps: a book without a rating, a visitor without a saved name. Reading a property of something that is `undefined` stops the program with an error. `?.`, optional chaining, stops reading and gives `undefined` instead. `??`, the nullish operator, supplies a fallback when the left side is `null` or `undefined`, and only then.

| Expression               | When the left side is missing | Otherwise         |
|--------------------------|-------------------------------|-------------------|
| `book.rating?.stars`     | `undefined`, no error         | The stars         |
| `stars ?? "No ratings"`  | `"No ratings"`                | The value of `stars` |

## Code

Object destructuring first. The pattern names three keys, renames one, and asks for a key the book does not have, once with a default and once without.

```javascript
// unpack.js
const book = { title: "Dune", author: "Frank Herbert", price: 12.99 };

const { title, price } = book;
console.log(title, price);

const { author: writer, pages = 0, genre } = book;
console.log(writer, pages, genre);
```

**What the code does**

- **Line 1**: One book with three properties.
- **Lines 3-4**: Two variables, title and price, created from the keys with the same names.
- **Line 6**: author is unpacked into a variable named writer. pages has a default. genre has none.
- **Line 7**: Print all three.
- **Output**: Dune and its price. Then the author under its new name, zero from the default, and undefined for the key with no default.

**Output**

```text
Dune 12.99
Frank Herbert 0 undefined
```

Array destructuring matches by position. A comma with nothing before it skips an item, and a pattern on the left with an array on the right swaps two variables without a third.

```javascript
// positions.js
const titles = ["Dune", "War and Peace", "Pride and Prejudice"];

const [first, second] = titles;
console.log(first, second);

const [, , third] = titles;
console.log(third);

let cheap = "Frankenstein";
let pricey = "War and Peace";
[cheap, pricey] = [pricey, cheap];
console.log(cheap, pricey);

const book = { title: "Dune", price: 12.99 };
for (const [key, value] of Object.entries(book)) {
  console.log(key, value);
}
```

**What the code does**

- **Line 1**: Three titles.
- **Lines 3-4**: The first two items, under names chosen here.
- **Lines 6-7**: Two commas skip two positions, so third gets item two.
- **Lines 9-12**: A swap. The right side builds a small array, and the pattern unpacks it into the two variables in the other order.
- **Lines 14-17**: Object.entries gives an array of pairs, each a key and its value. The loop unpacks every pair as it goes.
- **Output**: The first two titles, the third title, the two names swapped, and then each key of the book beside its value.

**Output**

```text
Dune War and Peace
Pride and Prejudice
War and Peace Frankenstein
title Dune
price 12.99
```

A pattern in the parameter list. `label` takes one object and unpacks two keys, with a default for a third. The same pattern works in an arrow function passed to `map`.

```javascript
// params.js
function label({ title, price, currency = "$" }) {
  return `${title}: ${currency}${price.toFixed(2)}`;
}

const books = [
  { title: "Dune", price: 12.99 },
  { price: 8.75, title: "Frankenstein", genre: "Horror" },
];

console.log(label(books[0]));
console.log(label(books[1]));
console.log(books.map(({ title }) => title.toUpperCase()));
```

**What the code does**

- **Lines 1-3**: The curly braces in the parentheses are a pattern. The function body uses title, price, and currency as plain variables.
- **Lines 5-8**: Two books. The second lists its keys in another order and has an extra one.
- **Lines 10-11**: Pass a whole book. Key order and extra keys make no difference.
- **Line 12**: An arrow function whose parameter is a pattern needs parentheses around the braces.
- **Output**: Two labels with the default dollar sign, then the titles in capitals.

**Output**

```text
Dune: $12.99
Frankenstein: $8.75
[ 'DUNE', 'FRANKENSTEIN' ]
```

Spread with arrays. Three dots inside square brackets pour an array's items into a new array, and inside a function call they pass the items as separate arguments.

```javascript
// spread.js
const classics = ["War and Peace", "Pride and Prejudice"];
const modern = ["Dune"];

const all = [...classics, ...modern, "Moby-Dick"];
console.log(all);

const copy = [...classics];
copy.push("Emma");
console.log(copy.length, classics.length);

const prices = [12.99, 14.5, 9.99];
console.log(Math.max(...prices));
```

**What the code does**

- **Lines 1-2**: Two arrays.
- **Lines 4-5**: One new array: every classic, every modern title, and one more item.
- **Lines 7-9**: A copy. Pushing onto the copy does not touch the original.
- **Lines 11-12**: Math.max wants separate numbers, not an array. Spread hands it the three prices one by one.
- **Output**: Four titles in one array. Then three and two: the copy grew and the original did not. Then the highest price.

**Output**

```text
[ 'War and Peace', 'Pride and Prejudice', 'Dune', 'Moby-Dick' ]
3 2
14.5
```

Spread with objects. The copy gets every property of the original, and anything written after the spread replaces the copied value.

```javascript
// objects.js
const book = { title: "Dune", price: 12.99 };

const onSale = { ...book, price: 9.99, sale: true };
console.log(onSale);
console.log(book);
console.log(onSale === book);

const defaults = { theme: "light", fontSize: 16 };
const saved = { theme: "dark" };
console.log({ ...defaults, ...saved });
```

**What the code does**

- **Line 1**: The original.
- **Line 3**: A new object: all of book, then a new price that overrides the copied one, then one extra key.
- **Lines 4-6**: Print the copy, the original, and whether they are the same object.
- **Lines 8-10**: Two objects merged. Both have theme, and saved comes last, so its value wins.
- **Output**: The sale copy has the new price. The original still says 12.99. False, they are two objects. The merged settings take the theme from saved and the font size from defaults.

**Output**

```text
{ title: 'Dune', price: 9.99, sale: true }
{ title: 'Dune', price: 12.99 }
false
{ theme: 'dark', fontSize: 16 }
```

Rest gathers what is left. In an array pattern it collects the remaining items, in an object pattern the remaining properties, and in a parameter list every remaining argument.

```javascript
// rest.js
const titles = ["Dune", "War and Peace", "Pride and Prejudice", "Moby-Dick"];
const [featured, ...others] = titles;
console.log(featured);
console.log(others);

const book = { title: "Dune", price: 12.99, genre: "Science fiction" };
const { price, ...details } = book;
console.log(details);

function total(...amounts) {
  return amounts.reduce((sum, amount) => sum + amount, 0);
}
console.log(total(5, 10, 20));
```

**What the code does**

- **Lines 1-2**: The first title by name, the rest in a new array.
- **Lines 3-4**: Print both.
- **Lines 6-8**: The price by name, every other property in a new object.
- **Lines 10-13**: A function that accepts any number of arguments. Inside it, amounts is a real array, so reduce works on it.
- **Output**: Dune alone. The other three titles as an array. The book without its price. And thirty-five, the sum of three arguments.

**Output**

```text
Dune
[ 'War and Peace', 'Pride and Prejudice', 'Moby-Dick' ]
{ title: 'Dune', genre: 'Science fiction' }
35
```

Missing data. The first book has a rating object and the second has none. One book has a stock of zero, which is a real value and must not be replaced.

```javascript
// safe.js
const dune = { title: "Dune", rating: { stars: 5 }, stock: 0 };
const emma = { title: "Emma" };

console.log(dune.rating?.stars);
console.log(emma.rating?.stars);
console.log(emma.rating?.stars ?? "No ratings yet");

console.log(dune.stock ?? "unknown");
console.log(dune.stock || "unknown");
console.log(emma.stock ?? "unknown");
```

**What the code does**

- **Lines 1-2**: Two books with different keys.
- **Line 4**: The rating exists, so the question mark changes nothing.
- **Line 5**: The rating is undefined. Without the question mark this line would stop the program with a TypeError.
- **Line 6**: The same read, with a fallback after two question marks.
- **Lines 8-9**: Stock is zero. Two question marks keep it, because zero is not missing. Two bars replace it, because zero is falsy.
- **Line 10**: Stock is truly missing here.
- **Output**: Five. Undefined. The fallback text. Then zero kept, zero wrongly replaced by the word unknown, and unknown where the stock really is missing.

**Output**

```text
5
undefined
No ratings yet
0
unknown
unknown
```

On a page, these tools make a card that survives incomplete data. The page has one empty card.

```html
<!-- card.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <script src="card.js" defer></script>
  </head>
  <body>
    <article class="book">
      <h2 id="title"></h2>
      <p id="price"></p>
      <p id="rating"></p>
    </article>
  </body>
</html>
```

**What the code does**

- **Line 5**: The script, loaded with defer.
- **Lines 8-12**: The card: a heading and two paragraphs, all empty.

The script has a function that fills the card from any book object. Its parameter pattern unpacks what it needs, and the rating line reads through a key that may not be there.

```javascript
// card.js
function show({ title, price, rating }) {
  document.querySelector("#title").textContent = title;
  document.querySelector("#price").textContent = `$${price.toFixed(2)}`;
  document.querySelector("#rating").textContent = `Rating: ${rating?.stars ?? "none yet"}`;
  console.log(title, rating?.stars);
}

const dune = { title: "Dune", price: 12.99, rating: { stars: 5 } };
show(dune);
```

**What the code does**

- **Line 1**: The parameter is a pattern: three keys unpacked from whatever book is passed in.
- **Lines 2-3**: Title and price go into their elements.
- **Line 4**: The stars if there is a rating, and the words none yet if there is not.
- **Line 5**: Log what was read.
- **Lines 8-9**: A complete book, passed to the function.

With complete data the card shows the title, the price, and five stars.

![A book with a rating.](figures/fig-04.jpg)

*A book with a rating.*

Now the last two lines change. The book is a copy of Dune made with spread, with a new title and price and no rating at all.

```javascript
// card.js
function show({ title, price, rating }) {
  document.querySelector("#title").textContent = title;
  document.querySelector("#price").textContent = `$${price.toFixed(2)}`;
  document.querySelector("#rating").textContent = `Rating: ${rating?.stars ?? "none yet"}`;
  console.log(title, rating?.stars);
}

const dune = { title: "Dune", price: 12.99, rating: { stars: 5 } };
const emma = { ...dune, title: "Emma", price: 7.5, rating: undefined };
show(emma);
```

**What the code does**

- **Lines 1-6**: The function is unchanged.
- **Line 9**: A copy of dune with three keys overridden. The rating is set to undefined.
- **Line 10**: Show the new book.

The card did not break. The rating line fell back to its default text, and the console shows `undefined` for the stars.

![A book with no rating. The fallback text appears instead of an error.](figures/fig-05.jpg)

*A book with no rating. The fallback text appears instead of an error.*

## Try it yourself

Create `profile.js` with `const user = { name: "Alex", city: "Lisbon" }`. Unpack `name` and `city` in one statement, with a default of `"en"` for a missing `language`. Make a copy of `user` with the city changed to `"Porto"` and confirm the original still says Lisbon. Then print `user.address?.street ?? "No address"`.

## Common mistakes

- Using curly braces to unpack an array, or square brackets to unpack an object. Braces match keys and brackets match positions; mixing them gives `undefined` or an error.
- Expecting spread to copy everything inside. It copies one level. An array or object nested inside is still shared between the original and the copy.
- Using `||` for a default when zero or an empty string is a valid value. `||` replaces every falsy value; `??` replaces only `null` and `undefined`.

## What's next

- Destructuring unpacks by key with curly braces and by position with square brackets, with optional renames and defaults.
- Three dots pour items out when building a value, and gather leftovers in a pattern or a parameter list.
- `?.` reads through something that may be missing, and `??` supplies a fallback for `null` and `undefined` only.

For several lessons one line has been used without explanation: `document.querySelector`, followed by `textContent`. The next lesson opens it up. It introduces the DOM, the browser's model of the page as a tree of objects, and shows how to find, walk, and change the elements in it.

---

The code from this lesson is in this folder: [`card.html`](card.html), [`card.js`](card.js), [`objects.js`](objects.js), [`params.js`](params.js), [`positions.js`](positions.js), [`rest.js`](rest.js), [`safe.js`](safe.js), [`spread.js`](spread.js), [`unpack.js`](unpack.js).

← [Objects, maps, and sets](../../4-javascript/63-objects-maps-and-sets) · [Contents](../../README.md) · [The DOM](../../4-javascript/65-the-dom) →
