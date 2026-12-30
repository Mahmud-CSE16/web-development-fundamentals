# Debugging JavaScript

Lesson 79 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/79-debugging-javascript)

[![Watch the video: Debugging JavaScript](figures/video.jpg)](https://www.youtube.com/watch?v=YkXYqxehZXE)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=YkXYqxehZXE)** · 12 min · available from 21 February 2027, 12:00 UTC

> In this lesson you'll pause running code with breakpoints, step through it, and inspect requests in the developer tools.

## What you'll learn

- Follow a fixed routine when code does something you did not expect
- Read an error message in the console and find the line it points to
- Inspect values with `console.log` and `console.table`
- Pause code with a breakpoint and step through it one line at a time
- Check a request in the Network panel when data does not arrive

## Concept

A `bug` is code that does something other than what you meant. Debugging is the work of finding out why, and it goes faster as a routine than as guessing. Make the problem happen again on purpose, narrow down which line is responsible, change one thing, and check that the problem is gone.

```mermaid
flowchart TD
  A([Wrong result]) --> B[Reproduce it]
  B --> C[Find the line]
  C --> D[Change one thing]
  D --> E{Fixed?}
  E -- no --> C
  E -- yes --> F([Done])
```

*The debugging loop. One change per round.*

Bugs come in two kinds. A loud bug stops the script and writes a red error in the console, with a message and a location. A quiet bug raises no error at all: the code runs to the end and the result is wrong. Loud bugs are the easier kind, because the browser has already done the narrowing down for you.

| Kind  | What you see                 | Where to start                    |
|-------|------------------------------|-----------------------------------|
| Loud  | A red error in the console   | The file and line in the message  |
| Quiet | A wrong value on the page    | Print values until one surprises you |

The console has more than one way to print. Each of these writes to the same place, and choosing the right one makes a long console readable.

| Call               | What it prints                           |
|--------------------|------------------------------------------|
| `console.log`      | Any values, separated by spaces          |
| `console.table`    | An array of objects as a grid            |
| `console.warn`     | A message marked as a warning            |
| `console.error`    | A message marked as an error             |

Printing means editing the code, reloading, and removing the lines afterward. A `breakpoint` does the same job without editing anything. It is a mark on one line, set by clicking the line number in the Sources panel of the developer tools, and the browser pauses the script just before that line runs. Writing the statement `debugger` in your code has the same effect while the developer tools are open.

```mermaid
flowchart TD
  A[Script runs] --> B{Breakpoint here?}
  B -- no --> A
  B -- yes --> C[Pause before the line]
  C --> D[You read the variables]
  D --> E[Resume or step]
```

*A diagram of what a breakpoint does. The script waits for you.*

While the script is paused, everything is frozen and every variable can be read. The Sources panel is laid out in areas, and this table is a description of them, not a screenshot.

| Area of the panel | What it shows while paused               |
|-------------------|------------------------------------------|
| Code              | The file, with the waiting line marked   |
| Scope             | Every variable and its current value     |
| Call stack        | Which functions led to this line         |
| Watch             | Expressions you asked it to keep showing |

From a pause you move forward with four buttons. Stepping runs the code one line at a time, so you watch each value change at the moment it changes.

| Button    | What it does                                   |
|-----------|------------------------------------------------|
| Resume    | Runs until the next breakpoint                 |
| Step over | Runs this line, including any function it calls |
| Step into | Goes inside the function this line calls       |
| Step out  | Finishes the current function and pauses after |

When the problem is data that never arrives, the bug may not be in your JavaScript at all. The Network panel lists every request the page made, one row each. This table is a drawing of three such rows: the second one shows a `fetch` that asked for a file name with a typo.

| Name          | Status | Type       |
|---------------|--------|------------|
| `styles.css`  | 200    | stylesheet |
| `book.json`   | 404    | fetch      |
| `app.js`      | 200    | script     |

## Code

Here is a page with a cart total. The paragraph starts with placeholder text, and the script is supposed to replace it.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Your cart</title>
    <script src="app.js" defer></script>
  </head>
  <body>
    <h1>Your cart</h1>
    <p id="total">Total: not calculated yet</p>
  </body>
</html>
```

**What the code does**

- **Lines 3-6**: The head loads app.js with defer.
- **Lines 8-9**: A heading, and a paragraph with the id total that holds placeholder text.

The script adds up three prices and writes the total. It contains two bugs, one loud and one quiet.

```javascript
// app.js
const cart = [
  { title: "Dune", price: "12.99" },
  { title: "War and Peace", price: "14.50" },
  { title: "Frankenstein", price: "8.75" },
];

let total = 0;
for (const item of cart) {
  total = total + item.price;
}

document.querySelector("#totl").textContent = `Total: ${total} dollars`;
```

**What the code does**

- **Lines 1-5**: The cart: three books with their prices, as they came out of a form.
- **Lines 7-10**: Start a total at zero and add each price to it.
- **Line 12**: Find the paragraph and replace its text with the total.

The page still shows the placeholder, so the script did not finish. The console says why: it cannot set a property of `null`, and the property is `textContent`.

![The loud bug. The script stopped and the console reports the error.](figures/fig-03.jpg)

*The loud bug. The script stopped and the console reports the error.*

The message names the operation that failed, and only line 12 sets `textContent`. What it set it on was `null`, so `querySelector` found nothing: the id is misspelled. In the developer tools the same message starts with the word `TypeError` and ends with a link to the file and line. This version fixes the id and adds one `console.log` inside the loop to look at the quiet bug.

```javascript
// app.js
const cart = [
  { title: "Dune", price: "12.99" },
  { title: "War and Peace", price: "14.50" },
  { title: "Frankenstein", price: "8.75" },
];

let total = 0;
for (const item of cart) {
  console.log("total:", total, "| adding:", item.price, typeof item.price);
  total = total + item.price;
}

document.querySelector("#total").textContent = `Total: ${total} dollars`;
```

**What the code does**

- **Line 9**: The new line. On each round, print the total so far, the price about to be added, and the type of that price.
- **Line 13**: The id is spelled correctly now.

No error this time, and the page shows a total, but the total is nonsense. The three console lines show it going wrong on the first round, and the word at the end of each line says why.

![The quiet bug. No error, wrong total, and the log shows each round.](figures/fig-04.jpg)

*The quiet bug. No error, wrong total, and the log shows each round.*

A breakpoint on line 10 shows the same thing without the extra line. This table is a drawing of what the Scope area lists at each pause, taken from the log you just read.

| Pause | `item.title`   | `total` before the line |
|-------|----------------|-------------------------|
| 1     | Dune           | `0`                     |
| 2     | War and Peace  | `"012.99"`              |
| 3     | Frankenstein   | `"012.9914.50"`         |

`console.table` is the fastest way to look at a whole list. This file runs in Node, which draws the grid in the terminal.

```javascript
// inspect.js
const cart = [
  { title: "Dune", price: "12.99" },
  { title: "War and Peace", price: "14.50" },
  { title: "Frankenstein", price: "8.75" },
];

console.table(cart);
console.log(0 + "12.99");
console.log(0 + Number("12.99"));
```

**What the code does**

- **Lines 1-5**: The same cart.
- **Line 7**: Print the whole array as a table.
- **Line 8**: Add zero to a price as it is.
- **Line 9**: Add zero to the price after converting it to a number.
- **Output**: One row per book and one column per property. The prices are wrapped in quotes, which is how the console marks a string. The line after the table shows what plus does with a string: it joins. The last line is the arithmetic you wanted.

**Output**

```text
┌─────────┬─────────────────┬─────────┐
│ (index) │ title           │ price   │
├─────────┼─────────────────┼─────────┤
│ 0       │ 'Dune'          │ '12.99' │
│ 1       │ 'War and Peace' │ '14.50' │
│ 2       │ 'Frankenstein'  │ '8.75'  │
└─────────┴─────────────────┴─────────┘
012.99
12.99
```

The fix converts each price to whole cents before adding, and the `console.log` line is removed.

```javascript
// app.js
const cart = [
  { title: "Dune", price: "12.99" },
  { title: "War and Peace", price: "14.50" },
  { title: "Frankenstein", price: "8.75" },
];

let cents = 0;
for (const item of cart) {
  cents = cents + Math.round(Number(item.price) * 100);
}

const total = (cents / 100).toFixed(2);
document.querySelector("#total").textContent = `Total: ${total} dollars`;
```

**What the code does**

- **Lines 7-10**: The total is counted in cents. Each price is converted from text to a number, multiplied by one hundred, and rounded.
- **Line 12**: Turn the cents back into a price with two decimals.
- **Line 13**: Write it to the page.

The same page after the fix. The console is empty and the total is right.

![Fixed. Nothing in the console, and the correct total on the page.](figures/fig-05.jpg)

*Fixed. Nothing in the console, and the correct total on the page.*

## Try it yourself

Take the fixed script and break it on purpose: change one price to the text `"free"`. Reload and look at the total. Then add a `console.table(cart)` and one `console.log` inside the loop, and find the exact round where the total turns into `NaN`. If you have the developer tools open, set a breakpoint on the adding line instead and step through.

## Common mistakes

- Changing several things at once. When the bug disappears you do not know which change fixed it, and when it stays you may have added a second one. One change per round.
- Reading only the first word of an error. `TypeError` is the category. The rest of the message says what was `null` or undefined, and the location says where.
- Leaving `console.log` and `debugger` lines in finished code. A forgotten `debugger` pauses the page for anyone who has the developer tools open.

## What's next

- Debug in a loop: reproduce, find the line, change one thing, check.
- A loud bug gives you a message and a line; for a quiet bug, print or pause until a value surprises you.
- A breakpoint pauses the script before a line, and stepping shows each value as it changes.

Until now every script ran inside a page. The next lesson takes JavaScript out of the browser with Node, and shows how to install code that other people have written.

---

The code from this lesson is in this folder: [`app.js`](app.js), [`index.html`](index.html), [`inspect.js`](inspect.js).

← [Numbers, math, and dates](../../4-javascript/78-numbers-math-and-dates) · [Contents](../../README.md) · [Node and npm](../../4-javascript/80-node-and-npm) →
