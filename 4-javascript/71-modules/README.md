# Modules

Lesson 71 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/71-modules)

[![Watch the video: Modules](figures/video.jpg)](https://www.youtube.com/watch?v=6FMlt9RPT2s)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=6FMlt9RPT2s)** · 14 min · available from 17 February 2027, 12:00 UTC

> In this lesson you'll split code across files with import and export so a growing project stays readable.

## What you'll learn

- Explain what a module is and what problem it solves
- Share a function or a value from a file with `export`
- Use it in another file with `import`, by name or as the default
- Run modules in Node with `.mjs` files or `"type": "module"`
- Load modules in a page with `script type="module"`

## Concept

The portfolio script grew to eighty lines doing four jobs, and real projects reach thousands. One file that long is hard to read and harder to share between people. A `module` is a file with a wall around it: every name declared inside stays inside, unless the file chooses to hand it out. Think of rooms in a house, where each room keeps its own things and passes some of them through the door.

```mermaid
flowchart LR
  A["format.js"] -->|formatPrice| C["app.js"]
  B["books.js"] -->|books, findBook| C
  C --> D([The running program])
```

*Small files that each do one job, joined by the names they share.*

Two keywords do the work. Writing `export` in front of a declaration makes that name available to other files. An `import` line at the top of another file asks for names from a module by listing them in curly braces. Anything without `export` cannot be reached from outside, however hard another file tries.

| You write | In | Meaning |
|-----------|----|---------|
| `export function formatPrice() { }` | `format.js` | Other files may use `formatPrice` |
| `const symbol = "$"` | `format.js` | Private to this file |
| `import { formatPrice } from "./format.js"` | `app.js` | Bring `formatPrice` in from that file |

Those are `named exports`: the importing file has to use the same name. A file can also mark one thing as its `default export`, the main thing it exists to provide. A default is imported without curly braces, and the importing file chooses what to call it.

| Kind | Exported with | Imported with |
|------|---------------|---------------|
| Named | `export const books = [ ]` | `import { books } from "./books.js"` |
| Default | `export default shop` | `import shop from "./shop.js"` |
| How many per file | Named: any number | Default: at most one |

The text after `from` is a path to a file, and it follows the rules for relative paths from the links lesson. It must start with `./` for the same folder or `../` for the folder above, and it must include the file extension. The browser fetches exactly the address you wrote and does not guess.

| Path | Means |
|------|-------|
| `"./format.js"` | A file next to this one |
| `"./utils/format.js"` | A file in a folder next to this one |
| `"../format.js"` | A file one folder up |
| `"format.js"` | Not a file path, and an error in the browser |

Modules have to be switched on, because JavaScript had plain scripts long before it had modules. In a page, the `script` element gets `type="module"`. In Node, the file is named with the extension `.mjs`, or the folder has a `package.json` file that contains `"type": "module"`. Recent versions of Node can often work it out from the file's contents, but saying so removes the guessing for Node and for every other tool.

| Where | How you say "this is a module" |
|-------|--------------------------------|
| Browser | `<script type="module" src="app.js">` |
| Node, one file | Name it `main.mjs` |
| Node, whole folder | `"type": "module"` in `package.json` |

A module script behaves differently from a plain script in a few useful ways. It waits for the page as if it had `defer`. Its top-level names are not shared with other scripts. It runs once, however many files import it. And the browser only loads modules over HTTP, so the page must come from a server, such as the local one from the setup lesson, and not be opened as a file from disk.

| | Plain script | Module script |
|---|--------------|---------------|
| `import` and `export` | Not allowed | Allowed |
| Runs | Immediately, unless `defer` | After the page is built |
| Top-level names | Shared by all scripts | Private to the file |
| Opened from disk | Works | Blocked; needs a server |

## Code

Start in Node with two `.mjs` files. The first is a module for showing prices. It exports one function and keeps the currency symbol to itself.

```javascript
// format.mjs
const symbol = "$";

export function formatPrice(amount) {
  return `${symbol}${amount.toFixed(2)}`;
}
```

**What the code does**

- **Line 1**: A constant with no export in front. Only code in this file can see it.
- **Line 3**: The word export in front of an ordinary function declaration. That one word is the whole difference.
- **Line 4**: The function uses the private symbol. Code inside the module can always reach the module's own names.

The second file imports that function and uses it.

```javascript
// main.mjs
import { formatPrice } from "./format.mjs";

console.log(formatPrice(12.99));
console.log(formatPrice(10));
```

**Output**

```text
$12.99
$10.00
```

Now try to take something the module did not offer. This file asks for `symbol`, which exists in `format.mjs` but is not exported.

```javascript
// oops.mjs
import { symbol } from "./format.mjs";

console.log(symbol);
```

**What the code does**

- **Line 1**: Ask format.mjs for symbol by name.
- **Line 3**: Print it, if the import works.
- **Output**: Node stopped before running a single line. Read the line that starts with SyntaxError: the module does not provide an export named symbol. The lines under it that start with at are Node's own trail and can be ignored.

**Output**

```text
file://oops.mjs:1
import { symbol } from "./format.mjs";
         ^^^^^^
SyntaxError: The requested module './format.mjs' does not provide an export named 'symbol'
    at #asyncInstantiate (node:internal/modules/esm/module_job:463:21)
    at async ModuleJob.run (node:internal/modules/esm/module_job:561:5)
    at async node:internal/modules/esm/loader:650:26
    at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:105:5)

Node.js v26.13.1
```

For a project with more than a couple of files, one `package.json` in the folder is easier than renaming everything. This is the smallest one that does the job. From here on, every `.js` file in the folder is a module.

```json
// package.json
{
  "type": "module"
}
```

Three small modules follow. The first is the formatter again, now with the `.js` extension and no other change.

```javascript
// format.js
const symbol = "$";

export function formatPrice(amount) {
  return `${symbol}${amount.toFixed(2)}`;
}
```

**What the code does**

- **Lines 1-5**: The same five lines as before. Only the file name changed.

The second holds the catalog data and a function to look a book up by its id. It has two named exports.

```javascript
// books.js
export const books = [
  { id: "dune", title: "Dune", price: 12.99 },
  { id: "frankenstein", title: "Frankenstein", price: 8.75 },
  { id: "the-odyssey", title: "The Odyssey", price: 10 },
];

export function findBook(id) {
  return books.find((book) => book.id === id);
}
```

**What the code does**

- **Lines 1-5**: An exported constant: an array of three books.
- **Lines 7-9**: An exported function. It uses books directly, because both live in the same module.

The third describes the shop and has a default export.

```javascript
// shop.js
const shop = {
  name: "Harbor Books",
  hours: "Open every day, 9 to 6",
};

export default shop;
```

**What the code does**

- **Lines 1-4**: An ordinary object in an ordinary constant.
- **Line 6**: export default marks it as the one main thing this file provides.

The main file imports from all three and prints a short price list.

```javascript
// main.js
import shop from "./shop.js";
import { books, findBook } from "./books.js";
import { formatPrice } from "./format.js";

console.log(shop.name);
console.log(shop.hours);

for (const book of books) {
  console.log(`${book.title}: ${formatPrice(book.price)}`);
}

const wanted = findBook("frankenstein");
console.log(`You asked for ${wanted.title}.`);
```

**What the code does**

- **Line 1**: A default import: no curly braces. The name shop is this file's choice.
- **Line 2**: Two named imports from one module, separated by a comma inside the braces.
- **Line 3**: One named import from the formatter.
- **Lines 5-6**: Use the shop object.
- **Lines 8-10**: Loop over the imported array and format each price with the imported function.
- **Lines 12-13**: Look one book up with the imported function.
- **Output**: Two lines about the shop, one line per book with two decimals, and the book that was asked for. Three files contributed, and main.js only says what to do with them.

**Output**

```text
Harbor Books
Open every day, 9 to 6
Dune: $12.99
Frankenstein: $8.75
The Odyssey: $10.00
You asked for Frankenstein.
```

Now the browser, with the same three modules and no change to them. The page has an empty list and one `script` element. Look at that element: it is a plain script, with `defer`, and no `type`.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Books</title>
    <script src="app.js" defer></script>
  </head>
  <body>
    <h1 id="shop-name"></h1>
    <p id="hours"></p>
    <ul id="books"></ul>
  </body>
</html>
```

**What the code does**

- **Lines 3-7**: The head. Line six loads app.js as a plain script.
- **Lines 9-11**: An empty heading, an empty paragraph, and an empty list for the script to fill.

The page's script imports from the three modules and renders the shop name, the hours, and one list item per book.

```javascript
// app.js
import shop from "./shop.js";
import { books } from "./books.js";
import { formatPrice } from "./format.js";

document.querySelector("#shop-name").textContent = shop.name;
document.querySelector("#hours").textContent = shop.hours;

const items = books.map((book) => {
  const item = document.createElement("li");
  item.textContent = `${book.title}: ${formatPrice(book.price)}`;
  return item;
});

document.querySelector("#books").replaceChildren(...items);
console.log(`Rendered ${items.length} books`);
```

**What the code does**

- **Lines 1-3**: The same three import lines you would write in Node.
- **Lines 5-6**: Fill the heading and the paragraph from the shop object.
- **Lines 8-12**: Turn every book into a list item, with the price formatted by the imported function.
- **Lines 14-15**: Put the items on the page and log how many there are.

The page is blank, and the console says why: an `import` statement cannot be used outside a module. The browser read `app.js` as a plain script and refused the first line.

![A plain script is not allowed to import.](figures/fig-02.jpg)

*A plain script is not allowed to import.*

The fix is in the HTML. Replace `defer` with `type="module"`.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Books</title>
    <script type="module" src="app.js"></script>
  </head>
  <body>
    <h1 id="shop-name"></h1>
    <p id="hours"></p>
    <ul id="books"></ul>
  </body>
</html>
```

**What the code does**

- **Line 6**: The script element now has type module. A module waits for the page without being told, so defer is no longer needed.
- **Lines 9-11**: The body is unchanged.

The page fills in. The browser fetched `app.js`, saw its three imports, fetched those three files as well, and then ran everything. The same modules that printed a price list in the terminal are drawing this page.

![With type module, the browser loads all four files and runs them.](figures/fig-03.jpg)

*With type module, the browser loads all four files and runs them.*

## Try it yourself

Add a fourth module, `discount.js`, that exports a function `applyDiscount(price, percent)` which returns the reduced price. Import it into `main.js` and print each book at 20 percent off, formatted with `formatPrice`. Then remove the word `export` from `discount.js`, run it again, and read the error.

## Common mistakes

- Leaving the extension off the path, as in `from "./format"`. Some tools add it for you, but the browser and Node do not, and the file is not found.
- Forgetting `type="module"` on the script element. The console says "Cannot use import statement outside a module" and nothing runs.
- Opening the HTML file by double-clicking it. The address starts with `file://`, the browser refuses to load modules from it, and the page stays empty. Serve the folder with a local server.

## What's next

- A module is a file whose names are private until it exports them.
- `import { name }` takes a named export; `import name` takes the default.
- Say that a file is a module: `type="module"` in a page, and `.mjs` or `"type": "module"` in Node.

You have seen two red error messages in this lesson and were told to read them. The next lesson is about errors themselves: how to read them, how to catch one so the program carries on, and how to raise your own.

---

The code from this lesson is in this folder: [`app.js`](app.js), [`books.js`](books.js), [`format.js`](format.js), [`format.mjs`](format.mjs), [`index.html`](index.html), [`main.js`](main.js), [`main.mjs`](main.mjs), [`oops.mjs`](oops.mjs), [`package.json`](package.json), [`shop.js`](shop.js).

← [Classes, this, and inheritance](../../4-javascript/70-classes-this-and-inheritance) · [Contents](../../README.md) · [Error handling](../../4-javascript/72-error-handling) →
