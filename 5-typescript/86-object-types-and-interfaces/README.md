# Object types and interfaces

Lesson 86 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/86-object-types-and-interfaces)

[![Watch the video: Object types and interfaces](figures/video.jpg)](https://www.youtube.com/watch?v=m3s71skiEW4)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=m3s71skiEW4)** · 14 min · available from 28 February 2027, 12:00 UTC

> In this lesson you'll describe the shape of an object, and choose between an interface and a type alias.

## What you'll learn

- Describe the shape of an object: its property names and the type of each
- Name a shape with `interface` and use that name for variables, parameters, and arrays
- Read the errors for a missing property, a wrong value, and a misspelled name
- Mark a property as optional or `readonly`
- Choose between `interface` and `type`, and type an object used as a lookup table

## Concept

An object groups named values, so its type is a list of names, each with a type. It is called the object's `shape`. You write a shape the way you write the object, with a type in each place where a value would go.

| Property | In the object     | In the shape |
|----------|-------------------|--------------|
| `title`  | `"Dune"`          | `string`     |
| `author` | `"Frank Herbert"` | `string`     |
| `price`  | `12.99`           | `number`     |

A shape written out at every variable and every parameter would be repeated all over the program. An `interface` gives the shape a name once. After that the name works like `string` or `number`: as the type of a variable, of a parameter, or of the items in an array.

```mermaid
flowchart LR
  A[interface Book] --> B["const dune: Book"]
  A --> C["function describe(book: Book)"]
  A --> D["const catalog: Book[]"]
```

*One description of a book, used wherever a book appears.*

When you create an object of that type, the checker compares it with the shape, property by property. Three things can be wrong, and each has its own message.

| What is wrong                | The error says                          |
|------------------------------|-----------------------------------------|
| A property is left out       | Property is missing                     |
| A value has the wrong type   | Type is not assignable                  |
| A name is not in the shape   | May only specify known properties       |

Two small marks change how one property behaves. A question mark after the name makes the property optional: an object may leave it out, so reading it gives a value or `undefined`. The word `readonly` in front means the property is set when the object is created and cannot be given a new value afterwards.

| Written as            | Meaning                                   |
|-----------------------|-------------------------------------------|
| `subtitle?: string`   | May be absent; check before using it      |
| `readonly id: string` | Set once; assigning to it later is an error |

An interface can be built on another with `extends`. The new interface has every property of the old one plus its own, so a value of the new type can be used wherever the old type is expected.

```mermaid
flowchart LR
  A["Book: id, title, author, price"] -- extends --> B["Ebook: everything in Book, plus sizeMb"]
```

*An Ebook is a Book with one more property.*

There is a second way to name a shape: a `type alias`, written `type Book = { ... };`. For plain objects the two behave the same. The difference is reach: `type` can name any type, including the tuples from two lessons ago, while `interface` only describes objects. This course uses `interface` for object shapes and `type` for everything else.

| Question                              | `interface` | `type` |
|---------------------------------------|-------------|--------|
| Can it describe an object shape?      | Yes         | Yes    |
| Can it name a tuple or another type?  | No          | Yes    |
| Used in this course for               | Objects     | The rest |

Some objects are lookup tables: the keys are data, such as book ids, and are not known when you write the code. An `index signature` describes them. It says what type the keys are and what type every value is, without listing any names.

| Part of `{ [id: string]: number }` | Meaning                                     |
|-------------------------------------|---------------------------------------------|
| `[id: string]`                      | Any key that is a string; `id` is only a label |
| `: number`                          | Every value is a number                     |

## Code

An interface for a book, then three objects that each break it in a different way.

```typescript
// shapes.ts
interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
}

const dune: Book = { id: "dune", title: "Dune", price: 12.99 };

const frankenstein: Book = {
  id: "frankenstein",
  title: "Frankenstein",
  author: "Mary Shelley",
  price: "8.75",
};

const odyssey: Book = {
  id: "the-odyssey",
  title: "The Odyssey",
  auther: "Homer",
  price: 10,
};
```

**What the code does**

- **Lines 1-6**: The shape: four properties, each ending with a semicolon.
- **Line 8**: The author is left out.
- **Lines 10-15**: Every property is present, but the price is text.
- **Lines 17-22**: The author property is misspelled as auther.

One error per object. Each names the property and the type `Book`.

```bash
# check-shapes.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict shapes.ts
```

**Output**

```text
shapes.ts(8,7): error TS2741: Property 'author' is missing in type '{ id: string; title: string; price: number; }' but required in type 'Book'.
shapes.ts(14,3): error TS2322: Type 'string' is not assignable to type 'number'.
shapes.ts(20,3): error TS2561: Object literal may only specify known properties, but 'auther' does not exist in type 'Book'. Did you mean to write 'author'?
```

Optional and `readonly`. Changing the price is allowed. Changing the id is not, and neither is using a subtitle that may not be there.

```typescript
// marks.ts
interface Book {
  readonly id: string;
  title: string;
  price: number;
  subtitle?: string;
}

const dune: Book = { id: "dune", title: "Dune", price: 12.99 };

dune.price = 11.99;
dune.id = "dune-2";
console.log(dune.subtitle.toUpperCase());
```

**What the code does**

- **Line 2**: The id cannot be given a new value after the object is created.
- **Line 5**: The subtitle may be left out.
- **Line 8**: A book with no subtitle. The shape allows that.
- **Line 10**: An ordinary property, changed.
- **Line 11**: An attempt to change the id.
- **Line 12**: A method called on a subtitle that this book does not have.

Two errors: line 11 for the `readonly` property, line 12 for the optional one.

```bash
# check-marks.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict marks.ts
```

**Output**

```text
marks.ts(11,6): error TS2540: Cannot assign to 'id' because it is a read-only property.
marks.ts(12,13): error TS18048: 'dune.subtitle' is possibly 'undefined'.
```

The correct version, with everything from this lesson: both marks, a second interface that extends the first, and one function that accepts either.

```typescript
// catalog.ts
interface Book {
  readonly id: string;
  title: string;
  author: string;
  price: number;
  subtitle?: string;
}

interface Ebook extends Book {
  sizeMb: number;
}

function describe(book: Book): string {
  let name = book.title;
  if (book.subtitle !== undefined) {
    name = name + ": " + book.subtitle;
  }
  return name + " by " + book.author + ", $" + book.price.toFixed(2);
}

const dune: Book = {
  id: "dune",
  title: "Dune",
  author: "Frank Herbert",
  price: 12.99,
};

const frankenstein: Book = {
  id: "frankenstein",
  title: "Frankenstein",
  author: "Mary Shelley",
  price: 8.75,
  subtitle: "The Modern Prometheus",
};

const odyssey: Ebook = {
  id: "the-odyssey",
  title: "The Odyssey",
  author: "Homer",
  price: 10,
  sizeMb: 2,
};

const catalog: Book[] = [dune, frankenstein, odyssey];
const lines = catalog.map((book) => describe(book));

for (const line of lines) {
  console.log(line);
}
```

**What the code does**

- **Lines 1-7**: The Book shape, with a readonly id and an optional subtitle.
- **Lines 9-11**: An Ebook is a Book with a file size.
- **Line 13**: The parameter is a Book, so the body may use exactly the properties a Book has.
- **Lines 15-17**: The subtitle is checked before it is used.
- **Line 18**: price is known to be a number, so toFixed is allowed.
- **Lines 21-26**: A book without a subtitle.
- **Lines 28-34**: A book with one.
- **Lines 36-42**: An Ebook, with every Book property and sizeMb.
- **Line 44**: An array of Book. The Ebook is accepted, because it has everything a Book has.
- **Line 45**: A callback with no annotation; book is inferred as Book.
- **Output**: Three lines. Only the second book has a subtitle, so only that line shows one.

**Output**

```text
Dune by Frank Herbert, $12.99
Frankenstein: The Modern Prometheus by Mary Shelley, $8.75
The Odyssey by Homer, $10.00
```

The compiler accepts the file.

```bash
# check-catalog.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict catalog.ts
```

**Output**

```text
(no output)
```

A lookup table of stock counts by book id, named with a type alias. Line 6 stores text where a count belongs.

```typescript
// stock.ts
type Stock = { [id: string]: number };

const stock: Stock = { dune: 4, frankenstein: 0 };

stock["moby-dick"] = 2;
stock.dune = "four";
```

**What the code does**

- **Line 1**: A type alias for an object with any string keys and number values.
- **Line 3**: Two entries to start with.
- **Line 5**: A new key, added later. The type allows any string key.
- **Line 6**: Text given to a value that must be a number.

New keys are allowed. A value of the wrong type is not.

```bash
# check-stock.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict stock.ts
```

**Output**

```text
stock.ts(6,1): error TS2322: Type 'string' is not assignable to type 'number'.
```

The corrected file runs. Its last line asks for a book that is not in the table.

```typescript
// stock.ts
type Stock = { [id: string]: number };

const stock: Stock = { dune: 4, frankenstein: 0 };

stock["moby-dick"] = 2;
stock.dune = 3;

console.log(stock);
console.log(stock["the-odyssey"]);
```

**What the code does**

- **Line 6**: A number this time.
- **Line 8**: The whole table.
- **Line 9**: A key that was never added.
- **Output**: The last line is undefined. The checker treats every lookup in this table as a number, so a missing key is the one thing an index signature does not protect you from.

**Output**

```text
{ dune: 3, frankenstein: 0, 'moby-dick': 2 }
undefined
```

For the browser, `catalog.js`: the same file as `catalog.ts`, written by hand without its types, which is the JavaScript it becomes. Both interfaces are gone completely.

```javascript
// catalog.js
function describe(book) {
  let name = book.title;
  if (book.subtitle !== undefined) {
    name = name + ": " + book.subtitle;
  }
  return name + " by " + book.author + ", $" + book.price.toFixed(2);
}

const dune = {
  id: "dune",
  title: "Dune",
  author: "Frank Herbert",
  price: 12.99,
};

const frankenstein = {
  id: "frankenstein",
  title: "Frankenstein",
  author: "Mary Shelley",
  price: 8.75,
  subtitle: "The Modern Prometheus",
};

const odyssey = {
  id: "the-odyssey",
  title: "The Odyssey",
  author: "Homer",
  price: 10,
  sizeMb: 2,
};

const catalog = [dune, frankenstein, odyssey];
const lines = catalog.map((book) => describe(book));

for (const line of lines) {
  console.log(line);
}
```

**What the code does**

- **Line 1**: The file now starts at the function. The two interfaces left nothing behind.
- **Lines 9-30**: The three objects are unchanged apart from the missing type names.
- **Line 32**: The array has no annotation either.

A page loads that file and a second script, with a few lines of CSS for the cards.

```html
<!-- catalog.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <style>
      .book { border: 2px solid #483d8b; border-radius: 8px; padding: 8px 12px; margin: 8px 0; }
    </style>
    <script src="catalog.js" defer></script>
    <script src="page.js" defer></script>
  </head>
  <body>
    <h2>Catalog</h2>
    <div id="catalog"></div>
  </body>
</html>
```

**What the code does**

- **Lines 5-7**: One rule that draws a border around each card.
- **Line 8**: The JavaScript that catalog.ts became.
- **Line 9**: A second script that builds the cards.
- **Line 13**: An empty container.

The second script is ordinary DOM code. It calls `describe` once per book.

```javascript
// page.js
const container = document.querySelector("#catalog");
for (const book of catalog) {
  const card = document.createElement("article");
  card.className = "book";
  card.textContent = describe(book);
  container.append(card);
}
```

**What the code does**

- **Line 1**: Find the empty container.
- **Lines 2-7**: For each book, create a card, give it the class, set its text from describe, and add it.

Three cards, one per object, and the same three lines in the console. The subtitle appears only on the book that has one.

![Objects that passed the Book check, rendered as cards.](figures/fig-03.jpg)

*Objects that passed the Book check, rendered as cards.*

## Try it yourself

Create `project.ts` with an interface `Project` that has a `title`, a `summary`, a `tag`, all strings, and an optional `image`. Create the three portfolio projects, Recipe Box, Weather Now, and Quick Notes, in an array of type `Project[]`. Misspell one property name, check the file, then fix it and print each title with its tag.

## Common mistakes

- Reading an optional property as if it were always there. `book.subtitle.toUpperCase()` is refused until you compare the property with `undefined`.
- Treating `readonly` as protection in the running program. It is a type, so it is erased. It stops your own code at check time and does nothing once the code runs.
- Trusting a lookup in an index signature. The checker says the result is a number even when the key does not exist, and the real value is `undefined`.

## What's next

- An interface names the shape of an object: its property names and their types.
- `?` makes a property optional, `readonly` forbids assigning to it, and `extends` builds one interface on another.
- Use `interface` for object shapes and `type` for other types. An index signature types a lookup table.

Every type so far has said that a value is one thing. Real data is often one of several: a price that is a number or missing, a tag that is one of three exact words. The next lesson covers types with alternatives, and how to find out which one you are holding.

---

The code from this lesson is in this folder: [`catalog.html`](catalog.html), [`catalog.js`](catalog.js), [`catalog.ts`](catalog.ts), [`marks.ts`](marks.ts), [`page.js`](page.js), [`shapes.ts`](shapes.ts), [`stock.ts`](stock.ts).

← [Typing functions](../../5-typescript/85-typing-functions) · [Contents](../../README.md) · [Unions and narrowing](../../5-typescript/87-unions-and-narrowing) →
