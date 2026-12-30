# Generics

Lesson 89 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/89-generics)

[![Watch the video: Generics](figures/video.jpg)](https://www.youtube.com/watch?v=8fYxKW2vstE)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=8fYxKW2vstE)** · 14 min · available from 2 March 2027, 00:00 UTC

> In this lesson you'll write functions and types that work for any type without losing safety.

## What you'll learn

- Explain what a type parameter is and why a union cannot replace it
- Write a generic function and let the compiler work out the type from the arguments
- Describe a reusable shape with a generic interface
- Limit a type parameter with a constraint so the function can use a property safely

## Concept

Some code does the same job for every kind of value. A function that returns the first item of a list does not care whether the list holds titles, prices, or books. The types you know so far give you two ways to write it, and both are bad.

| Approach | What goes wrong |
|---|---|
| One function per type | The same code copied for strings, numbers, books |
| One function with a union | The result is the union, so every caller must narrow it |

A generic fixes this with a type parameter: a placeholder for a type, written in angle brackets after the function name, as in `<T>`. Think of a shipping box with a blank label. The box works for anything. The moment you put books in it, the label reads "books", and whoever opens it knows what comes out.

```mermaid
flowchart LR
  A["Book[] goes in"] --> B("firstOr: T becomes Book")
  B --> C[A Book comes out]
```

*The type parameter is filled in by what you pass, and the result follows it.*

You rarely fill in the placeholder yourself. The compiler looks at the arguments of each call and works out what `T` must be. That is the same inference you met with variables, applied to a function call. One function, a different `T` on every call.

| Call | `T` becomes | Result type |
|---|---|---|
| `firstOr(["Dune"], "Untitled")` | `string` | `string` |
| `firstOr([12.99], 0)` | `number` | `number` |
| `firstOr(catalog, dune)` | `Book` | `Book` |

Types can take a type parameter too. You have been using one since the lesson on arrays in TypeScript: `string[]` is a short way to write `Array<string>`. The array is the box, and the angle brackets say what is inside. You can write your own in the same way, for any shape that wraps some other type.

| Generic type | Filled in | Means |
|---|---|---|
| `Array<T>` | `Array<string>` | A list of strings |
| `Promise<T>` | `Promise<Book>` | A book that arrives later |
| `Page<T>` | `Page<Book>` | One page of books |

A plain `T` can be anything at all, so inside the function the compiler lets you do almost nothing with it. If the function needs a property, say an `id`, you add a constraint: `T extends { id: string }`. It reads "any type, as long as it has a string id". Callers keep their full type, and the function gets to use the one property it asked for.

```mermaid
flowchart TD
  A["T (anything)"] --> B["item.id: compiler error"]
  C["T extends { id: string }"] --> D["item.id: allowed"]
  C --> E["Call with string[]: compiler error"]
```

*A constraint gives the function a property and turns away types without it.*

A type parameter earns its place when it appears at least twice, because its job is to connect two things: an argument to the result, or one argument to another. If `T` shows up only once in a function, it connects nothing, and a plain type would do.

```mermaid
flowchart LR
  A["items: T[]"] --- B((T))
  C["fallback: T"] --- B
  B --> D["returns T"]
```

*One T ties both arguments and the result together.*

## Code

Start with the version that uses a union, because its failure is the reason generics exist. The function accepts strings or numbers and returns a string or a number.

```typescript
// union.ts
function firstOr(
  items: (string | number)[],
  fallback: string | number,
): string | number {
  if (items.length === 0) {
    return fallback;
  }
  return items[0];
}

const title = firstOr(["Dune", "Emma"], "Untitled");
console.log(title.toUpperCase());
```

**What the code does**

- **Lines 1-4**: The list may hold strings or numbers, the fallback may be either, and so may the result.
- **Lines 5-8**: Return the fallback for an empty list, otherwise the first item.
- **Line 11**: Pass a list of strings. You know a string comes back.
- **Line 12**: Use a string method on the result.

```bash
# check-union.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict union.ts
```

**Output**

```text
union.ts(12,19): error TS2339: Property 'toUpperCase' does not exist on type 'string | number'.
  Property 'toUpperCase' does not exist on type 'number'.
```

You passed strings, but the function's signature only promises "a string or a number", so the compiler has forgotten which one it was. Here is the same function with a type parameter.

```typescript
// first.ts
function firstOr<T>(items: T[], fallback: T): T {
  if (items.length === 0) {
    return fallback;
  }
  return items[0];
}

const title = firstOr(["Dune", "Emma"], "Untitled");
const price = firstOr([12.99, 14.5], 0);
const empty = firstOr([], "Untitled");

console.log(title.toUpperCase());
console.log(price.toFixed(1));
console.log(empty);
```

**What the code does**

- **Line 1**: The angle brackets after the name introduce T. It is then used three times: the list is a list of T, the fallback is a T, and the result is a T.
- **Lines 2-5**: The body is unchanged. Nothing in it needs to know what T is.
- **Line 8**: A list of strings, so T is string for this call, and title is a string.
- **Line 9**: A list of numbers, so T is number, and price is a number.
- **Line 10**: An empty list. The fallback decides: T is string.
- **Lines 12-13**: A string method on the first result and a number method on the second. Both are accepted.
- **Output**: The first title in capitals, the first price with one decimal, and the fallback for the empty list.

**Output**

```text
DUNE
13.0
Untitled
```

The single `T` also ties the two arguments to each other. This file passes a list of numbers with a string fallback, and then treats a string result as a number.

```typescript
// mixed.ts
function firstOr<T>(items: T[], fallback: T): T {
  if (items.length === 0) {
    return fallback;
  }
  return items[0];
}

const price = firstOr([12.99, 14.5], "none");
const title = firstOr(["Dune"], "Untitled");
console.log(title.toFixed(2));
```

**What the code does**

- **Lines 1-6**: The generic function again.
- **Line 8**: Numbers in the list, a string as the fallback.
- **Line 9**: A correct call. T is string.
- **Line 10**: A number method on a string result.

```bash
# check-mixed.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict mixed.ts
```

**Output**

```text
mixed.ts(8,38): error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
mixed.ts(10,19): error TS2551: Property 'toFixed' does not exist on type 'string'. Did you mean 'fixed'?
```

Now a generic type. A catalog is shown a few books at a time, and "one page of something" is the same shape whatever the something is.

```typescript
// page.ts
interface Page<T> {
  items: T[];
  page: number;
  pages: number;
}

function paginate<T>(all: T[], page: number, size: number): Page<T> {
  const start = (page - 1) * size;
  return {
    items: all.slice(start, start + size),
    page: page,
    pages: Math.ceil(all.length / size),
  };
}

interface Book {
  title: string;
  price: number;
}

const catalog: Book[] = [
  { title: "Dune", price: 12.99 },
  { title: "War and Peace", price: 14.5 },
  { title: "Pride and Prejudice", price: 9.99 },
  { title: "Moby-Dick", price: 11.25 },
  { title: "Frankenstein", price: 8.75 },
  { title: "The Odyssey", price: 10 },
];

const second: Page<Book> = paginate(catalog, 2, 2);
console.log(`Page ${second.page} of ${second.pages}`);
for (const book of second.items) {
  console.log(book.title, book.price);
}

const genres: Page<string> = paginate(["Classic", "Horror", "Poetry"], 1, 2);
console.log(genres.items);
```

**What the code does**

- **Lines 1-5**: An interface with a type parameter. The items are a list of T. The page number and the page count are numbers whatever T is.
- **Line 7**: The function takes a list of T and returns a Page of the same T.
- **Lines 8-13**: Cut out the slice for the requested page and work out how many pages there are.
- **Lines 15-18**: A small Book shape.
- **Lines 20-27**: The six books of the catalog.
- **Line 29**: Page two, two books per page. The annotation Page of Book says what the result is, and the compiler agrees.
- **Lines 30-33**: Inside the loop each item is a Book, so title and price are known.
- **Lines 35-36**: The same function and the same interface, this time filled in with string.
- **Output**: Page two of three holds the third and fourth books. The page of genres holds the first two strings.

**Output**

```text
Page 2 of 3
Pride and Prejudice 9.99
Moby-Dick 11.25
[ 'Classic', 'Horror' ]
```

Next, a function that needs a property. It finds an item by its `id`, and the first attempt uses a plain `T`.

```typescript
// lookup.ts
function findById<T>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}
```

```bash
# check-lookup.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict lookup.ts
```

**Output**

```text
lookup.ts(2,36): error TS2339: Property 'id' does not exist on type 'T'.
```

`T` could be a number or a string, and those have no `id`, so the compiler refuses. A constraint tells it that every `T` will have one.

```typescript
// find.ts
function findById<T extends { id: string }>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}

interface Book {
  id: string;
  title: string;
}

interface Review {
  id: string;
  stars: number;
}

const books: Book[] = [
  { id: "dune", title: "Dune" },
  { id: "moby-dick", title: "Moby-Dick" },
];
const reviews: Review[] = [
  { id: "r1", stars: 5 },
  { id: "r2", stars: 4 },
];

const book = findById(books, "moby-dick");
const review = findById(reviews, "r2");
const missing = findById(books, "emma");

if (book !== undefined && review !== undefined) {
  console.log(book.title, review.stars);
}
console.log(missing);
```

**What the code does**

- **Line 1**: The only change is inside the angle brackets. T extends an object type with a string id, so T must have at least that.
- **Line 2**: The same line as before, and now item.id is accepted.
- **Lines 5-13**: Two unrelated shapes. Both have a string id, and each has something the other lacks.
- **Lines 15-22**: A short list of each.
- **Line 24**: Called with books, so the result is a Book or undefined.
- **Line 25**: Called with reviews, so the result is a Review or undefined.
- **Line 26**: An id that is not in the list.
- **Lines 28-30**: After ruling out undefined, book has a title and review has stars. The constraint asked only for id, and the full types still came back.
- **Output**: The title of the found book and the stars of the found review, then undefined for the id that does not exist.

**Output**

```text
Moby-Dick 4
undefined
```

The page of the catalog, on a page of the site. A browser needs JavaScript, so `app.js` is `paginate` from `page.ts` with the types removed by hand, plus a button that asks for the next page.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Catalog</title>
    <style>
      body { font-family: system-ui, sans-serif; margin: 24px; }
      h1 { color: darkslateblue; }
      button { font-size: 1rem; padding: 6px 14px; }
    </style>
  </head>
  <body>
    <h1>Catalog</h1>
    <p id="status"></p>
    <ul id="books"></ul>
    <button id="next">Next page</button>
    <script src="app.js"></script>
  </body>
</html>
```

**What the code does**

- **Lines 12-15**: A heading, a paragraph for the page number, an empty list, and a button.
- **Line 16**: The page loads the JavaScript file.

```javascript
// app.js
function paginate(all, page, size) {
  const start = (page - 1) * size;
  return {
    items: all.slice(start, start + size),
    page: page,
    pages: Math.ceil(all.length / size),
  };
}

const catalog = [
  { title: "Dune", price: 12.99 },
  { title: "War and Peace", price: 14.5 },
  { title: "Pride and Prejudice", price: 9.99 },
  { title: "Moby-Dick", price: 11.25 },
  { title: "Frankenstein", price: 8.75 },
  { title: "The Odyssey", price: 10 },
];

let current = 1;

function show() {
  const result = paginate(catalog, current, 2);
  document.querySelector("#status").textContent =
    `Page ${result.page} of ${result.pages}`;
  document.querySelector("#books").innerHTML = result.items
    .map((book) => `<li>${book.title}</li>`)
    .join("");
}

document.querySelector("#next").addEventListener("click", () => {
  current = current + 1;
  show();
});
show();
```

**What the code does**

- **Lines 1-8**: The paginate function. The angle brackets, the parameter types, and the return type are gone, and so is the Page interface. The body is identical.
- **Lines 10-17**: The catalog without its annotation.
- **Line 19**: The page being shown, starting at one.
- **Lines 21-28**: Ask for the current page, write the page number into the paragraph, and turn the items into list items.
- **Lines 30-33**: A click on the button moves to the next page and draws again.
- **Line 34**: Draw the first page when the script loads.

This is the page after one click on the button. The function that was checked as `paginate<T>` produced the two books and the page count.

![Page two of the catalog, drawn by the paginate function.](figures/fig-04.jpg)

*Page two of the catalog, drawn by the paginate function.*

## Try it yourself

Write a generic function `lastOr` that returns the last item of a list, or a fallback when the list is empty, and call it with a list of titles and a list of prices. Then call `findById` from `find.ts` with a list of plain strings, run the compiler, and read which part of the constraint the error mentions.

## Common mistakes

- Writing the type in angle brackets on every call, as in `firstOr<string>(titles, "Untitled")`. It is allowed, and almost never needed, because the compiler infers `T` from the arguments. Write it only when inference picks something you did not want.
- Reaching for a union when the result depends on the input. A union says "one of these, I do not know which". A type parameter says "the same one that came in".
- Adding a type parameter that is used once. `function log<T>(value: T): void` connects nothing. If `T` does not appear in at least two places, remove it.

## What's next

- A type parameter such as `T` is a placeholder that each call fills in, usually by inference from the arguments.
- Interfaces and type aliases can take type parameters too: `Page<Book>` and `Array<string>` are the same idea.
- A constraint, `T extends { id: string }`, lets the function use a property and rejects types that lack it.

Generic types are how TypeScript's own toolbox is built. The next lesson opens that toolbox: ready-made generic types that take a type you already have, such as `Book`, and produce a new one with fields made optional, picked, or left out.

---

The code from this lesson is in this folder: [`app.js`](app.js), [`find.ts`](find.ts), [`first.ts`](first.ts), [`index.html`](index.html), [`lookup.ts`](lookup.ts), [`mixed.ts`](mixed.ts), [`page.ts`](page.ts), [`union.ts`](union.ts).

← [Classes in TypeScript](../../5-typescript/88-classes-in-typescript) · [Contents](../../README.md) · [Utility types](../../5-typescript/90-utility-types) →
