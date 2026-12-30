# The event loop

Lesson 73 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/73-the-event-loop)

[![Watch the video: The event loop](figures/video.jpg)](https://www.youtube.com/watch?v=dORY-0e7Lfs)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=dORY-0e7Lfs)** · 14 min · available from 18 February 2027, 12:00 UTC

> In this lesson you'll see how JavaScript handles timers and waiting without freezing the page.

## What you'll learn

- Describe the call stack and how function calls go on and come off it
- Start a timer with `setTimeout` and repeat one with `setInterval`
- Predict the order in which lines print when a timer is involved
- Explain how the task queue and the event loop let a page wait without freezing
- Recognize code that blocks the page, and say why it does

## Concept

JavaScript does one thing at a time. Picture a kitchen with a single cook: one dish is finished before the next is started. Your code runs the same way, one statement after another, and no two pieces of your JavaScript ever run at the same moment.

```mermaid
flowchart LR
  A[Statement 1] --> B[Statement 2]
  B --> C[Statement 3]
  C --> D([Nothing overlaps])
```

*One cook, one dish at a time.*

To keep track of where it is, JavaScript uses the `call stack`: a pile of the functions that have started and not yet finished. Calling a function puts it on top of the pile. When the function returns, it comes off, and JavaScript carries on with whatever is underneath. The `at` lines in an error report are this pile, printed out.

| Moment                     | On the stack, bottom to top         |
|----------------------------|-------------------------------------|
| The script starts          | script                              |
| It calls `printReceipt`    | script, printReceipt                |
| That calls `totalPrice`    | script, printReceipt, totalPrice    |
| `totalPrice` returns       | script, printReceipt                |
| `printReceipt` returns     | script                              |

One cook has a weakness. If a dish needs twenty minutes in the oven and the cook stands and watches it, nothing else gets made. On a page, standing and watching means the page is frozen: a click has to wait until the stack is empty, and so does every scroll and key press.

```mermaid
flowchart LR
  A[Slow code on the stack] --> B[Visitor clicks]
  B --> C[Click has to wait]
  C --> D([Page looks frozen])
```

*While the stack is busy, nothing else can run.*

A good cook sets a timer on the oven and goes back to chopping. JavaScript does the same with `setTimeout`. You hand it a callback and a number of milliseconds, and the waiting is done by the browser, or by Node, outside your code. `setTimeout` returns at once and the next line runs. When the time is up, the callback is placed in a line called the `task queue`.

```mermaid
sequenceDiagram
  participant C as Your code
  participant B as Browser
  participant Q as Task queue
  C->>B: setTimeout: callback, 100 ms
  C->>C: runs the next lines
  Note over B: counts 100 ms
  B->>Q: callback is ready
  Q-->>C: runs when the stack is empty
```

*The browser does the waiting. Your code keeps going.*

The `event loop` is the rule that connects the queue to the stack. It asks one question, over and over: is the stack empty? If it is, and a task is waiting, the first task in line moves onto the stack and runs to the end. Then the question is asked again. Clicks, key presses and timers all wait in this same line.

```mermaid
flowchart TD
  A{Is the stack empty?} -- no --> B[Current code keeps running]
  B --> A
  A -- yes --> C{Task in the queue?}
  C -- yes --> D[First task moves to the stack]
  D --> A
  C -- no --> E([Wait for a task])
```

*The event loop: one task at a time, and only when the stack is empty.*

Three facts follow from that one rule, and they explain most timer surprises.

| Fact                                   | Because                                    |
|----------------------------------------|--------------------------------------------|
| A callback never interrupts your code  | It needs an empty stack                    |
| A delay of zero still runs later       | The callback goes through the queue        |
| A delay is a minimum, not a promise    | Slow code ahead of it makes it late        |

## Code

First the stack by itself. Each function prints when it starts and when it ends, indented by how deep it is in the pile.

```javascript
// stack.js
function totalPrice(price, quantity) {
  console.log("    totalPrice starts");
  const total = price * quantity;
  console.log("    totalPrice returns");
  return total;
}

function printReceipt() {
  console.log("  printReceipt starts");
  const total = totalPrice(12.99, 2);
  console.log("  printReceipt ends with", total);
}

console.log("script starts");
printReceipt();
console.log("script ends");
```

**What the code does**

- **Lines 1-6**: totalPrice prints a line when it starts and another before it returns.
- **Lines 8-12**: printReceipt does the same, and calls totalPrice in the middle.
- **Lines 14-16**: The script prints, calls printReceipt, and prints again.
- **Output**: The indentation draws the stack. It grows to three levels, then shrinks back in reverse order: totalPrice finishes first, then printReceipt, then the script.

**Output**

```text
script starts
  printReceipt starts
    totalPrice starts
    totalPrice returns
  printReceipt ends with 25.98
script ends
```

Now a timer. `setTimeout` takes a callback and a delay in milliseconds; one hundred milliseconds is a tenth of a second. Before reading the output, decide which of the three lines prints last.

```javascript
// timer.js
console.log("1. Order placed");

setTimeout(() => {
  console.log("3. Order is ready");
}, 100);

console.log("2. Doing other work");
```

**What the code does**

- **Line 1**: An ordinary line. It prints at once.
- **Lines 3-5**: Hand the browser or Node a callback and a delay of one hundred milliseconds. Nothing prints here. setTimeout returns at once.
- **Line 7**: The next line runs without waiting for the timer.
- **Output**: The line written last in the file printed second. The callback waited in the queue until the script had finished and the stack was empty.

**Output**

```text
1. Order placed
2. Doing other work
3. Order is ready
```

A delay of zero. It is tempting to read this as "run it now", but the callback still has to go through the queue.

```javascript
// zero.js
console.log("Start");

setTimeout(() => {
  console.log("Timer callback");
}, 0);

console.log("End");
```

**What the code does**

- **Line 1**: Prints first.
- **Lines 3-5**: A timer with no delay at all. The callback goes straight into the task queue.
- **Line 7**: The script is still on the stack, so this line runs before anything in the queue.
- **Output**: End comes before Timer callback. Zero means as soon as the stack is empty, never before.

**Output**

```text
Start
End
Timer callback
```

This is what blocking looks like. The timer is due after ten milliseconds, and then the script spends far longer than that adding numbers in a loop.

```javascript
// blocking.js
setTimeout(() => {
  console.log("Timer callback, late");
}, 10);

console.log("Loop starts");
let total = 0;
for (let i = 0; i < 50000000; i++) {
  total += i;
}
console.log("Loop finished");
```

**What the code does**

- **Lines 1-3**: Ask for a callback in ten milliseconds.
- **Line 5**: Print a line so the start of the slow part is visible.
- **Lines 6-9**: Add up fifty million numbers. This takes much longer than ten milliseconds, and the script stays on the stack the whole time.
- **Line 10**: Only now is the slow part over.
- **Output**: The callback was ready long before the loop ended, and it still printed last. A timer cannot interrupt running code. On a page, a click would have waited the same way.

**Output**

```text
Loop starts
Loop finished
Timer callback, late
```

`setInterval` repeats a callback every so many milliseconds until you stop it. It returns an id, and `clearInterval` with that id switches it off.

```javascript
// interval.js
let count = 0;

const id = setInterval(() => {
  count += 1;
  console.log("Tick", count);
  if (count === 3) {
    clearInterval(id);
    console.log("Stopped");
  }
}, 50);

console.log("Interval started");
```

**What the code does**

- **Line 1**: A counter.
- **Line 3**: Start a repeating timer and keep the id it returns.
- **Lines 4-5**: Each time the callback runs, add one and print the count.
- **Lines 6-9**: On the third tick, stop the interval with its id.
- **Line 10**: The gap between ticks: fifty milliseconds.
- **Line 12**: This line runs before the first tick, for the same reason as before.
- **Output**: Interval started comes first. Then three ticks, each one a separate task from the queue, and the interval stops itself.

**Output**

```text
Interval started
Tick 1
Tick 2
Tick 3
Stopped
```

Now a page, where the queue holds clicks as well as timers. It has a button and a status line.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <script src="app.js" defer></script>
  </head>
  <body>
    <h1>Reading list</h1>
    <button id="save">Save Dune</button>
    <p id="status">Nothing saved yet</p>
  </body>
</html>
```

**What the code does**

- **Lines 1-6**: The usual start, with a deferred script.
- **Lines 7-11**: A heading, a button with the id save, and a status paragraph.

The script registers a click listener. Inside it, a timer stands in for a slow save; a real one would wait for a server.

```javascript
// app.js
const status = document.querySelector("#status");

document.querySelector("#save").addEventListener("click", () => {
  console.log("2. Click task runs");
  status.textContent = "Saving";

  setTimeout(() => {
    console.log("4. Timer task runs");
    status.textContent = "Dune saved";
  }, 100);

  console.log("3. Click task ends");
});

console.log("1. Script ends, stack is empty");
```

**What the code does**

- **Line 1**: Find the status paragraph.
- **Lines 3-5**: When the button is clicked, log a line and change the status to Saving.
- **Lines 7-10**: Start a timer for one hundred milliseconds. Its callback logs a line and changes the status to Dune saved.
- **Line 12**: The last line of the click listener. It runs before the timer callback.
- **Line 15**: The last line of the script. It runs when the page loads, long before any click.

The page after loading, before anyone clicks. The script has run to its end, the stack is empty, and the event loop is waiting.

![The script has finished and nothing has been clicked yet.](figures/fig-05.jpg)

*The script has finished and nothing has been clicked yet.*

The same page after one click and a short wait. Two more tasks have run, one for the click and one for the timer, and the console shows their order.

![One click task, then one timer task.](figures/fig-06.jpg)

*One click task, then one timer task.*

## Try it yourself

Write a file with four `console.log` lines labeled A, B, C and D. Leave A and D as ordinary lines at the top and bottom. Put B in a `setTimeout` with a delay of 100 and C in a `setTimeout` with a delay of 0. Write down the order you expect, then run the file and compare.

## Common mistakes

- Expecting code after `setTimeout` to wait for the timer. It does not. Anything that must happen after the delay goes inside the callback.
- Using a delay of zero to mean "now". The callback still waits for the stack to empty, so the rest of the current code runs first.
- Running a long loop on a page. While it is on the stack, clicks and timers queue up and the page looks broken. Break long work into smaller tasks, or let the browser do the waiting.

## What's next

- JavaScript runs one thing at a time, and the call stack records which functions are in progress.
- `setTimeout` and `setInterval` hand the waiting to the browser or Node; the callback comes back through the task queue.
- The event loop moves one task from the queue to the stack, and only when the stack is empty.

A callback works for one timer. When one slow step depends on another, callbacks nest inside callbacks and become hard to read. The next lesson introduces the promise: an object that stands for a result that has not arrived yet.

---

The code from this lesson is in this folder: [`app.js`](app.js), [`blocking.js`](blocking.js), [`index.html`](index.html), [`interval.js`](interval.js), [`stack.js`](stack.js), [`timer.js`](timer.js), [`zero.js`](zero.js).

← [Error handling](../../4-javascript/72-error-handling) · [Contents](../../README.md) · [Promises](../../4-javascript/74-promises) →
