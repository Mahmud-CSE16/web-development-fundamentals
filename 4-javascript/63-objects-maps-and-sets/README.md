# Objects, maps, and sets

Lesson 63 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/63-objects-maps-and-sets)

[![Watch the video: Objects, maps, and sets](figures/video.jpg)](https://www.youtube.com/watch?v=j8iNjvmgyGs)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=j8iNjvmgyGs)** · 14 min · available from 13 February 2027, 12:00 UTC

> In this lesson you'll group related values in an object, and use Map and Set when an object is the wrong fit.

## What you'll learn

- Group related values in an object and read them with dot and bracket notation
- Add, change, and delete properties, and give an object a method
- Work with an array of objects, the shape most real data has
- Explain why two names can point at the same object
- Choose a `Map` for a lookup table and a `Set` for unique values

## Concept

An array keeps values in order and finds them by position. An `object` keeps values under names. Each name and its value is one `property`: the name is the `key`, and what it holds is the value. An object is like the index card a library keeps for one book, with a labeled line for each fact.

| Key      | Value             |
|----------|-------------------|
| `title`  | `"Dune"`          |
| `author` | `"Frank Herbert"` |
| `price`  | `12.99`           |

There are two ways to read a property. Dot notation is the everyday one. Bracket notation takes a string, so it also works when the key is stored in a variable or is not a plain word.

| You write       | Use it when                           |
|-----------------|---------------------------------------|
| `book.title`    | You know the key as you type          |
| `book["title"]` | The key has a space or a dash         |
| `book[key]`     | The key is held in a variable         |

A property can hold any value, and that includes a function. A function stored on an object is called a `method`. Inside a method, the word `this` means the object the method was called on, so the method can read the object's other properties. The lesson on classes returns to `this` in detail.

```mermaid
flowchart LR
  A["book.label()"] --> B[The method runs]
  B --> C["this is book"]
  C --> D(["this.title is 'Dune'"])
```

*Inside a method, this is the object before the dot.*

Real data is almost always an array of objects: a list of books, each with the same keys. Every array method from the previous lesson works on it, and the callback receives one whole object at a time, so a title can never be separated from its price.

```mermaid
flowchart TD
  A[books] --> B["books[0]"]
  A --> C["books[1]"]
  B --> D["title: 'Dune'"]
  B --> E["price: 12.99"]
  C --> F["title: 'War and Peace'"]
  C --> G["price: 14.5"]
```

*An array of objects: position first, then key.*

A variable does not contain an object. It holds a `reference`, which is a pointer to where the object lives, like a slip of paper with a shelf number. Assigning the variable to a second name copies the slip, not the book, so a change made through one name shows up through the other.

```mermaid
flowchart LR
  A[book] --> C(["{ title: 'Dune', price: 12.99 }"])
  B[sameBook] --> C
```

*Two names, one object.*

A `Map` is a lookup table made for keys that come and go. It has methods to add, read, and remove an entry, it knows its own size, and its keys can be any value, not only strings. Reach for a `Map` when the keys are data, such as book ids, and for an object when the keys are fixed words you type into the code.

| Question             | Object                | `Map`                     |
|----------------------|-----------------------|---------------------------|
| Keys                 | Strings               | Any value                 |
| How many entries     | Count the keys        | `size`                    |
| Read an entry        | `book.title`          | `get(key)`                |
| Best for             | One thing, fixed keys | A lookup table that changes |

A `Set` is a collection in which every value appears once. Adding a value that is already there does nothing. That makes it the quickest way to remove duplicates from a list and to ask whether a value is present.

```mermaid
flowchart LR
  A["'Classic', 'Classic', 'Horror'"] -->|new Set| B(["'Classic', 'Horror'"])
```

*A set keeps one of each value.*

## Code

An object literal is a pair of curly braces with `key: value` pairs inside, separated by commas. This file creates one book, reads it both ways, and asks for a key that does not exist.

```javascript
// book.js
const book = {
  title: "Dune",
  author: "Frank Herbert",
  price: 12.99,
};

console.log(book.title);
console.log(book["author"]);

const key = "price";
console.log(book[key]);
console.log(book.pages);
```

**What the code does**

- **Lines 1-5**: One object with three properties. The comma after the last one is allowed and makes adding a line easier.
- **Line 7**: Dot notation: the object, a dot, the key.
- **Line 8**: Bracket notation with the key as a string.
- **Lines 10-11**: The key sits in a variable, so brackets are the only way to use it.
- **Line 12**: A key the object does not have.
- **Output**: The title, the author, the price, and then undefined. Asking for a missing property is not an error; it gives undefined.

**Output**

```text
Dune
Frank Herbert
12.99
undefined
```

Objects can change after they are created. Assigning to a property changes it, or creates it if it was not there, and `delete` removes one. This works on a `const` object, because `const` stops the name from being pointed at a different object, not the object from changing.

```javascript
// change.js
const book = { title: "Dune", price: 12.99 };

book.price = 10.99;
book.genre = "Science fiction";
delete book.title;

console.log(book);
console.log(Object.keys(book));
console.log("price" in book, "title" in book);
```

**What the code does**

- **Line 1**: A short object can sit on one line.
- **Line 3**: Change a property that exists.
- **Line 4**: Assign to a property that does not exist, and it is created.
- **Line 5**: Remove a property.
- **Line 7**: Logging an object prints all of it.
- **Line 8**: Object.keys gives the keys back as an array.
- **Line 9**: The in operator asks whether a key is present.
- **Output**: The object now has a new price and a genre, and no title. Then its two keys as an array, and true and false for the two questions.

**Output**

```text
{ price: 10.99, genre: 'Science fiction' }
[ 'price', 'genre' ]
true false
```

A method is written like a function without the `function` keyword. This one builds a label from the object's own properties, reached through `this`.

```javascript
// method.js
const book = {
  title: "Dune",
  price: 12.99,
  label() {
    return `${this.title}: $${this.price.toFixed(2)}`;
  },
};

console.log(book.label());
book.price = 10;
console.log(book.label());
```

**What the code does**

- **Lines 1-3**: Two ordinary properties.
- **Lines 4-6**: A method named label. Inside it, this is the book, so this.title is the book's title.
- **Line 9**: Call it with the object, a dot, the name, and parentheses.
- **Lines 10-11**: Change the price and call it again.
- **Output**: The second label shows the new price. The method reads the property each time it runs.

**Output**

```text
Dune: $12.99
Dune: $10.00
```

Now the catalog as an array of objects. The array methods you know take one book at a time, and reach into it with a dot.

```javascript
// catalog.js
const books = [
  { title: "Dune", price: 12.99, genre: "Science fiction" },
  { title: "War and Peace", price: 14.5, genre: "Classic" },
  { title: "Pride and Prejudice", price: 9.99, genre: "Classic" },
  { title: "Moby-Dick", price: 11.25, genre: "Adventure" },
  { title: "Frankenstein", price: 8.75, genre: "Horror" },
  { title: "The Odyssey", price: 10, genre: "Poetry" },
];

console.log(books[3].title);
console.log(books.filter((book) => book.genre === "Classic").map((book) => book.title));
console.log(books.find((book) => book.price < 9));

const cheapest = books.toSorted((a, b) => a.price - b.price);
console.log(cheapest[0].title, cheapest[0].price);
```

**What the code does**

- **Lines 1-8**: Six objects with the same three keys, inside one array.
- **Line 10**: Position first, then key: the fourth book's title.
- **Line 11**: Keep the classics, then map each one to its title.
- **Line 12**: find gives back the whole object.
- **Lines 14-15**: Sort by price. The compare function receives two books and subtracts their prices.
- **Output**: Moby-Dick. The two classics. The Frankenstein object, complete. And after sorting, Frankenstein is first and still has its own price, because title and price travel together.

**Output**

```text
Moby-Dick
[ 'War and Peace', 'Pride and Prejudice' ]
{ title: 'Frankenstein', price: 8.75, genre: 'Horror' }
Frankenstein 8.75
```

References next. Two names are given the same object, and one fresh object is made with the same contents.

```javascript
// reference.js
const book = { title: "Dune", price: 12.99 };
const sameBook = book;
const otherBook = { title: "Dune", price: 12.99 };

sameBook.price = 5;

console.log(book.price);
console.log(otherBook.price);
console.log(book === sameBook);
console.log(book === otherBook);
```

**What the code does**

- **Lines 1-2**: sameBook is not a copy. Both names hold a reference to one object.
- **Line 3**: A second object that happens to hold equal values.
- **Line 5**: Change the price through the second name.
- **Lines 7-8**: Read the price through the first name, then from the separate object.
- **Lines 9-10**: For objects, three equals signs ask whether both sides are the same object, not whether they look alike.
- **Output**: Five: the change made through sameBook is visible through book. The separate object kept 12.99. Then true for the two names of one object, and false for two objects with the same contents.

**Output**

```text
5
12.99
true
false
```

A `Map` for stock counts, keyed by book id. The methods are `set`, `get`, `has`, and `delete`, and `size` is a property.

```javascript
// stock.js
const stock = new Map();
stock.set("dune", 4);
stock.set("moby-dick", 0);
stock.set("frankenstein", 7);

console.log(stock.get("dune"));
console.log(stock.has("emma"), stock.get("emma"));

stock.set("dune", stock.get("dune") - 1);
stock.delete("moby-dick");
console.log(stock.size);

for (const id of stock.keys()) {
  console.log(id, stock.get(id));
}
```

**What the code does**

- **Lines 1-4**: Create an empty map and add three entries, each a key and a value.
- **Line 6**: get reads the value for a key.
- **Line 7**: has answers true or false, and get on a missing key gives undefined.
- **Line 9**: Setting a key that exists replaces its value: one copy of Dune was sold.
- **Lines 10-11**: Remove an entry, then ask how many are left.
- **Lines 13-15**: keys gives every key in the order it was added.
- **Output**: Four copies of Dune. False and undefined for a book that was never added. Two entries after the delete, listed in the order they went in, with Dune down to three.

**Output**

```text
4
false undefined
2
dune 3
frankenstein 7
```

A `Set` built from an array drops the duplicates. `Array.from` turns it back into an array when you need array methods again.

```javascript
// genres.js
const genres = ["Science fiction", "Classic", "Classic", "Adventure", "Horror", "Poetry"];
const unique = new Set(genres);

console.log(genres.length, unique.size);
console.log(unique.has("Horror"));

unique.add("Classic");
unique.add("Travel");
console.log(unique.size);
console.log(Array.from(unique).toSorted().join(", "));
```

**What the code does**

- **Lines 1-2**: Six genres, one of them twice, handed to a new set.
- **Line 4**: The array's length beside the set's size.
- **Line 5**: has is the set's membership question.
- **Lines 7-8**: Add a value that is already present, then a new one.
- **Lines 9-10**: The size, then the set turned into an array, sorted, and joined into one line.
- **Output**: Six and five: the second Classic was dropped. True for Horror. Six after the two adds, because only Travel was new. Then the six unique genres in alphabetical order.

**Output**

```text
6 5
true
6
Adventure, Classic, Horror, Poetry, Science fiction, Travel
```

On a page, an object is what fills a card. This page has an empty book card: a heading and two paragraphs, each with an id.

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
      <p id="author"></p>
      <p id="price"></p>
    </article>
  </body>
</html>
```

**What the code does**

- **Line 5**: The script, loaded with defer.
- **Lines 8-12**: The card: an article with an empty heading and two empty paragraphs.

The script holds one book object and copies three of its properties into the three elements.

```javascript
// card.js
const book = {
  title: "Dune",
  author: "Frank Herbert",
  price: 12.99,
};

console.log(Object.keys(book));
document.querySelector("#title").textContent = book.title;
document.querySelector("#author").textContent = `by ${book.author}`;
document.querySelector("#price").textContent = `$${book.price.toFixed(2)}`;
```

**What the code does**

- **Lines 1-5**: The data for the card, in one object.
- **Line 7**: Log the object's keys.
- **Lines 8-10**: Each line reads one property and puts it into the element with the matching id.

The card shows the object's three values, and the console lists its keys. Swap the object for another book and the same three lines fill the card again.

![One object, shown as a book card.](figures/fig-05.jpg)

*One object, shown as a book card.*

## Try it yourself

Create `me.js` with an object that describes you: `name`, `city`, and `skills`, an array of strings. Add a method `intro()` that returns one sentence using all three. Then make a `Set` from `["HTML", "CSS", "HTML", "JavaScript", "CSS"]` and print its size.

## Common mistakes

- Writing `book.key` when `key` is a variable. Dot notation looks for a property literally named `key`. Use `book[key]`.
- Expecting `const copy = book` to make a copy. Both names point at the same object, so changing one changes the other.
- Comparing two objects with `===` to see whether they hold the same values. It only says whether they are the same object.

## What's next

- An object groups related values under keys; read them with a dot, or with brackets when the key is in a variable.
- A variable holds a reference to an object, so assigning it to another name does not copy it.
- Use a `Map` for a lookup table whose keys are data, and a `Set` when each value should appear once.

Reading `book.title`, `book.author`, and `book.price` one line at a time gets repetitive, and copying an object safely needs more than an equals sign. The next lesson covers destructuring, which unpacks several values in one statement, and spread, which copies and merges.

---

The code from this lesson is in this folder: [`book.js`](book.js), [`card.html`](card.html), [`card.js`](card.js), [`catalog.js`](catalog.js), [`change.js`](change.js), [`genres.js`](genres.js), [`method.js`](method.js), [`reference.js`](reference.js), [`stock.js`](stock.js).

← [Array methods](../../4-javascript/62-array-methods) · [Contents](../../README.md) · [Destructuring and spread](../../4-javascript/64-destructuring-and-spread) →
