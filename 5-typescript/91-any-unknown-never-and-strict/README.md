# any, unknown, never, and strict mode

Lesson 91 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/91-any-unknown-never-and-strict)

[![Watch the video: any, unknown, never, and strict mode](figures/video.jpg)](https://www.youtube.com/watch?v=yQtvJfLNE9I)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=yQtvJfLNE9I)** · 15 min · available from 3 March 2027, 00:00 UTC

> In this lesson you'll learn why any switches safety off, when to use unknown and never, and how strict mode handles null.

## What you'll learn

- Explain why `any` switches type checking off, and spot where it gets into your code
- Use `unknown` for a value you have not checked yet, and narrow it before use
- Say what a type assertion with `as` does and does not do
- Use `never` to make the compiler tell you about a forgotten case
- Describe what strict mode adds, and handle values that may be `null` or `undefined`

## Concept

`any` is a type that means "do not check this". A value of type `any` can be called, read from, or assigned to anything, and the compiler stays silent. Think of a parcel at customs with a sticker that says "do not inspect". It is waved through, whatever is inside.

| With an `any` value you write | The compiler says |
|---|---|
| `book.titel` (a typo) | Nothing |
| `book.price.toUpperCase()` | Nothing |
| `const total: number = book` | Nothing |

You do not have to write `any` to get one. `JSON.parse` returns `any`, because the compiler cannot read a string that only exists while the program runs. And `any` spreads: whatever you compute from it is `any` too, so one unchecked value can quietly disable checking along a whole chain of code.

```mermaid
flowchart LR
  A["JSON.parse(text)"] -->|any| B[book]
  B -->|any| C[book.titel]
  C -->|any| D[The page shows undefined]
```

*One any at the start, and nothing after it is checked.*

`unknown` is the safe way to say the same thing. It also accepts every value, but it means "I do not know what this is yet", so the compiler refuses to let you use it until you have checked. It is the parcel with no sticker: it has to be opened and inspected before it goes any further.

| Question | `any` | `unknown` |
|---|---|---|
| Accepts every value? | Yes | Yes |
| Usable without a check? | Yes | No |
| Typos caught after that? | No | Yes, once narrowed |

A type assertion, written `as Book`, is you telling the compiler what a value is. It is not a check. Nothing runs, nothing is inspected, and if you are wrong the compiler will never know. Narrowing with an `if` is the opposite: real code that looks at the value while the program runs.

```mermaid
flowchart LR
  A[A value of unknown shape] -->|an if check| B[Inspected at run time]
  A -->|"as Book"| C[Not inspected by anyone]
```

*Narrowing looks at the value. An assertion only changes the label.*

`never` is the type with no values at all. It is what is left when every possibility has been ruled out. That sounds useless, and it is the opposite: assign a value to a `never` variable at the end of a `switch`, and the compiler reports an error the day someone adds a case you have not handled.

```mermaid
flowchart TD
  A["format: paperback | hardcover | ebook"] --> B[case paperback]
  A --> C[case hardcover]
  A --> D[case ebook]
  A --> E["default: nothing left, so never"]
```

*After every case is handled, the type that remains is never.*

Strict mode is a group of checks that travel together under the `--strict` flag. In the TypeScript version this course uses it is already on when you write nothing; older versions had it off, which is why many projects state it. Two of its checks matter most, and a third, stricter one has to be switched on separately.

| Check | What it stops |
|---|---|
| `noImplicitAny` | A parameter with no type silently becoming `any` |
| `strictNullChecks` | Using a value that may be `null` or `undefined` as if it were there |
| `noUncheckedIndexedAccess` | Trusting a key that may not exist. Not part of `--strict` |

With null checks on, "maybe missing" is part of the type, such as `Book | undefined`, and you have three tools to deal with it. An `if` rules the missing case out. `?.` reads a property only when the value exists, and gives `undefined` otherwise. `??` supplies a default when the left side is `null` or `undefined`.

| Tool | Example | Result when the book is missing |
|---|---|---|
| Narrowing | `if (book !== undefined)` | The block is skipped |
| Optional chaining | `book?.price` | `undefined`, no crash |
| Default value | `book?.price ?? 0` | `0` |

## Code

Two ways to silence the compiler, in one file. The text arriving from outside has a misspelled field and a price that is a string, the kind of thing real data does.

```typescript
// quiet.ts
interface Book {
  title: string;
  price: number;
}

const text = '{"titel": "Dune", "price": "12.99"}';

const loose: any = JSON.parse(text);
const total: number = loose.price + 1;
console.log(loose.title, total);

const trusted = JSON.parse(text) as Book;
console.log(trusted.title, trusted.price + 1);
```

**What the code does**

- **Lines 1-4**: What a book should look like.
- **Line 6**: What actually arrived. The key is spelled titel, and the price is in quotes, so it is a string.
- **Line 8**: The parsed result, typed as any.
- **Line 9**: Add one to the price and store it in a variable annotated as a number.
- **Line 10**: Print the title and the total.
- **Line 12**: The same parse, this time with an assertion: as Book.
- **Line 13**: Print the same two things from the asserted value.

Check the file, then run it.

```bash
# try-quiet.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict quiet.ts && echo "tsc: no errors"
node quiet.ts
```

**Output**

```text
tsc: no errors
undefined 12.991
undefined 12.991
```

The compiler passed a file whose output is wrong twice. The title is `undefined`, and a string plus one gave the text `12.991` inside a variable the code calls a number. Here is the first half again with `unknown` in place of `any`.

```typescript
// careful.ts
const text = '{"titel": "Dune", "price": "12.99"}';

const data: unknown = JSON.parse(text);
const total: number = data.price + 1;
console.log(data.title, total);
```

**What the code does**

- **Line 1**: The same text.
- **Line 3**: The parsed result, typed as unknown.
- **Lines 4-5**: The same two uses as before.

```bash
# check-careful.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict careful.ts
```

**Output**

```text
careful.ts(4,23): error TS18046: 'data' is of type 'unknown'.
careful.ts(5,13): error TS18046: 'data' is of type 'unknown'.
```

Every use is refused until the value has been inspected. This function does the inspection and always returns a string.

```typescript
// safe.ts
function readTitle(value: unknown): string {
  if (typeof value === "string") {
    return value;
  }
  if (
    typeof value === "object" &&
    value !== null &&
    "title" in value &&
    typeof value.title === "string"
  ) {
    return value.title;
  }
  return "Untitled";
}

console.log(readTitle(JSON.parse('{"title": "Dune"}')));
console.log(readTitle(JSON.parse('{"titel": "Dune"}')));
console.log(readTitle("Emma"));
console.log(readTitle(42));
```

**What the code does**

- **Line 1**: The parameter is unknown, so callers may pass anything.
- **Lines 2-4**: If it is a string, it is the title. Inside this block the compiler treats value as a string.
- **Lines 5-10**: Four checks joined with and. It is an object, it is not null, it has a key named title, and that title is a string.
- **Line 11**: Only after all four does the compiler allow value.title, and it knows the result is a string.
- **Line 13**: Everything else gets a fallback.
- **Lines 16-19**: Four calls: a good object, an object with the misspelled key, a plain string, and a number.
- **Output**: The good object gives Dune. The misspelled one gives Untitled, where the any version printed undefined. The string comes straight back, and the number falls through to Untitled.

**Output**

```text
Dune
Untitled
Emma
Untitled
```

Now `never`. Shipping cost depends on the format of the book, and the `default` branch claims that no format is left.

```typescript
// formats.ts
type Format = "paperback" | "hardcover" | "ebook";

function shipping(format: Format): number {
  switch (format) {
    case "paperback":
      return 3;
    case "hardcover":
      return 5;
    case "ebook":
      return 0;
    default: {
      const unreachable: never = format;
      return unreachable;
    }
  }
}

console.log(shipping("paperback"), shipping("ebook"));
```

**What the code does**

- **Line 1**: Three formats, as a union of string literals.
- **Lines 4-10**: One case for each. After each case the compiler removes that literal from what format can still be.
- **Lines 11-14**: In the default branch all three are gone, so format has the type never, and assigning it to a never variable is allowed.
- **Line 17**: Two calls.
- **Output**: Three for a paperback and zero for an ebook.

**Output**

```text
3 0
```

Months later the shop starts selling audiobooks. Someone adds the word to the union and forgets the function.

```typescript
// audio.ts
type Format = "paperback" | "hardcover" | "ebook" | "audiobook";

function shipping(format: Format): number {
  switch (format) {
    case "paperback":
      return 3;
    case "hardcover":
      return 5;
    case "ebook":
      return 0;
    default: {
      const unreachable: never = format;
      return unreachable;
    }
  }
}
```

**What the code does**

- **Line 1**: The only change in the file: a fourth format.
- **Lines 4-10**: The same three cases.
- **Lines 11-14**: The default branch is untouched, and it is no longer true that nothing is left.

```bash
# check-audio.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict audio.ts
```

**Output**

```text
audio.ts(12,13): error TS2322: Type '"audiobook"' is not assignable to type 'never'.
```

Last, strict mode and missing values. This file has a parameter with no type and uses the result of `find` without checking it.

```typescript
// nulls.ts
interface Book {
  id: string;
  title: string;
  price: number;
}

const catalog: Book[] = [
  { id: "dune", title: "Dune", price: 12.99 },
  { id: "frankenstein", title: "Frankenstein", price: 8.75 },
];

function shout(text) {
  return text.toUpperCase();
}

const book = catalog.find((item) => item.id === "emma");
console.log(shout(book.title));
```

**What the code does**

- **Lines 1-10**: The Book shape and a catalog of two.
- **Lines 12-14**: A function whose parameter has no type annotation.
- **Line 16**: Look for a book with the id emma. There is none, and find returns undefined when nothing matches.
- **Line 17**: Read the title of the result anyway.

```bash
# check-nulls.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict nulls.ts
```

**Output**

```text
nulls.ts(12,16): error TS7006: Parameter 'text' implicitly has an 'any' type.
nulls.ts(17,19): error TS18048: 'book' is possibly 'undefined'.
```

Switch strict mode off, and the same file passes. Then run it.

```bash
# loose.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict false nulls.ts && echo "tsc: no errors"
node nulls.ts 2>&1 | grep TypeError
```

**Output**

```text
tsc: no errors
TypeError: Cannot read properties of undefined (reading 'title')
```

Without strict mode the compiler said nothing and the program crashed. The fixed version types the parameter and handles the missing book three ways.

```typescript
// lookup.ts
interface Book {
  id: string;
  title: string;
  price: number;
}

const catalog: Book[] = [
  { id: "dune", title: "Dune", price: 12.99 },
  { id: "frankenstein", title: "Frankenstein", price: 8.75 },
];

function shout(text: string): string {
  return text.toUpperCase();
}

function titleOf(id: string): string {
  const book = catalog.find((item) => item.id === id);
  if (book === undefined) {
    return "No book with that id";
  }
  return shout(book.title);
}

console.log(titleOf("dune"));
console.log(titleOf("emma"));

const missing = catalog.find((item) => item.id === "emma");
console.log(missing?.price);
console.log(missing?.price ?? 0);
```

**What the code does**

- **Lines 12-14**: The parameter now has a type, so it is no longer an implicit any.
- **Lines 16-17**: The result of find is a Book or undefined.
- **Lines 18-20**: Deal with undefined first and leave the function.
- **Line 21**: From here on the compiler knows book is a Book, so book.title is allowed.
- **Lines 24-25**: One id that exists and one that does not.
- **Line 27**: The missing book again, kept in a variable.
- **Line 28**: Optional chaining. Because missing is undefined, the whole expression is undefined and nothing crashes.
- **Line 29**: The same, with a default of zero after the two question marks.
- **Output**: The title in capitals, the message for the unknown id, then undefined from the optional chain and zero from the default.

**Output**

```text
DUNE
No book with that id
undefined
0
```

One gap is left, and strict mode does not close it. An object with an index signature accepts any string as a key, and the compiler types every read as a number, even for a key that was never stored.

```typescript
// stock.ts
const stock: { [id: string]: number } = { dune: 5, frankenstein: 2 };

const copies = stock["emma"];
console.log(copies.toFixed(0));
```

Check it twice: with `--strict` alone, then with the extra flag `--noUncheckedIndexedAccess`.

```bash
# check-stock.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict stock.ts && echo "strict alone: no errors"
npx -y -p typescript@7.0.2 tsc --noEmit --strict --noUncheckedIndexedAccess stock.ts
```

**Output**

```text
strict alone: no errors
stock.ts(4,13): error TS18048: 'copies' is possibly 'undefined'.
```

With the flag on, every read by key is a number or `undefined`, and the fix is the check you already know.

```typescript
// counts.ts
const stock: { [id: string]: number } = { dune: 5, frankenstein: 2 };

function copiesOf(id: string): number {
  const copies = stock[id];
  if (copies === undefined) {
    return 0;
  }
  return copies;
}

console.log(copiesOf("dune"), copiesOf("emma"));
```

**What the code does**

- **Line 1**: The same stock object, with an index signature.
- **Lines 3-4**: Read the count for an id. With the flag on, the type is number or undefined.
- **Lines 5-7**: Rule out undefined and answer zero for a book that is not stocked.
- **Line 8**: Here the compiler knows it is a number.
- **Line 10**: One id that is in the object and one that is not.
- **Output**: Five copies of the first, and zero for the id that has no entry.

```bash
# check-counts.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict --noUncheckedIndexedAccess counts.ts && echo "tsc: no errors"
node counts.ts
```

**Output**

```text
tsc: no errors
5 0
```

The lookup on a page of the shop. `app.js` is `titleOf` from `lookup.ts` with the types removed by hand, connected to a text box and a button.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Find a book</title>
    <style>
      body { font-family: system-ui, sans-serif; margin: 24px; }
      h1 { color: darkslateblue; }
      input, button { font-size: 1rem; padding: 6px 10px; }
      #result { font-size: 1.2rem; }
    </style>
  </head>
  <body>
    <h1>Find a book</h1>
    <input id="book-id" value="dune" aria-label="Book id">
    <button id="find">Find</button>
    <p id="result"></p>
    <script src="app.js"></script>
  </body>
</html>
```

**What the code does**

- **Lines 13-15**: A heading, a text box that starts with the id dune, and a button.
- **Line 16**: An empty paragraph for the answer.
- **Line 17**: The JavaScript file.

```javascript
// app.js
const catalog = [
  { id: "dune", title: "Dune", price: 12.99 },
  { id: "frankenstein", title: "Frankenstein", price: 8.75 },
];

function titleOf(id) {
  const book = catalog.find((item) => item.id === id);
  if (book === undefined) {
    return "No book with that id";
  }
  return book.title.toUpperCase();
}

const input = document.querySelector("#book-id");
const result = document.querySelector("#result");

function show() {
  result.textContent = titleOf(input.value);
}

document.querySelector("#find").addEventListener("click", show);
show();
```

**What the code does**

- **Lines 1-4**: The catalog.
- **Lines 6-12**: The lookup. The check for undefined is still here, because it is ordinary JavaScript. Only the annotations were removed.
- **Lines 14-15**: The text box and the result paragraph.
- **Lines 17-19**: Look up whatever is in the box and show the answer.
- **Lines 21-22**: Run the lookup on every click, and once when the page loads.

The page as it loads, with an id that exists in the box.

![The lookup finds Dune.](figures/fig-04.jpg)

*The lookup finds Dune.*

The same page after typing `emma` into the box and clicking the button. The missing book produces a message, not a crash.

![An id that does not exist gets a clear answer.](figures/fig-05.jpg)

*An id that does not exist gets a clear answer.*

## Try it yourself

Change `readTitle` in `safe.ts` into `readPrice`: it takes an `unknown` and returns the price when the value is an object with a numeric `price`, and `0` otherwise. Call it with a good object, an object whose price is a string, and `null`. Then add `"audiobook"` to `formats.ts` and fix the error the compiler gives you.

## Common mistakes

- Writing `any` to make an error go away. The error does go away, together with every later check on that value. Write `unknown` and narrow it, or fix the type the error complains about.
- Treating `as Book` as a check. It changes what the compiler believes and nothing else. If the data is wrong, the program carries on with the wrong data.
- Silencing a null error with an exclamation mark, as in `book!.title`. The `!` says "this is never missing" and removes the check, so the crash comes back the day you are wrong. Handle the missing case with an `if`, `?.`, or `??`.

## What's next

- `any` turns checking off and spreads. `unknown` accepts everything and makes you check before use.
- `as` is a promise, not a check. `never` in a `default` branch makes the compiler find unhandled cases.
- Strict mode stops implicit `any` and makes `null` and `undefined` part of the type, to be handled with `if`, `?.`, or `??`.

The place where "maybe missing" matters most is the page itself. Every time you ask the document for an element, the honest answer is "that element, or nothing". The next lesson types the DOM: elements, events, and the element that is not there.

---

The code from this lesson is in this folder: [`app.js`](app.js), [`audio.ts`](audio.ts), [`careful.ts`](careful.ts), [`counts.ts`](counts.ts), [`formats.ts`](formats.ts), [`index.html`](index.html), [`lookup.ts`](lookup.ts), [`nulls.ts`](nulls.ts), [`quiet.ts`](quiet.ts), [`safe.ts`](safe.ts), [`stock.ts`](stock.ts).

← [Utility types](../../5-typescript/90-utility-types) · [Contents](../../README.md) · [Typing the DOM](../../5-typescript/92-typing-the-dom) →
