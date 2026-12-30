# Error handling

Lesson 72 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/72-error-handling)

[![Watch the video: Error handling](figures/video.jpg)](https://www.youtube.com/watch?v=sowhlIPdoOM)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=sowhlIPdoOM)** · 14 min · available from 18 February 2027, 00:00 UTC

> In this lesson you'll catch errors with try and catch, throw your own, and read an error message in the console.

## What you'll learn

- Read an error message: where it happened, its name, and what it says
- Catch an error with `try` and `catch` so the rest of the program keeps running
- Run cleanup code with `finally`, whether or not something failed
- Throw your own errors with `throw`, including a custom error class
- Show a helpful message on the page when part of it fails

## Concept

An `error` is how JavaScript says "I cannot carry out this instruction". Think of a recipe that calls for eggs when there are none: you stop cooking, because guessing would ruin the dish. JavaScript does the same. It stops at the failing line, and nothing after that line runs. Developers say the line `throws` an error.

```mermaid
flowchart LR
  A[Line 1 runs] --> B[Line 2 fails]
  B --> C([Error is thrown])
  C --> D[Program stops]
  B -.->|never reached| E[Line 3]
```

*One failing line ends the whole program, unless you catch the error.*

An error is an object, like the objects you have built yourself. It has a `name` that says what kind of problem this is, and a `message` that describes it in a sentence. JavaScript has a few built-in kinds, and you will meet the first two every week.

| Name             | What went wrong                           |
|------------------|-------------------------------------------|
| `ReferenceError` | You used a name that does not exist       |
| `TypeError`      | A value is the wrong kind for the job     |
| `SyntaxError`    | The text could not be read as code        |
| `RangeError`     | A number is outside what is allowed       |

Stopping the whole program is often too harsh. If one book in a list of six has bad data, you still want to show the other five. A `try` block says "attempt this", and the `catch` block after it says "and if any line in there throws, come here instead". After the `catch`, the program carries on as normal.

```mermaid
flowchart TD
  A[try block starts] --> B{Error thrown?}
  B -- no --> C[Rest of try runs]
  B -- yes --> D[Jump to catch]
  C --> E([Code after continues])
  D --> E
```

*With try and catch, an error changes the route. It does not end the program.*

Some steps must happen whether the work succeeded or failed: hiding a "Loading" message, closing a file, switching a button back on. Those go in a `finally` block. It runs after the `try` when all went well, and after the `catch` when it did not.

```mermaid
flowchart LR
  A[try] -->|no error| C[finally]
  A -->|error| B[catch]
  B --> C
  C --> D([Carry on])
```

*Both routes pass through finally.*

You can raise errors yourself with `throw`. This is how a function refuses bad input instead of returning a wrong answer. A thrown error leaves the function at once and travels to whoever called it, then to that function's caller, and so on, until it meets a `catch`. If it never meets one, the program stops.

```mermaid
flowchart LR
  A[totalPrice throws] --> B[printReceipt has no catch]
  B --> C{Caller has a catch?}
  C -- yes --> D([Handled there])
  C -- no --> E([Program stops])
```

*An error travels up through the callers until something catches it.*

A `catch` receives every error from its `try`, the ones you expected and the bugs you did not. To tell them apart, give your own errors their own class by extending the built-in `Error` class. Then `instanceof` answers the question "is this the kind I planned for?".

```mermaid
flowchart TD
  A[catch receives an error] --> B{instanceof OutOfStockError?}
  B -- yes --> C([Tell the customer])
  B -- no --> D([A bug: report it])
```

*A custom error class lets the catch block sort expected problems from bugs.*

## Code

Start with an error nobody catches. The shop has two books, and the code looks for a third one that is not in the list. `find` returns `undefined` when nothing matches, and line eight asks `undefined` for its price. The report JavaScript prints looks alarming, and it is the most useful text you will get all day.

```javascript
// crash.js
const books = [
  { id: "dune", title: "Dune", price: 12.99 },
  { id: "frankenstein", title: "Frankenstein", price: 8.75 },
];

const book = books.find((item) => item.id === "emma");
console.log("Looking up the price");
console.log(book.price);
console.log("Done");
```

**What the code does**

- **Lines 1-4**: Two books, each an object with an id, a title and a price.
- **Line 6**: Look for a book whose id is emma. There is none, so find hands back undefined.
- **Line 7**: This line runs and prints.
- **Line 8**: This line asks undefined for a property called price. That is impossible, so it throws.
- **Line 9**: This line is never reached.
- **Output**: Read it from the top. Looking up the price was printed, so line seven ran. Then the report: the file and line eight, the line of code with a pointer under the word price, and the name and message, TypeError, cannot read properties of undefined, reading price. The lines that start with at are the stack. The word Done is nowhere.

**Output**

```text
Looking up the price
crash.js:8
console.log(book.price);
                 ^

TypeError: Cannot read properties of undefined (reading 'price')
    at Object.<anonymous> (crash.js:8:18)
    at Module._compile (node:internal/modules/cjs/loader:1968:14)
    at Object..js (node:internal/modules/cjs/loader:2108:10)
    at Module.load (node:internal/modules/cjs/loader:1690:32)
    at Module._load (node:internal/modules/cjs/loader:1480:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:171:5)
    at node:internal/main/run_main_module:33:47

Node.js v26.13.1
```

The same lookup, wrapped in `try` and `catch`. The parameter in the parentheses after `catch` is the error object, so the code can print its `name` and `message` itself.

```javascript
// catch.js
const books = [
  { id: "dune", title: "Dune", price: 12.99 },
  { id: "frankenstein", title: "Frankenstein", price: 8.75 },
];

const book = books.find((item) => item.id === "emma");

try {
  console.log("Looking up the price");
  console.log(book.price);
  console.log("Price printed");
} catch (error) {
  console.log("Something went wrong");
  console.log("name:", error.name);
  console.log("message:", error.message);
}

console.log("Done");
```

**What the code does**

- **Lines 1-6**: The same two books and the same failed search as before.
- **Lines 8-10**: The try block. Line ten is the one that throws.
- **Line 11**: Still inside try, and after the failing line, so it is skipped.
- **Lines 12-16**: The catch block. The error object arrives in the parameter named error, and the code prints its name and its message.
- **Line 18**: Outside both blocks. This is the line that never ran last time.
- **Output**: Four lines came from inside the two blocks, and Price printed is missing because the jump to catch skipped it. The last line is Done. The program survived.

**Output**

```text
Looking up the price
Something went wrong
name: TypeError
message: Cannot read properties of undefined (reading 'price')
Done
```

Now `finally`. This function prints a title in capital letters, and it is called twice: once with a good book, once with an object that has no title.

```javascript
// finally.js
function showTitle(book) {
  try {
    console.log("Start");
    console.log(book.title.toUpperCase());
  } catch (error) {
    console.log("Could not show it:", error.message);
  } finally {
    console.log("End");
  }
}

showTitle({ title: "Dune" });
showTitle({ price: 9.99 });
```

**What the code does**

- **Lines 1-4**: The try block prints Start, then the title in capitals.
- **Lines 5-6**: If that fails, the catch block prints why.
- **Lines 7-9**: The finally block prints End, on either route.
- **Line 12**: A book with a title. Nothing fails.
- **Line 13**: An object with no title. Line four will throw.
- **Output**: Two groups of three lines. In the first, Start, DUNE, End: catch never ran. In the second, Start, the message from catch, and End again. Finally ran both times.

**Output**

```text
Start
DUNE
End
Start
Could not show it: Cannot read properties of undefined (reading 'toUpperCase')
End
```

Throwing your own. A quantity of zero does not break any JavaScript rule, so without a check this function would return a total of zero and the mistake would go unnoticed. `throw` turns the silent wrong answer into a loud stop.

```javascript
// throw.js
function totalPrice(price, quantity) {
  if (quantity < 1) {
    throw new Error("Quantity must be at least 1");
  }
  return price * quantity;
}

function printReceipt(title, price, quantity) {
  const total = totalPrice(price, quantity);
  console.log(title, "x", quantity, "=", total);
}

try {
  printReceipt("Dune", 12.99, 2);
  printReceipt("Frankenstein", 8.75, 0);
  printReceipt("Moby-Dick", 11.25, 1);
} catch (error) {
  console.log("Order stopped:", error.message);
}
```

**What the code does**

- **Lines 1-6**: totalPrice checks its input first. A quantity below one creates a new Error object with a message and throws it. The return on line five is then never reached.
- **Lines 8-11**: printReceipt calls totalPrice and prints one line. It has no try of its own.
- **Lines 13-16**: Three receipts inside one try block. The second one has a quantity of zero.
- **Lines 17-19**: The catch block, two function calls away from the throw.
- **Output**: The first receipt printed. The second threw inside totalPrice, passed straight through printReceipt, and landed in the catch block. The third receipt never ran, because the whole try block was abandoned.

**Output**

```text
Dune x 2 = 25.98
Order stopped: Quantity must be at least 1
```

A custom error class. `OutOfStockError` extends `Error`, so it has everything an error has, plus its own name. The loop reserves three titles: one in stock, one sold out, and one that is not in the stock list at all, which is a bug nobody planned for.

```javascript
// custom.js
class OutOfStockError extends Error {
  constructor(title) {
    super(`${title} is out of stock`);
    this.name = "OutOfStockError";
  }
}

const stock = { Dune: { count: 3 }, Frankenstein: { count: 0 } };

function reserve(title) {
  if (stock[title].count === 0) {
    throw new OutOfStockError(title);
  }
  stock[title].count -= 1;
  return `${title} reserved`;
}

for (const title of ["Dune", "Frankenstein", "Emma"]) {
  try {
    console.log(reserve(title));
  } catch (error) {
    if (error instanceof OutOfStockError) {
      console.log("Sorry:", error.message);
    } else {
      console.log("Bug:", error.name, error.message);
    }
  }
}
```

**What the code does**

- **Lines 1-6**: A class that extends Error. The constructor passes a message up to Error with super, then sets its own name.
- **Line 8**: The stock list: three copies of Dune, none of Frankenstein. Emma is not listed.
- **Lines 10-16**: reserve throws the custom error when the count is zero. Otherwise it takes one copy and returns a sentence.
- **Lines 18-20**: Try to reserve each of three titles. The try is inside the loop, so one failure does not end the loop.
- **Lines 21-27**: The catch block sorts the error. Our own kind gets a polite message. Anything else is reported as a bug, with its name.
- **Output**: Three titles, three different results. Dune was reserved. Frankenstein hit the error we planned for. Emma hit a TypeError we did not plan for, and the else branch made sure it was reported instead of being mistaken for a sold-out book.

**Output**

```text
Dune reserved
Sorry: Frankenstein is out of stock
Bug: TypeError Cannot read properties of undefined (reading 'count')
```

Now a page. It has an empty list and a status line that starts as "Loading books".

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <script src="app.js" defer></script>
  </head>
  <body>
    <h1>Harbor Books</h1>
    <ul id="books"></ul>
    <p id="status">Loading books</p>
  </body>
</html>
```

**What the code does**

- **Lines 1-6**: The usual start, with a deferred script named app.js.
- **Lines 7-11**: A heading, an empty list for the books, and a paragraph whose text is Loading books until the script changes it.

The script fills the list from an array. The second book has no `author`, the kind of gap real data has all the time, and nothing catches the error.

```javascript
// app.js
const books = [
  { title: "Dune", author: "Frank Herbert" },
  { title: "War and Peace" },
  { title: "Frankenstein", author: "Mary Shelley" },
];

const list = document.querySelector("#books");

for (const book of books) {
  const item = document.createElement("li");
  item.textContent = `${book.title} by ${book.author.toUpperCase()}`;
  list.append(item);
}

document.querySelector("#status").textContent = "All books shown";
```

**What the code does**

- **Lines 1-5**: Three books. The middle one is missing its author.
- **Line 7**: Find the empty list on the page.
- **Lines 9-13**: For each book, create a list item, write the title and the author in capitals, and add it to the list. Line eleven throws on the second book.
- **Line 15**: Replace the status text. This line is after the loop, so it only runs if the loop finishes.

The page is stuck halfway. One book made it, the status still says "Loading books", and the visitor has no idea why. The reason is in the console, in red.

![An uncaught error leaves the page half built.](figures/fig-06.jpg)

*An uncaught error leaves the page half built.*

The repaired script puts the `try` inside the loop, so a bad book costs one list item and not the rest of the page. `console.error` writes to the console like `console.log`, marked as an error so it stands out.

```javascript
// app.js
const books = [
  { title: "Dune", author: "Frank Herbert" },
  { title: "War and Peace" },
  { title: "Frankenstein", author: "Mary Shelley" },
];

const list = document.querySelector("#books");
let skipped = 0;

for (const book of books) {
  try {
    const item = document.createElement("li");
    item.textContent = `${book.title} by ${book.author.toUpperCase()}`;
    list.append(item);
  } catch (error) {
    skipped += 1;
    console.error(`Skipped ${book.title}`);
    console.error(error.message);
  }
}

const shown = books.length - skipped;
document.querySelector("#status").textContent = `${shown} books shown, ${skipped} could not be shown`;
```

**What the code does**

- **Lines 1-8**: The same data and the same list, plus a counter for books that fail.
- **Lines 10-14**: The three lines that build one list item now sit inside a try block.
- **Lines 15-19**: If a book fails, count it and write two notes for the developer: which book, and the reason.
- **Lines 22-23**: Work out how many books made it, and tell the visitor the truth in the status line.

Two books are on the page, the status line is honest, and the console still holds the detail a developer needs to fix the data.

![With the error caught, the page finishes and says what happened.](figures/fig-07.jpg)

*With the error caught, the page finishes and says what happened.*

## Try it yourself

Write a function `discount(price, percent)` that throws an `Error` with a clear message when `percent` is below 0 or above 100, and otherwise returns the reduced price. Call it three times inside a loop, with one bad percent in the middle, and put the `try` and `catch` inside the loop so the third call still runs. Print `error.message` in the `catch`.

## Common mistakes

- Leaving the `catch` block empty. The error disappears, the program keeps going with bad data, and you have removed the one clue that would have led you to the bug. At the very least, log it.
- Wrapping the whole program in one `try`. The first error then abandons everything after it. Put the `try` around the smallest piece that can fail by itself, such as one round of a loop.
- Throwing a plain string, as in `throw "bad price"`. It works, but a string has no `name`, no `message` and no stack. Always throw an `Error` object.

## What's next

- An error has a `name` and a `message`, and an uncaught one prints the file, the line, and the route the code took.
- `try` attempts, `catch` handles, `finally` runs either way, and after them the program continues.
- `throw` raises your own error, and it travels up through the callers until a `catch` receives it.

Every line so far has run in order, one after another, each one finishing before the next begins. Timers, clicks and data from a server do not work that way: they finish later. The next lesson shows how JavaScript waits for them without freezing the page.

---

The code from this lesson is in this folder: [`app.js`](app.js), [`catch.js`](catch.js), [`crash.js`](crash.js), [`custom.js`](custom.js), [`finally.js`](finally.js), [`index.html`](index.html), [`throw.js`](throw.js).

← [Modules](../../4-javascript/71-modules) · [Contents](../../README.md) · [The event loop](../../4-javascript/73-the-event-loop) →
