# Typing API data

Lesson 94 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/94-typing-api-data)

[![Watch the video: Typing API data](figures/video.jpg)](https://www.youtube.com/watch?v=7yBSglS8Yug)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=7yBSglS8Yug)** · 14 min · available from 4 March 2027, 12:00 UTC

> In this lesson you'll type the result of a fetch call, and learn why data from outside still has to be checked at run time.

## What you'll learn

- Type a function that fetches data, including the `Promise` it returns
- Explain why an annotation on fetched data is a claim and not a check
- Show what happens when a server sends data that does not match the type
- Receive outside data as `unknown` so the compiler demands a check
- Write a type guard that checks data at run time before the rest of the code uses it

## Concept

Until now, every value your TypeScript touched was written in your own files, where the compiler could read it. Data from a server is different. Another program produces it, on another machine, while your code is running. By then the compiler finished its work long ago, so it has never seen that data.

```mermaid
flowchart LR
  A[You write the code] --> B[tsc checks it]
  B --> D[The program runs]
  D --> E[fetch asks a server]
  E --> F([JSON arrives])
```

*The data shows up after the checking is over.*

Because of that, `response.json()` gives back a value of type `any`, which is TypeScript's way of saying "I cannot know". And `any` may be assigned to anything. So when you write `Book[]` next to fetched data, the compiler accepts it without looking. That annotation is a claim you make, not a fact anyone verified.

| You write                       | The compiler believes | Did anything check it?        |
|---------------------------------|-----------------------|-------------------------------|
| `await response.json()`         | `any`                 | No                            |
| `const books: Book[] = ...`     | `Book[]`, on your word | No                           |
| `const data: unknown = ...`     | `unknown`             | Not yet, and it will insist   |

The claim cannot be enforced later either, because types exist only while `tsc` is checking. They are removed before the code runs, so the running program has no `Book` interface to compare anything with. A type is like the label on a parcel. "Contains three books" is useful to everyone who trusts it, but the label does not open the parcel.

| Thing                      | While `tsc` checks        | While the program runs      |
|----------------------------|---------------------------|-----------------------------|
| The `Book` interface       | Exists                    | Gone                        |
| `price: number`            | Enforced on your code     | Not enforced on anything    |
| The JSON from the server   | Does not exist yet        | Arrives unchecked           |

When the data does not match the claim, nothing stops it at the door. JavaScript carries on with whatever arrived. The result is usually not a crash. It is a wrong answer on the page, produced by a line that looks correct.

| The server sends            | The type said     | What the visitor gets            |
|-----------------------------|-------------------|----------------------------------|
| `price: "11.25"`, a string  | `price: number`   | Prices glued together, not added |
| `writer` instead of `author` | `author: string` | The word `undefined` on the page |
| An object, not a list       | `Book[]`          | A crash in the first loop        |

The fix is to check the data with ordinary JavaScript while the program runs. `typeof` still works at run time, because it is JavaScript and not a type. A function that runs such checks and tells the compiler the result is called a `type guard`. Start by receiving the data as `unknown`, the type that refuses to be used until it has been checked.

```mermaid
flowchart TD
  A[JSON arrives as unknown] --> B{isBook?}
  B -- yes --> C([A Book: safe to use])
  B -- no --> D([Rejected with a message])
```

*The guard runs in the browser, so it can look inside the parcel.*

You do not need a check on every line. Check once, at the point where outside data enters your program, and let everything behind that point trust the types. A server is one such door. So is `localStorage`, and so is anything a visitor types into a form.

```mermaid
flowchart LR
  A[A server] --> D{Check at the door}
  B[localStorage] --> D
  C[A form field] --> D
  D --> E([Typed code that can trust its data])
```

*Every door into your program gets one check.*

## Code

A server to fetch from. It holds two versions of a book list. `books` matches what the client expects. `changed` is the same list after someone on the server side made two edits. Starting the server with the word `changed` after the file name makes it send the second list.

```javascript
// server.js
const http = require("node:http");

const books = [
  { title: "War and Peace", author: "Leo Tolstoy", price: 14.5 },
  { title: "Moby-Dick", author: "Herman Melville", price: 11.25 },
  { title: "Frankenstein", author: "Mary Shelley", price: 8.75 },
];

const changed = [
  { title: "War and Peace", author: "Leo Tolstoy", price: 14.5 },
  { title: "Moby-Dick", author: "Herman Melville", price: "11.25" },
  { title: "Frankenstein", writer: "Mary Shelley", price: 8.75 },
];

const data = process.argv.includes("changed") ? changed : books;

const server = http.createServer((request, response) => {
  response.sendDate = false;
  response.setHeader("Content-Type", "application/json");
  response.end(JSON.stringify(data));
});

server.listen(8994);
```

**What the code does**

- **Lines 3-7**: The list the client was built for. Every book has a title, an author, and a price that is a number.
- **Lines 9-13**: The same three books after two edits. The price of Moby-Dick is now a string, in quotes. And Frankenstein has a property named writer where author used to be.
- **Line 15**: process.argv holds the words typed on the command line. If one of them is changed, send the second list. Otherwise send the first.
- **Lines 17-21**: For every request, answer with the chosen list as JSON text.
- **Line 23**: Listen on port 8994 of this machine.

The client, written the way most people write it first. `loadBooks` is an `async` function, so its return type is a `Promise` of a list of books. Inside, the fetched data is annotated as `Book[]` and returned.

```typescript
// load.ts
interface Book {
  title: string;
  author: string;
  price: number;
}

async function loadBooks(url: string): Promise<Book[]> {
  const response = await fetch(url);
  const books: Book[] = await response.json();
  return books;
}

async function main(): Promise<void> {
  const books = await loadBooks("http://localhost:8994/books");
  let total = 0;
  for (const book of books) {
    console.log(`${book.title} by ${book.author}`);
    total = total + book.price;
  }
  console.log(`Total: ${total}`);
}

main();
```

**What the code does**

- **Lines 1-5**: What a book should look like: two strings and a number.
- **Line 7**: An async function always returns a promise. Promise of Book array says what the promise will hold once it finishes.
- **Lines 8-9**: Fetch the address and read the body as JSON. The annotation on line 9 is the claim: this is a list of books.
- **Lines 13-14**: main waits for the list.
- **Lines 15-19**: Print each title with its author, and add each price to a running total.
- **Line 20**: Print the total.
- **Line 23**: Start it.

Check the file with the compiler, then run it against the server in its normal state. The `&&` means the message is printed only if `tsc` found nothing.

```bash
# run.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict load.ts && echo "tsc: no errors"
node server.js &
sleep 2
node load.ts
kill $!
```

**What the code does**

- **Line 1**: Type-check load.ts in strict mode, and print a line if it passes.
- **Lines 2-3**: Start the server in the background and give it two seconds.
- **Line 4**: Run the client. Node removes the types and runs what is left.
- **Line 5**: Stop the server.
- **Output**: The compiler has no complaints. Three books with their authors, and a total of thirty-four point five. Types and data agree, so everything is right.

**Output**

```text
tsc: no errors
War and Peace by Leo Tolstoy
Moby-Dick by Herman Melville
Frankenstein by Mary Shelley
Total: 34.5
```

Now the day the server changes. Nothing in `load.ts` is touched. The only difference is the word `changed` on the line that starts the server.

```bash
# run-changed.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict load.ts && echo "tsc: no errors"
node server.js changed &
sleep 2
node load.ts
kill $!
```

**What the code does**

- **Line 1**: The same check on the same file.
- **Lines 2-3**: Start the server so that it sends the changed list.
- **Lines 4-5**: Run the client and stop the server.
- **Output**: The compiler still says no errors, because the code did not change. But read the result. Frankenstein is by undefined, because the property is called writer now. And the total is not a number anymore. Fourteen point five, then eleven point two five, then eight point seven five, glued together as text. No error, no warning, and a wrong page.

**Output**

```text
tsc: no errors
War and Peace by Leo Tolstoy
Moby-Dick by Herman Melville
Frankenstein by undefined
Total: 14.511.258.75
```

Change one word in the claim, from `Book[]` to `unknown`, and try to use the data as before. This file is only checked, not run.

```typescript
// peek.ts
async function firstTitle(url: string): Promise<string> {
  const response = await fetch(url);
  const data: unknown = await response.json();
  return data[0].title;
}
```

**What the code does**

- **Line 1**: A function that should return the title of the first book.
- **Lines 2-3**: Fetch and read the JSON, but this time say honestly that the result is unknown.
- **Line 4**: Use it as if it were a list of books.

Ask the compiler what it thinks of that.

```bash
# check-peek.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict peek.ts
```

**Output**

```text
peek.ts(4,10): error TS18046: 'data' is of type 'unknown'.
```

That error is the point of `unknown`: the compiler will not let the data be used until something has checked it. Here is the check. `isBook` is a type guard, and `loadBooks` now passes every entry through it before the entry may join the list.

```typescript
// safe.ts
interface Book {
  title: string;
  author: string;
  price: number;
}

function isBook(value: unknown): value is Book {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const item = value as Record<string, unknown>;
  return (
    typeof item.title === "string" &&
    typeof item.author === "string" &&
    typeof item.price === "number"
  );
}

async function loadBooks(url: string): Promise<Book[]> {
  const response = await fetch(url);
  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Expected a list of books");
  }
  const books: Book[] = [];
  for (const item of data) {
    if (isBook(item)) {
      books.push(item);
    } else {
      console.log("Skipped:", JSON.stringify(item));
    }
  }
  return books;
}

async function main(): Promise<void> {
  const books = await loadBooks("http://localhost:8994/books");
  let total = 0;
  for (const book of books) {
    console.log(`${book.title} by ${book.author}`);
    total = total + book.price;
  }
  console.log(`Total: ${total}`);
}

main();
```

**What the code does**

- **Line 7**: The guard takes a value of unknown type. Its return type, value is Book, means: when this function returns true, treat the value as a Book.
- **Lines 8-10**: A book has to be an object, and null does not count. Anything else is turned away immediately.
- **Line 11**: Look at the value as an object whose properties are all unknown, so that each property can be inspected.
- **Lines 12-16**: The real checks, done with typeof at run time: title is a string, author is a string, price is a number. All three must hold.
- **Line 21**: The fetched data is received as unknown.
- **Lines 22-24**: First make sure it is a list at all. If not, stop with a clear error.
- **Lines 25-32**: Go through the list. An entry that passes the guard is a Book and goes into the result. An entry that fails is reported and left out.
- **Line 33**: What is returned really is a list of books, because every entry was checked.
- **Lines 36-46**: main is the same as before. It did not have to change.

Run it against the changed server, the one that fooled the first version.

```bash
# run-safe.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict safe.ts && echo "tsc: no errors"
node server.js changed &
sleep 2
node safe.ts
kill $!
```

**What the code does**

- **Line 1**: Check safe.ts. It passes without any annotation that the compiler has to take on trust.
- **Lines 2-3**: Start the server with the changed list.
- **Lines 4-5**: Run the safe client and stop the server.
- **Output**: Two lines start with Skipped, and each one shows the entry that was refused. You can see the price in quotes in the first and the property writer in the second. Then the one book that passed, and a total that is a real number, fourteen point five.

**Output**

```text
tsc: no errors
Skipped: {"title":"Moby-Dick","author":"Herman Melville","price":"11.25"}
Skipped: {"title":"Frankenstein","writer":"Mary Shelley","price":8.75}
War and Peace by Leo Tolstoy
Total: 14.5
```

## Try it yourself

Add a fourth entry to the `changed` list in `server.js` whose title is the number `1984`, without quotes. Predict what `safe.ts` will print for it, then run `run-safe.sh` and compare. After that, add a property `year: number` to the `Book` interface and to the guard, and see how many of the server's entries still pass.

## Common mistakes

- Believing that `const books: Book[] = await response.json()` checks something. It compiles because `any` fits everywhere. Nothing at run time ever compares the data with `Book`.
- Using `as Book[]` to quiet the compiler. An assertion is the same unverified claim with different spelling. Use a guard for data you did not write.
- Adding a property to the interface and forgetting the guard. The compiler cannot connect the two, so the guard keeps accepting data that lacks the new property.

## What's next

- A type on fetched data is a claim. Types are removed before the code runs, so they cannot check what a server sends.
- Receive outside data as `unknown`, and the compiler makes you check it before use.
- A type guard is a function that checks with `typeof` at run time and returns `value is Book`. Put one at every door: a server, storage, a form.

So far every command had its options typed out: `--noEmit`, `--strict`, one file name. A real project has many files and many options, and nobody types them each time. The next lesson puts them in a file named `tsconfig.json`, splits TypeScript across modules, and shows where the types for other people's libraries come from.

---

The code from this lesson is in this folder: [`load.ts`](load.ts), [`peek.ts`](peek.ts), [`safe.ts`](safe.ts), [`server.js`](server.js).

← [Portfolio project: converting to TypeScript](../../5-typescript/93-portfolio-in-typescript) · [Contents](../../README.md) · [tsconfig and modules](../../5-typescript/95-tsconfig-and-modules) →
