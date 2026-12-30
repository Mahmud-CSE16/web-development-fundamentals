# Utility types

Lesson 90 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/90-utility-types)

[![Watch the video: Utility types](figures/video.jpg)](https://www.youtube.com/watch?v=zQwHrB_uHyg)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=zQwHrB_uHyg)** · 14 min · available from 2 March 2027, 12:00 UTC

> In this lesson you'll build new types from existing ones with Partial, Pick, Omit, Record, and keyof.

## What you'll learn

- Build a new type from an existing one instead of writing it again
- Make fields optional with `Partial`, keep some with `Pick`, and drop some with `Omit`
- Get the field names of a type as a union with `keyof`
- Describe a lookup object with `Record`
- Combine two types with `&` and read a function's result type with `ReturnType`

## Concept

One `Book` interface is never enough. A form for adding a book has every field except the `id`. An update carries only the fields that changed. A card on the home page shows the title and the price. If you write each of those shapes by hand, you have four copies of the same field list, and the day you change one, the others are wrong.

```mermaid
flowchart TD
  A[interface Book] --> B[An update: some fields]
  A --> C[A card: title and price]
  A --> D[A new book: no id]
```

*Three shapes the shop needs, all cut from the same original.*

A utility type is a generic type that ships with TypeScript, takes a type you already have, and gives back a changed copy. Think of a photocopier with settings: copy the whole form, copy it with every box marked optional, copy only two boxes, or copy everything except one box. The original stays as it is.

| Utility | What the copy has | Used for |
|---|---|---|
| `Partial<Book>` | Every field, all optional | An update |
| `Pick<Book, "title" \| "price">` | Only the fields you name | A card |
| `Omit<Book, "id">` | Every field except the ones you name | A new book |

`Pick` and `Omit` take field names, and field names have a type of their own. `keyof Book` is the union of the names of its fields, each one a string literal. A parameter of that type accepts `"title"` or `"price"` and rejects a name the interface does not have.

```mermaid
flowchart LR
  A["Book: id, title, author, price"] -->|keyof| B["'id' | 'title' | 'author' | 'price'"]
  B --> C["'price': accepted"]
  B --> D["'pages': compiler error"]
```

*keyof turns the field names into a union the compiler can check.*

`Record` describes an object you use as a lookup table. It takes two types: the keys and the values. When the keys are a union, the object must have every one of them, so the compiler tells you when a row of the table is missing.

| Type | Keys | Values |
|---|---|---|
| `Record<string, number>` | Any string | Numbers |
| `Record<keyof Book, string>` | Exactly `id`, `title`, `author`, `price` | Strings |

The copies stay connected to the original. Add a `genre` field to `Book`, and `Partial<Book>` and `Omit<Book, "id">` have it at once, with no edit. Every place that now needs to handle the new field shows up as a compiler error.

```mermaid
flowchart LR
  A["Book gains a genre field"] --> B["Partial of Book has genre"]
  A --> C["Omit without id has genre"]
  A --> D["Record of keyof Book demands a genre row"]
```

*One edit to the original reaches every type built from it.*

Two more tools belong in the same drawer. The `&` operator joins two object types into one that has the fields of both, called an intersection. `ReturnType` reads the type a function returns, so you do not have to write that shape a second time.

| Tool | Example | Gives you |
|---|---|---|
| `&` | `Book & { quantity: number }` | A book that also has a quantity |
| `ReturnType` | `ReturnType<typeof summarize>` | Whatever `summarize` returns |

## Code

An update function for the shop. The changes are a `Partial<Book>`, so a caller passes only the fields that are different.

```typescript
// update.ts
interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
}

function updateBook(book: Book, changes: Partial<Book>): Book {
  return { ...book, ...changes };
}

const dune: Book = {
  id: "dune",
  title: "Dune",
  author: "Frank Herbert",
  price: 12.99,
};

const onSale = updateBook(dune, { price: 9.99 });
console.log(onSale.title, onSale.price);
console.log(dune.price);
```

**What the code does**

- **Lines 1-6**: The original shape, with four required fields.
- **Line 8**: The second parameter is Partial of Book: the same four fields, each one optional.
- **Line 9**: Spread the book into a new object, then spread the changes over it. Fields in the changes replace the originals.
- **Lines 12-17**: One complete book.
- **Line 19**: An update with a single field. Without Partial, the compiler would demand all four.
- **Lines 20-21**: Print the updated copy, then the price of the original.
- **Output**: The copy has the sale price. The original still has the old one, because the function built a new object.

**Output**

```text
Dune 9.99
12.99
```

Optional does not mean unchecked. This file passes a misspelled field, and then the right field with the wrong type.

```typescript
// typo.ts
interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
}

function updateBook(book: Book, changes: Partial<Book>): Book {
  return { ...book, ...changes };
}

const dune: Book = { id: "dune", title: "Dune", author: "Frank Herbert", price: 12.99 };

updateBook(dune, { prise: 9.99 });
updateBook(dune, { price: "9.99" });
```

**What the code does**

- **Lines 1-10**: The same interface and the same function.
- **Line 12**: The same book, on one line.
- **Line 14**: The field is spelled prise, with an s.
- **Line 15**: The field name is right, and the value is a string.

```bash
# check-typo.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict typo.ts
```

**Output**

```text
typo.ts(14,20): error TS2561: Object literal may only specify known properties, but 'prise' does not exist in type 'Partial<Book>'. Did you mean to write 'price'?
typo.ts(15,20): error TS2322: Type 'string' is not assignable to type 'number'.
```

Now `Pick` and `Omit`. A card needs two fields, and a new book is a book that has no `id` yet, because the shop makes the id from the title.

```typescript
// shapes.ts
interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
}

type BookCard = Pick<Book, "title" | "price">;
type NewBook = Omit<Book, "id">;

function toCard(book: Book): BookCard {
  return { title: book.title, price: book.price };
}

function addBook(input: NewBook): Book {
  const id = input.title.toLowerCase().replaceAll(" ", "-");
  return { id: id, ...input };
}

const added = addBook({
  title: "Treasure Island",
  author: "Robert Louis Stevenson",
  price: 7.5,
});
console.log(added.id);
console.log(toCard(added));
```

**What the code does**

- **Line 8**: BookCard is Book with only two fields kept. The names are a union of string literals.
- **Line 9**: NewBook is Book with the id left out: title, author, and price.
- **Lines 11-13**: A card is built from a full book and has exactly the two picked fields.
- **Lines 15-18**: Adding a book takes a NewBook, makes the id from the title, and returns a complete Book.
- **Lines 20-24**: The caller supplies three fields. Passing an id here would be an error.
- **Lines 25-26**: Print the id that was made, then the card.
- **Output**: The id is the title in lower case with a dash, and the card holds the title and the price and nothing else.

**Output**

```text
treasure-island
{ title: 'Treasure Island', price: 7.5 }
```

Next, `keyof` and `Record` in one file: column headings for every field of a book, and a sort that accepts any field name.

```typescript
// sort.ts
interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
}

type BookField = keyof Book;

const headings: Record<BookField, string> = {
  id: "ID",
  title: "Title",
  author: "Author",
  price: "Price",
};

function sortBy(books: Book[], field: BookField): Book[] {
  return [...books].sort((a, b) => (a[field] < b[field] ? -1 : 1));
}

const catalog: Book[] = [
  { id: "dune", title: "Dune", author: "Frank Herbert", price: 12.99 },
  { id: "frankenstein", title: "Frankenstein", author: "Mary Shelley", price: 8.75 },
  { id: "the-odyssey", title: "The Odyssey", author: "Homer", price: 10 },
];

function report(field: BookField): void {
  console.log(`Sorted by ${headings[field]}:`);
  for (const book of sortBy(catalog, field)) {
    console.log(" ", book[field], "-", book.title);
  }
}

report("price");
report("author");
```

**What the code does**

- **Line 8**: BookField is the union of the four field names.
- **Lines 10-15**: A lookup table from field name to heading. Record of BookField and string means every field name must appear as a key, each with a string.
- **Lines 17-19**: The sort takes a field name. Inside, a[field] reads that field from each book, which is safe because the name is known to exist.
- **Lines 21-25**: Three books from the catalog.
- **Lines 27-32**: Print the heading for the field, then the books in order with the value that was sorted on.
- **Lines 34-35**: Sort by price, then by author.
- **Output**: By price the order is Frankenstein, The Odyssey, Dune. By author it is Frank Herbert, Homer, Mary Shelley.

**Output**

```text
Sorted by Price:
  8.75 - Frankenstein
  10 - The Odyssey
  12.99 - Dune
Sorted by Author:
  Frank Herbert - Dune
  Homer - The Odyssey
  Mary Shelley - Frankenstein
```

Four mistakes with field names, one for each tool.

```typescript
// wrong.ts
interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
}

type BookCard = Pick<Book, "titel" | "price">;

type NewBook = Omit<Book, "id">;
const draft: NewBook = { id: "emma", title: "Emma", author: "Jane Austen", price: 7 };

const headings: Record<keyof Book, string> = {
  id: "ID",
  title: "Title",
  price: "Price",
};

function sortBy(books: Book[], field: keyof Book): Book[] {
  return books;
}
sortBy([], "pages");
```

**What the code does**

- **Line 8**: Pick with a misspelled field name.
- **Lines 10-11**: A NewBook that includes the id that was omitted.
- **Lines 13-17**: The headings table with the author row missing.
- **Lines 19-22**: A sort by a field that Book does not have.

```bash
# check-wrong.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict wrong.ts
```

**Output**

```text
wrong.ts(8,28): error TS2344: Type '"price" | "titel"' does not satisfy the constraint 'keyof Book'.
  Type '"titel"' is not assignable to type 'keyof Book'. Did you mean '"title"'?
wrong.ts(11,26): error TS2353: Object literal may only specify known properties, and 'id' does not exist in type 'NewBook'.
wrong.ts(13,7): error TS2741: Property 'author' is missing in type '{ id: string; title: string; price: string; }' but required in type 'Record<keyof Book, string>'.
wrong.ts(22,12): error TS2345: Argument of type '"pages"' is not assignable to parameter of type 'keyof Book'.
```

The last two tools. A line in a shopping cart is a book plus a quantity, and the summary type is read straight from the function that produces it.

```typescript
// cart.ts
interface Book {
  title: string;
  price: number;
}

type CartLine = Book & { quantity: number };

function summarize(lines: CartLine[]) {
  let total = 0;
  for (const line of lines) {
    total += line.price * line.quantity;
  }
  return { lines: lines.length, total: total };
}

type Summary = ReturnType<typeof summarize>;

const cart: CartLine[] = [
  { title: "The Odyssey", price: 10, quantity: 2 },
  { title: "Frankenstein", price: 8.75, quantity: 1 },
];

const summary: Summary = summarize(cart);
console.log(summary);
```

**What the code does**

- **Line 6**: The ampersand joins two object types. A CartLine has a title and a price from Book, and a quantity.
- **Lines 8-14**: The function has no return type written. The compiler infers it from the return statement: an object with two numbers.
- **Line 16**: ReturnType reads that inferred type. In a type position, typeof summarize means "the type of this function".
- **Lines 18-21**: Two cart lines. Each needs all three fields.
- **Lines 23-24**: The summary variable is annotated with the type that was read from the function.
- **Output**: Two lines and a total of twenty-eight seventy-five.

**Output**

```text
{ lines: 2, total: 28.75 }
```

The headings table and the sort, on a page. `app.js` is `sort.ts` with the types removed by hand, and it fills an HTML table where the original printed lines.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Price list</title>
    <style>
      body { font-family: system-ui, sans-serif; margin: 24px; }
      h1 { color: darkslateblue; }
      th, td { text-align: left; padding: 6px 18px 6px 0; }
      th { border-bottom: 2px solid darkslateblue; }
    </style>
  </head>
  <body>
    <h1>Price list</h1>
    <table id="books"></table>
    <script src="app.js"></script>
  </body>
</html>
```

**What the code does**

- **Lines 5-10**: CSS for the heading and the table cells.
- **Lines 13-14**: A heading and an empty table.
- **Line 15**: The JavaScript file the browser runs.

```javascript
// app.js
const headings = {
  id: "ID",
  title: "Title",
  author: "Author",
  price: "Price",
};

function sortBy(books, field) {
  return [...books].sort((a, b) => (a[field] < b[field] ? -1 : 1));
}

const catalog = [
  { id: "dune", title: "Dune", author: "Frank Herbert", price: 12.99 },
  { id: "frankenstein", title: "Frankenstein", author: "Mary Shelley", price: 8.75 },
  { id: "the-odyssey", title: "The Odyssey", author: "Homer", price: 10 },
];

const columns = ["title", "author", "price"];
const head = columns.map((field) => `<th>${headings[field]}</th>`).join("");
const rows = sortBy(catalog, "price").map(
  (book) => `<tr>${columns.map((field) => `<td>${book[field]}</td>`).join("")}</tr>`,
);

document.querySelector("#books").innerHTML = `<tr>${head}</tr>${rows.join("")}`;
```

**What the code does**

- **Lines 1-6**: The headings object. The Record annotation is gone, and nothing now checks that every field has a row.
- **Lines 8-10**: The sort without its parameter and return types.
- **Lines 12-16**: The catalog.
- **Line 18**: The three columns the page shows.
- **Line 19**: One heading cell per column, looked up in the headings table.
- **Lines 20-22**: The books sorted by price, each turned into a table row with one cell per column.
- **Line 24**: Put the heading row and the book rows into the table.

The page in a browser. The headings come from the lookup table and the order comes from the sort.

![The price list, built from the headings table and sorted by price.](figures/fig-04.jpg)

*The price list, built from the headings table and sorted by price.*

## Try it yourself

In `shapes.ts`, add a type `BookSummary` that keeps `title` and `author` with `Pick`, and a function that turns a `Book` into one. Then add a `genre: string` field to the `Book` interface in `sort.ts`, run the compiler, and fix each place it points to.

## Common mistakes

- Expecting `Omit` to catch a misspelled field name. `Pick<Book, "titel">` is an error, but `Omit<Book, "idd">` is accepted and removes nothing, because `Omit` allows any string. Check the resulting type by hovering over it in your editor.
- Using `Partial<Book>` for a value that must be complete. Every field becomes possibly `undefined`, and you then have to check each one before using it. Keep `Partial` for updates and options.
- Writing a second interface that repeats most of the first. It works today and drifts apart later. If a shape is "a `Book` but", build it from `Book`.

## What's next

- `Partial`, `Pick`, and `Omit` make a changed copy of a type that stays connected to the original.
- `keyof` gives the field names as a union, and `Record` describes an object with a known set of keys.
- `&` joins two types, and `ReturnType` reads the type a function returns.

Everything so far has made the compiler stricter. One type does the opposite and switches checking off wherever it appears. The next lesson covers `any`, its safe replacement `unknown`, the type `never`, and what strict mode does about `null`.

---

The code from this lesson is in this folder: [`app.js`](app.js), [`cart.ts`](cart.ts), [`index.html`](index.html), [`shapes.ts`](shapes.ts), [`sort.ts`](sort.ts), [`typo.ts`](typo.ts), [`update.ts`](update.ts), [`wrong.ts`](wrong.ts).

← [Generics](../../5-typescript/89-generics) · [Contents](../../README.md) · [any, unknown, never, and strict mode](../../5-typescript/91-any-unknown-never-and-strict) →
