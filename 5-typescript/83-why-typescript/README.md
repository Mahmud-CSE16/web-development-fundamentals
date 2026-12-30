# Why TypeScript

Lesson 83 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/83-why-typescript)

[![Watch the video: Why TypeScript](figures/video.jpg)](https://www.youtube.com/watch?v=9ZOOsu4MIaQ)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=9ZOOsu4MIaQ)** · 14 min · available from 27 February 2027, 00:00 UTC

> In this lesson you'll see the bugs TypeScript catches before your code runs, install it, and check and run your first typed file.

## What you'll learn

- Explain what TypeScript adds to JavaScript and what it leaves alone
- Recognize three everyday bugs that TypeScript catches before the code runs
- Check a file with `tsc` and read the error it prints
- Run a `.ts` file with Node and explain why Node does not check it
- Install TypeScript in a project

## Concept

JavaScript notices a mistake with a value only when that line runs, and sometimes not even then. The program carries on with a wrong value, and the first person to see the result may be a visitor. `TypeScript` moves that moment earlier, to the time when you are still writing the code.

```mermaid
flowchart LR
  A[You write the code] --> B[TypeScript checks it]
  B --> C[The code runs]
  C --> D[A visitor uses it]
```

*TypeScript finds a mistake at the second box. JavaScript alone finds it at the third, or leaves it for the fourth.*

TypeScript is JavaScript with one addition: you can write down which type each value is supposed to have. That note is a `type annotation`, a colon and a type name placed after a variable or a parameter. Everything else in the file is the JavaScript you already know.

| JavaScript            | TypeScript                     | The note says        |
|-----------------------|--------------------------------|----------------------|
| `let title = "Dune";` | `let title: string = "Dune";`  | `title` holds text   |
| `let price = 12.99;`  | `let price: number = 12.99;`   | `price` holds a number |
| `function half(n)`    | `function half(n: number)`     | `n` must be a number |

A program called the `type checker` reads the file and compares every use of a value with its note. It works like a spell checker: it does not run anything, it reads. Three mistakes that JavaScript lets through are the ones it stops most often.

| Mistake                     | JavaScript alone            | With TypeScript            |
|-----------------------------|-----------------------------|----------------------------|
| Text where a number belongs | A wrong answer, no error    | An error before running    |
| A misspelled property name  | `undefined`, a crash later  | An error with a suggestion |
| A missing argument          | `NaN` or `undefined`        | An error at the call       |

Browsers and Node do not use the annotations. Before the code runs, the annotations are removed, and what is left is plain JavaScript. This is called `type erasure`, and it means types can never change what a program does. They only give the checker a chance to stop you first.

```mermaid
flowchart LR
  A["cart.ts"] --> B{Type checker}
  B -- mistakes --> C[You fix the file]
  A --> D[Types are removed]
  D --> E[Plain JavaScript]
  E --> F[Browser or Node runs it]
```

*One file, two paths. The checker reads the types; the program that runs never sees them.*

So there are two tools with two separate jobs. `tsc`, the TypeScript compiler, checks a file and does not run it. `node` runs a `.ts` file by skipping over the types, and does not check it. A browser does neither: it only loads `.js` files.

| Tool    | Checks the types | Runs the code      |
|---------|------------------|--------------------|
| `tsc`   | Yes              | No                 |
| `node`  | No               | Yes                |
| Browser | No               | Only `.js` files   |

TypeScript is an npm package. You install it into a project as a development dependency, the same way as the tools in the tooling lesson, because it is needed while you work and not by visitors. This course uses version 7.0.2.

| Command                                    | What it does                           |
|--------------------------------------------|----------------------------------------|
| `npm install --save-dev typescript@7.0.2`  | Adds TypeScript to the project         |
| `npx tsc --version`                        | Prints the installed version           |
| `npx tsc --noEmit --strict cart.ts`        | Checks one file                        |

The check command has four parts. The lessons in this course write one extra piece in front, `npx -y -p typescript@7.0.2`, which fetches that exact version so the command also works in a folder where nothing is installed.

| Part        | Meaning                                         |
|-------------|-------------------------------------------------|
| `npx tsc`   | Run the compiler that npm installed             |
| `--noEmit`  | Only check; do not write any files              |
| `--strict`  | Use the full set of checks                      |
| `cart.ts`   | The file to check                               |

## Code

Start with the bug, in plain JavaScript. A price typed into a form field arrives as text, and this function adds shipping to it.

```javascript
// cart.js
function total(price, shipping) {
  return price + shipping;
}

const fromForm = "12.99";

console.log("Total:", total(fromForm, 2.5));
```

**What the code does**

- **Lines 1-3**: A function that adds a price and a shipping cost.
- **Line 5**: The price as a form field delivers it: text, inside quotes.
- **Line 7**: Call the function with that text and the number 2.5.
- **Output**: No error. With text on one side, the plus sign joined the two values instead of adding them.

**Output**

```text
Total: 12.992.5
```

The same file as TypeScript. The only change is on line 1: each parameter says it is a `number`, and the function says it returns a `number`.

```typescript
// cart.ts
function total(price: number, shipping: number): number {
  return price + shipping;
}

const fromForm = "12.99";

console.log("Total:", total(fromForm, 2.5));
```

**What the code does**

- **Line 1**: Three annotations: price is a number, shipping is a number, and the result is a number.
- **Line 5**: Still text. Nothing on this line changed.
- **Line 7**: The call that passes text where the function asked for a number.

Ask the compiler to check the file. Nothing is run; it only reads.

```bash
# check.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict cart.ts
```

**Output**

```text
cart.ts(7,29): error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
```

Now run the file that failed the check. Node removes the types and runs what is left, so the bug is still there.

```bash
# run.sh
node cart.ts
```

**Output**

```text
Total: 12.992.5
```

The fix is the one the error asked for: turn the text into a number before passing it. This block is run by Node.

```typescript
// cart.ts
function total(price: number, shipping: number): number {
  return price + shipping;
}

const fromForm = "12.99";

console.log("Total:", total(Number(fromForm), 2.5));
```

**What the code does**

- **Lines 1-3**: The function is unchanged.
- **Line 7**: Number turns the text into a number, so the argument now matches the annotation.
- **Output**: A real sum this time.

**Output**

```text
Total: 15.49
```

Check the fixed file. When the compiler finds nothing wrong, it prints nothing.

```bash
# check.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict cart.ts
```

**Output**

```text
(no output)
```

The other two mistakes from the table, in one file. Line 7 misspells a property name, and line 8 leaves out the second argument.

```typescript
// label.ts
const book = { title: "Dune", author: "Frank Herbert", price: 12.99 };

function withTax(price: number, rate: number): number {
  return price + price * rate;
}

console.log(book.titel.toUpperCase());
console.log(withTax(book.price));
```

**What the code does**

- **Line 1**: An object with three properties. No annotation; TypeScript works out the types from the values.
- **Lines 3-5**: A function that needs two numbers.
- **Line 7**: The property is spelled titel instead of title.
- **Line 8**: The call gives one argument where two are required.

One run of the compiler reports both, each with its line and column.

```bash
# check-label.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict label.ts
```

**Output**

```text
label.ts(7,18): error TS2551: Property 'titel' does not exist on type '{ title: string; author: string; price: number; }'. Did you mean 'title'?
label.ts(8,13): error TS2554: Expected 2 arguments, but got 1.
```

A browser cannot load `cart.ts`. This is `cart.js`, written by hand as the fixed `cart.ts` with the annotations taken out, which is the JavaScript that file becomes.

```javascript
// cart.js
function total(price, shipping) {
  return price + shipping;
}

const fromForm = "12.99";

console.log("Total:", total(Number(fromForm), 2.5));
```

**What the code does**

- **Line 1**: The only line that differs from cart.ts: the three annotations are gone.
- **Line 7**: The fix stays, because Number is ordinary JavaScript.

A page loads that file, then a second small script that reads the price from a field and shows the total.

```html
<!-- cart.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <script src="cart.js" defer></script>
    <script src="page.js" defer></script>
  </head>
  <body>
    <h2>Your order</h2>
    <label>Price <input id="price" value="12.99"></label>
    <p>Shipping: 2.50</p>
    <p id="total"></p>
  </body>
</html>
```

**What the code does**

- **Line 5**: The JavaScript that cart.ts became.
- **Line 6**: A second script that connects the function to the page.
- **Line 10**: A field holding a price. Its value is text, as every field's value is.
- **Line 12**: An empty paragraph for the result.

The second script is ordinary DOM code from the JavaScript part of the course.

```javascript
// page.js
const field = document.querySelector("#price");
const result = document.querySelector("#total");
result.textContent = "Total: " + total(Number(field.value), 2.5);
```

The page shows a correct total, and the console shows the line that `cart.js` logged. No types reached the browser.

![The checked code, running in a browser as plain JavaScript.](figures/fig-03.jpg)

*The checked code, running in a browser as plain JavaScript.*

## Try it yourself

Create `discount.ts` with a function `discount(price: number, percent: number): number`. Call it once correctly, and once with the percent written in quotes. Check the file with `tsc`, read the line and column in the error, then run the file with `node` and see what the unchecked call printed.

## Common mistakes

- Believing that running a `.ts` file checks it. `node cart.ts` ran a file that had a type error and printed the wrong total. Only `tsc` checks.
- Expecting types to protect a running program. Types are removed before the code runs, so a value that arrives later, from a form or a server, is never inspected by TypeScript.
- Linking a `.ts` file from a `script` element. A browser loads JavaScript only; the types have to be removed first.

## What's next

- TypeScript is JavaScript plus type annotations, and a checker that reads them without running the code.
- `tsc` checks and does not run. `node` runs and does not check. Do both.
- Types are erased before the code runs, so what reaches a browser is plain JavaScript.

You have checked and run a first typed file. The next lesson goes through the types you will write most often, for single values, arrays, and fixed-length lists, and shows how many of them TypeScript works out without being told.

---

The code from this lesson is in this folder: [`cart.html`](cart.html), [`cart.js`](cart.js), [`cart.ts`](cart.ts), [`label.ts`](label.ts), [`page.js`](page.js).

← [Project: an interactive web app](../../4-javascript/82-project-interactive-app) · [Contents](../../README.md) · [Basic types and inference](../../5-typescript/84-basic-types-and-inference) →
