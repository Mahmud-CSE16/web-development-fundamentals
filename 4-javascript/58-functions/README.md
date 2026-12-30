# Functions

Lesson 58 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/58-functions)

[![Watch the video: Functions](figures/video.jpg)](https://www.youtube.com/watch?v=bZDi7rdu63A)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=bZDi7rdu63A)** · 14 min · available from 11 February 2027, 00:00 UTC

> In this lesson you'll wrap steps in a named function, pass values in, get a result back, and understand why functions exist.

## What you'll learn

- Wrap a set of steps in a named function and call it
- Pass values into a function through parameters
- Get a result back with `return` and use it in the rest of the program
- Give a parameter a default value
- Explain why programs are split into functions

## Concept

A `function` is a set of steps with a name. Think of a recipe card: writing the card does not cook anything, and you can cook from the same card as many times as you like. Writing the steps is called defining the function. Running them is called calling it, and you do that by writing the name followed by parentheses.

```mermaid
sequenceDiagram
  participant P as Your program
  participant F as showHours
  P->>F: showHours()
  Note over F: runs its steps
  F-->>P: back to the next line
  P->>F: showHours()
  Note over F: runs them again
  F-->>P: back to the next line
```

*A call jumps into the function, and the program continues where it left off.*

Most functions need something to work with. A `parameter` is a name in the function's parentheses, an empty slot that works like a variable inside the function. An `argument` is the real value you put in that slot when you call. The first argument fills the first parameter, the second fills the second, and so on.

| Word      | Where it is written    | In the example      |
|-----------|------------------------|---------------------|
| Parameter | In the definition      | `price`, `copies`   |
| Argument  | In the call            | `12.99`, `3`        |
| Body      | Between the braces     | `return price * copies;` |

A function can also hand a value back to the code that called it. The keyword `return` does two things at once: it ends the function, and it sends a value out. The call itself then stands for that value, so you can store it, print it, or use it in a calculation.

```mermaid
flowchart LR
  A["12.99 and 3"] -->|arguments go in| B["total"]
  B -->|return sends out| C["38.97"]
```

*A function is a machine: values go in, one value comes out.*

Returning a value and printing a value are different things, and mixing them up is the most common early confusion. Calling `console.log` shows a value to a developer and gives nothing to the program. The keyword `return` gives the value to the program and shows nothing. A function with no `return` hands back `undefined`.

| Inside the function | Shown in the console | Given back to the caller |
|---------------------|----------------------|--------------------------|
| `console.log(value)` | Yes                 | No, the caller gets `undefined` |
| `return value`       | No                  | Yes                      |

A parameter can have a `default value`, written with an equals sign in the definition. When the call leaves that argument out, the default is used. When the call supplies one, the default is ignored.

Functions exist for three reasons, and none of them is about the computer. The computer would run the same steps written out ten times. Functions are for the people who read and change the code.

| Reason              | What it gives you                              |
|---------------------|------------------------------------------------|
| Reuse               | Write the steps once, call them anywhere       |
| One place to change | Fix a bug in the function, every call is fixed |
| A name              | `formatPrice(total)` says what happens         |

## Code

Define a function, then call it twice. Watch the order of the output: the definition at the top prints nothing by itself.

```javascript
// define.js
function showHours() {
  console.log("Open every day, 9 to 6.");
}

console.log("Start");
showHours();
showHours();
```

**What the code does**

- **Line 1**: The keyword function, a name, empty parentheses, and an opening brace. This defines showHours.
- **Line 2**: The body: the steps to run on every call.
- **Line 3**: The closing brace ends the definition. Nothing has been printed yet.
- **Line 5**: The first line that actually runs.
- **Lines 6-7**: Two calls. The parentheses are what make each one a call.

**Output**

```text
Start
Open every day, 9 to 6.
Open every day, 9 to 6.
```

A parameter makes one function useful for different values. Inside the body, `name` holds whatever the call supplied.

```javascript
// parameter.js
function greet(name) {
  console.log(`Welcome back, ${name}`);
}

greet("Alex");
greet("Sam");
```

**What the code does**

- **Line 1**: One parameter, called name. It has no value yet.
- **Line 2**: The body uses name like any variable.
- **Line 5**: Call with the argument Alex. For this call, name is Alex.
- **Line 6**: Call again. This time name is Sam.

**Output**

```text
Welcome back, Alex
Welcome back, Sam
```

Now a function that gives something back. It takes two arguments and returns their product; nothing inside it prints.

```javascript
// return.js
function total(price, copies) {
  return price * copies;
}

const dune = total(12.99, 3);
console.log(dune);
console.log(total(9.99, 2) + 4.99);
```

**What the code does**

- **Line 1**: Two parameters, separated by a comma.
- **Line 2**: Work out the product and send it back to the caller.
- **Line 5**: Call total. The call is replaced by the value it returns, and that value is stored in dune.
- **Line 6**: Print the stored result.
- **Line 7**: A call can sit inside a larger expression: the returned value has 4.99 added to it.

**Output**

```text
38.97
24.97
```

Here is the confusion between printing and returning. This function prints its result but has no `return`, and the program tries to store what it hands back.

```javascript
// no-return.js
function total(price, copies) {
  console.log(price * copies);
}

const dune = total(12.99, 3);
console.log(dune);
```

**What the code does**

- **Lines 1-3**: The same function, except that the body prints the product and returns nothing.
- **Line 5**: Call it and store whatever comes back.
- **Line 6**: Print what was stored.
- **Output**: The first line was printed from inside the function. The second line is what the function handed back: undefined. The number was shown, but it was never given to the program.

**Output**

```text
38.97
undefined
```

A default value. The second parameter is the currency sign, and most calls want a dollar sign, so the definition supplies it.

```javascript
// default.js
function formatPrice(amount, sign = "$") {
  return `${sign}${amount.toFixed(2)}`;
}

console.log(formatPrice(14.5));
console.log(formatPrice(14.5, "€"));
```

**What the code does**

- **Line 1**: The second parameter has a default: a dollar sign.
- **Line 2**: Build the label, with two decimals, and return it.
- **Line 5**: One argument. The sign is missing, so the default is used.
- **Line 6**: Two arguments. The euro sign replaces the default.

**Output**

```text
$14.50
€14.50
```

`return` ends the function on the spot, so a function can leave as soon as it knows the answer. This is the stock message from the conditionals lesson, turned into a function and called once per round of a loop.

```javascript
// early-return.js
function stockMessage(stock) {
  if (stock === 0) {
    return "Sold out";
  }
  if (stock < 3) {
    return `Only ${stock} left`;
  }
  return "In stock";
}
for (let stock = 0; stock <= 4; stock += 2) {
  console.log(stock, stockMessage(stock));
}
```

**What the code does**

- **Line 1**: One parameter, the number of copies.
- **Lines 2-4**: If there are none, return Sold out. The function stops here and the lines after it do not run.
- **Lines 5-7**: Reached only when stock is not zero. If it is low, return the warning.
- **Line 8**: Reached only when neither if returned.
- **Lines 10-12**: Call the function three times, with a stock of 0, 2, and 4.

**Output**

```text
0 Sold out
2 Only 2 left
4 In stock
```

Functions can call other functions. Small ones with clear names become the building blocks of larger ones.

```javascript
// compose.js
function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}

function orderLine(title, price, copies) {
  const label = formatPrice(price * copies);
  return `${copies} x ${title}: ${label}`;
}

console.log(orderLine("Dune", 12.99, 3));
console.log(orderLine("Frankenstein", 8.75, 2));
```

**What the code does**

- **Lines 1-3**: A small function with one job: turn a number into a price label.
- **Line 5**: A second function with three parameters.
- **Line 6**: It calls the first function and stores what comes back.
- **Line 7**: It returns a full line of text built from its parameters and that label.
- **Lines 10-11**: Two calls, two different books.

**Output**

```text
3 x Dune: $38.97
2 x Frankenstein: $17.50
```

On a page, a function is how a button does something. The `onclick` attribute on this button holds a call to `addToCart`, and the browser runs it on every click. The events lesson shows the way this is attached in real projects.

```html
<!-- cart.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <script src="cart.js" defer></script>
  </head>
  <body>
    <h2>Dune</h2>
    <button onclick="addToCart()">Add to cart</button>
    <p id="cart">Books in cart: 0</p>
  </body>
</html>
```

**What the code does**

- **Line 5**: The script that defines the function.
- **Line 9**: A button. Its onclick attribute is a small piece of JavaScript: a call to addToCart.
- **Line 10**: A paragraph with the id cart, starting at zero.

The script defines one function and never calls it. The counter is created outside the function so that it keeps its value between calls; the lesson on scope explains why that works.

```javascript
// cart.js
let count = 0;

function addToCart() {
  count++;
  console.log(`addToCart ran, count is ${count}`);
  const text = `Books in cart: ${count}`;
  document.querySelector("#cart").textContent = text;
}
```

**What the code does**

- **Line 1**: The number of books, outside the function.
- **Line 3**: The definition.
- **Line 4**: Each call adds one to the counter.
- **Line 5**: Log the call so the console shows when the function runs.
- **Lines 6-7**: Build the new text and put it in the paragraph.

The page has loaded and nobody has clicked. The function is defined, but it has not run: the paragraph still says zero and the console is empty.

![Before any click. Defining a function does not run it.](figures/fig-03.jpg)

*Before any click. Defining a function does not run it.*

Now the same page after three clicks on the button. Each click was one call.

![After three clicks the function has run three times.](figures/fig-04.jpg)

*After three clicks the function has run three times.*

## Try it yourself

Create `discount.js`. Write a function `applyDiscount` with two parameters, a price and a percent, that returns the reduced price. Give the percent a default of 10. Call it with 12.99 alone, then with 12.99 and 25, and print both results with two decimals. Then write a second function, `saleLabel`, that takes a title and a price, calls `applyDiscount`, and returns a string such as "Dune: now $11.69".

## Common mistakes

- Forgetting the parentheses when calling. `showHours;` with no parentheses names the function and does nothing. If a function never seems to run, check that the call ends in `()`.
- Printing inside a function when the program needs the value. `console.log` shows the number and the caller receives `undefined`. If a result will be used again, `return` it and let the caller decide whether to print.
- Writing code after `return` in the same block. Nothing after a `return` runs, because the function has already ended.

## What's next

- A function is defined once and runs only when it is called, with parentheses.
- Arguments in the call fill the parameters in the definition, in order; a default covers a missing one.
- `return` ends the function and hands a value to the caller. Without it the caller gets `undefined`.

Every function in this lesson started with the keyword `function` and had a name. The next lesson shows a shorter way to write one, and what becomes possible once you treat a function as a value that can be handed to another function.

---

The code from this lesson is in this folder: [`cart.html`](cart.html), [`cart.js`](cart.js), [`compose.js`](compose.js), [`default.js`](default.js), [`define.js`](define.js), [`early-return.js`](early-return.js), [`no-return.js`](no-return.js), [`parameter.js`](parameter.js), [`return.js`](return.js).

← [Loops](../../4-javascript/57-loops) · [Contents](../../README.md) · [Arrow functions and callbacks](../../4-javascript/59-arrow-functions-and-callbacks) →
