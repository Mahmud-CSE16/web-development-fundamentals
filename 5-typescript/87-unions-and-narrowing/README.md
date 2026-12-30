# Unions and narrowing

Lesson 87 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/87-unions-and-narrowing)

[![Watch the video: Unions and narrowing](figures/video.jpg)](https://www.youtube.com/watch?v=NI_trv7Cwx8)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=NI_trv7Cwx8)** · 15 min · available from 1 March 2027, 00:00 UTC

> In this lesson you'll model values that can be one of several things, narrow them safely, and see why unions usually replace enums.

## What you'll learn

- Write a union type for a value that can be one of several types
- Narrow a union with a check, so the compiler knows which type you are holding
- Limit a value to a fixed list of exact strings with literal types
- Model "one of several situations" as a discriminated union and handle each case
- Explain why a union of literals usually replaces an `enum`

## Concept

A `union type` says a value is one of several types. You write the types with a vertical bar between them, and read the bar as "or". You have used one already without the name: an optional `note?: string` is a string or `undefined`.

```mermaid
flowchart LR
  A["12.99"] --> C["price: number | string"]
  B["'12.99' as text"] --> C
  D["true"] -. refused .-> C
```

*A union accepts each of its members and nothing else.*

Holding a union, you do not know which member you have. So the checker allows only what is safe for every member. A method that exists on a number and not on a string is refused, because the value might be the string.

| Call           | On a number | On a string | On the union |
|----------------|-------------|-------------|--------------|
| `toFixed(2)`   | Works       | Crashes     | Refused      |
| `toUpperCase()`| Crashes     | Works       | Refused      |
| `toString()`   | Works       | Works       | Allowed      |

To do more, you find out which member you have, with an ordinary JavaScript check. The checker follows your `if`: inside it the type is smaller than before. This is `narrowing`, and it is what made the `undefined` checks in the last two lessons work.

```mermaid
flowchart TD
  A["price: number | string"] --> B{Is typeof price number?}
  B -- yes --> C[Here price is a number]
  B -- no --> D[Here price is a string]
```

*One check splits the union. Each branch knows more than the code before it.*

A check that the compiler understands in this way is called a `type guard`. Three kinds cover most code.

| Type guard                       | What it tells the compiler               |
|----------------------------------|------------------------------------------|
| `typeof price === "number"`      | Which primitive type this is             |
| `note === undefined`             | Whether the value is missing             |
| `state.status === "ready"`       | Which object shape this is               |

A type can also be one exact value. `"CSS"` used as a type is a `literal type`: the only string it accepts is that one. On its own it is of little use, but a union of literals is a closed list of allowed words, and a misspelled word is then a type error.

| Value passed as a `Tag` | Accepted?                             |
|-------------------------|---------------------------------------|
| `"CSS"`                 | Yes, it is in the list                |
| `"css"`                 | No, capital letters count             |
| `"Python"`              | No, it is not in the list             |
| Any `string` variable   | No, it could hold anything            |

Unions of object shapes describe a thing that is in one of several situations. Give every shape the same property, holding a different literal in each. Checking that one property tells the compiler which shape it has. This pattern is a `discriminated union`, and the shared property is its tag.

| `status`    | The object also has | The situation             |
|-------------|---------------------|---------------------------|
| `"loading"` | Nothing else        | Still waiting             |
| `"ready"`   | `books`             | The catalog arrived       |
| `"failed"`  | `message`           | Something went wrong      |

TypeScript has an older feature for a fixed list of names, the `enum`. Unlike every other type in this course, an enum is not erased: it becomes a real object in the JavaScript. Node only removes types, so it cannot run a file that contains one. A union of literals does the same job and disappears like any other type, which is why new code usually prefers it.

| Question                             | Union of literals | `enum`                |
|--------------------------------------|-------------------|-----------------------|
| Erased before the code runs?         | Yes               | No, it creates an object |
| Runs in Node directly?               | Yes               | No                    |
| Accepts the plain string `"CSS"`?    | Yes               | No                    |

## Code

A price that may be a number or text, and a body that treats it as a number. The last line passes a value that is neither.

```typescript
// price.ts
function formatPrice(price: number | string): string {
  return "$" + price.toFixed(2);
}

console.log(formatPrice(12.99));
console.log(formatPrice("12.99"));
console.log(formatPrice(true));
```

**What the code does**

- **Line 1**: The parameter is a number or a string.
- **Line 2**: toFixed, which only a number has.
- **Lines 5-6**: Two calls the union allows.
- **Line 7**: A boolean, which is not a member of the union.

Two errors. The first has a second, indented line that names the member causing the trouble.

```bash
# check-price.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict price.ts
```

**Output**

```text
price.ts(2,22): error TS2339: Property 'toFixed' does not exist on type 'string | number'.
  Property 'toFixed' does not exist on type 'string'.
price.ts(7,25): error TS2345: Argument of type 'boolean' is not assignable to parameter of type 'string | number'.
```

The fix is a `typeof` check. Each branch handles one member of the union.

```typescript
// price.ts
function formatPrice(price: number | string): string {
  if (typeof price === "number") {
    return "$" + price.toFixed(2);
  }
  return "$" + Number(price).toFixed(2);
}

console.log(formatPrice(12.99));
console.log(formatPrice("8.5"));
```

**What the code does**

- **Lines 2-4**: Inside the if, price is a number, so toFixed is allowed.
- **Line 5**: After the if, the number case has already returned. Only string is left, and it is converted first.
- **Lines 7-8**: One call for each member.
- **Output**: Both come out in the same format, whichever type went in.

**Output**

```text
$12.99
$8.50
```

Literal types. `Tag` is a list of three exact strings. The function compares against a misspelled one, and the call passes one in lowercase.

```typescript
// tags.ts
type Tag = "HTML" | "CSS" | "JavaScript";

function badge(tag: Tag): string {
  if (tag === "Javascript") {
    return "[JS]";
  }
  return "[" + tag + "]";
}

console.log(badge("css"));
```

**What the code does**

- **Line 1**: A type alias for a union of three literal types.
- **Line 3**: The parameter accepts only those three strings.
- **Line 4**: A comparison with Javascript, written with a small s.
- **Line 10**: A call with css in lowercase.

Both spellings are caught: the comparison that can never be true, and the argument that is not in the list.

```bash
# check-tags.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict tags.ts
```

**Output**

```text
tags.ts(4,7): error TS2367: This comparison appears to be unintentional because the types 'Tag' and '"Javascript"' have no overlap.
tags.ts(10,19): error TS2345: Argument of type '"css"' is not assignable to parameter of type 'Tag'.
```

A discriminated union for the catalog request from the bookshop project. The first function reads `books` without checking the status. The second handles two of the three situations.

```typescript
// state.ts
interface Book {
  title: string;
  price: number;
}

type CatalogState =
  | { status: "loading" }
  | { status: "ready"; books: Book[] }
  | { status: "failed"; message: string };

function count(state: CatalogState): number {
  return state.books.length;
}

function describe(state: CatalogState): string {
  switch (state.status) {
    case "loading":
      return "Loading the catalog...";
    case "ready":
      return state.books.length + " books found";
  }
}
```

**What the code does**

- **Lines 1-4**: The shape of a book.
- **Lines 6-9**: Three object shapes joined into one type. Each has a status with a different literal. The bar in front of the first is optional and keeps the lines aligned.
- **Lines 11-13**: books is read straight away, though only the ready shape has it.
- **Lines 15-22**: A switch on the status, with no case for failed.
- **Lines 19-20**: Inside the ready case, reading books is allowed.

The first error is for the unchecked property. The second is the one to remember: a forgotten case is reported at the function's return type.

```bash
# check-state.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict state.ts
```

**Output**

```text
state.ts(12,16): error TS2339: Property 'books' does not exist on type 'CatalogState'.
  Property 'books' does not exist on type '{ status: "loading"; }'.
state.ts(15,41): error TS2366: Function lacks ending return statement and return type does not include 'undefined'.
```

The complete version: one case per situation, and three states to try it on.

```typescript
// status.ts
interface Book {
  title: string;
  price: number;
}

type CatalogState =
  | { status: "loading" }
  | { status: "ready"; books: Book[] }
  | { status: "failed"; message: string };

function describe(state: CatalogState): string {
  switch (state.status) {
    case "loading":
      return "Loading the catalog...";
    case "ready":
      return state.books.length + " books found";
    case "failed":
      return "Could not load: " + state.message;
  }
}

const states: CatalogState[] = [
  { status: "loading" },
  {
    status: "ready",
    books: [
      { title: "Dune", price: 12.99 },
      { title: "Frankenstein", price: 8.75 },
    ],
  },
  { status: "failed", message: "the server did not answer" },
];

for (const state of states) {
  console.log(state.status + ": " + describe(state));
}
```

**What the code does**

- **Lines 6-9**: The same three situations.
- **Line 12**: The switch looks at the tag.
- **Lines 13-14**: Loading has no other properties, and the code uses none.
- **Lines 15-16**: In the ready case, books exists.
- **Lines 17-18**: In the failed case, message exists.
- **Lines 22-32**: One object for each situation. Each must match its shape exactly.
- **Lines 34-36**: Describe every state.
- **Output**: Each state produced its own message, read from the properties that state has.

**Output**

```text
loading: Loading the catalog...
ready: 2 books found
failed: Could not load: the server did not answer
```

The compiler confirms that every case returns a string.

```bash
# check-status.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict status.ts
```

**Output**

```text
(no output)
```

Now the enum, for comparison. This file is not run by the lesson's runner; it is only written to disk.

```typescript
// tag-enum.ts
enum Tag {
  Html = "HTML",
  Css = "CSS",
  JavaScript = "JavaScript",
}

console.log(Tag.Css);
```

**What the code does**

- **Lines 1-5**: An enum with three members, each given a string.
- **Line 7**: Tag.Css is read like a property of an object, because at run time it is one.

Hand that file to Node. It cannot remove an enum, because an enum is code, and it stops before running anything.

```bash
# run-enum.sh
node tag-enum.ts
```

**Output**

```text
file://tag-enum.ts:1
  > enum Tag {
      Html = "HTML",
      Css = "CSS",
      JavaScript = "JavaScript",
  > }

SyntaxError [ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX]: TypeScript enum is not supported in strip-only mode
    at parseTypeScript (node:internal/modules/typescript:57:40)
    at processTypeScriptCode (node:internal/modules/typescript:129:37)
    at Object.stripTypeScriptModuleTypes (node:internal/modules/typescript:172:22)
    at Module._compile (node:internal/modules/cjs/loader:1922:32)
    at Object..js (node:internal/modules/cjs/loader:2108:10)
    at Module.load (node:internal/modules/cjs/loader:1690:32)
    at Module._load (node:internal/modules/cjs/loader:1480:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:171:5)
    at node:internal/main/run_main_module:33:47 {
  code: 'ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX'
}

Node.js v26.13.1
```

For the browser, `status.js`: `status.ts` written by hand with the interface, the union, and the annotations removed, which is the JavaScript it becomes.

```javascript
// status.js
function describe(state) {
  switch (state.status) {
    case "loading":
      return "Loading the catalog...";
    case "ready":
      return state.books.length + " books found";
    case "failed":
      return "Could not load: " + state.message;
  }
}

const states = [
  { status: "loading" },
  {
    status: "ready",
    books: [
      { title: "Dune", price: 12.99 },
      { title: "Frankenstein", price: 8.75 },
    ],
  },
  { status: "failed", message: "the server did not answer" },
];

for (const state of states) {
  console.log(state.status + ": " + describe(state));
}
```

**What the code does**

- **Line 1**: The first ten lines of types are gone, and so is the annotation on the parameter.
- **Lines 2-9**: The switch is unchanged. Narrowing is done with ordinary JavaScript checks.
- **Lines 12-22**: The same three objects.

A page loads it, with one color for each status.

```html
<!-- status.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <style>
      .ready { color: seagreen; }
      .failed { color: firebrick; }
    </style>
    <script src="status.js" defer></script>
    <script src="page.js" defer></script>
  </head>
  <body>
    <h2>Catalog status</h2>
    <div id="states"></div>
  </body>
</html>
```

**What the code does**

- **Lines 5-8**: Green text for ready, red for failed. Loading keeps the default color.
- **Line 9**: The JavaScript that status.ts became.
- **Line 10**: A second script that fills the page.
- **Line 14**: An empty container.

The second script is ordinary DOM code. It uses the status as a class name.

```javascript
// page.js
const container = document.querySelector("#states");
for (const state of states) {
  const line = document.createElement("p");
  line.className = state.status;
  line.textContent = describe(state);
  container.append(line);
}
```

**What the code does**

- **Line 1**: Find the empty container.
- **Lines 2-7**: For each state, create a paragraph, use the status as its class, and set its text from describe.

Three situations, three messages. The console shows the lines that `status.js` logged.

![Each state of the catalog, described by the same function.](figures/fig-03.jpg)

*Each state of the catalog, described by the same function.*

## Try it yourself

Create `filter.ts` with `type Tag = "HTML" | "CSS" | "JavaScript"` and a function `color(tag: Tag): string` that uses a `switch` to return a different color name for each tag. Check it. Then add `"TypeScript"` to the union, check again, and read where the compiler sends you.

## Common mistakes

- Using a union value before narrowing it. The compiler allows only what every member supports, so check with `typeof` or a comparison first.
- Typing a fixed list of words as `string`. Then `"css"` and `"CSS"` are both accepted, and the typo survives until the page looks wrong. Use a union of literals.
- Leaving out the shared tag property in a union of objects. Without a property that differs in each shape, the compiler has nothing simple to narrow on.

## What's next

- `A | B` means one or the other, and only what both support is allowed until you narrow.
- A check such as `typeof`, a comparison, or a `switch` on a tag narrows the type inside its branch.
- A union of string literals is a closed list of values. It is erased like any type, which an `enum` is not.

Unions describe data that varies. The next lesson returns to something from the JavaScript segment, classes, and adds what TypeScript brings to them: who may read a field, which fields may change, and which class syntax Node can run as it is.

---

The code from this lesson is in this folder: [`page.js`](page.js), [`price.ts`](price.ts), [`state.ts`](state.ts), [`status.html`](status.html), [`status.js`](status.js), [`status.ts`](status.ts), [`tag-enum.ts`](tag-enum.ts), [`tags.ts`](tags.ts).

← [Object types and interfaces](../../5-typescript/86-object-types-and-interfaces) · [Contents](../../README.md) · [Classes in TypeScript](../../5-typescript/88-classes-in-typescript) →
