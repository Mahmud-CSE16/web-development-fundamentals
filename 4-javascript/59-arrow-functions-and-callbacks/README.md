# Arrow functions and callbacks

Lesson 59 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/59-arrow-functions-and-callbacks)

[![Watch the video: Arrow functions and callbacks](figures/video.jpg)](https://www.youtube.com/watch?v=aNvW2br2GDk)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=aNvW2br2GDk)** · 14 min · available from 11 February 2027, 12:00 UTC

> In this lesson you'll write short arrow functions and pass one function to another, the pattern most of JavaScript is built on.

## What you'll learn

- Store a function in a variable and call it through that name
- Write the same function as an arrow function
- Pass a function to another function as a callback
- Tell the difference between passing a function and calling it
- Recognize the places where JavaScript asks you for a callback

## Concept

In JavaScript a function is a value, in the same way a number or a string is a value. That one fact is behind everything in this lesson. Whatever you can do with a number, you can do with a function.

| You can                  | With a number        | With a function          |
|--------------------------|----------------------|--------------------------|
| Store it in a variable   | `const price = 9.99` | `const label = formatPrice` |
| Pass it as an argument   | `total(9.99, 2)`     | `repeat(3, announce)`    |
| Check its type           | `"number"`           | `"function"`             |

Because a function is a value, you can write one without the keyword `function`. An `arrow function` is a shorter spelling: the parameters in parentheses, an arrow made of an equals sign and a greater-than sign, then the body. It has no name of its own, so you usually store it in a `const`.

| Shape           | Example                  | Rule                               |
|-----------------|--------------------------|------------------------------------|
| Two parameters  | `(a, b) => a + b`        | Parentheses around the parameters  |
| One parameter   | `(n) => n * 2`           | Parentheses may be left out        |
| No parameters   | `() => "Open"`           | Empty parentheses are required     |
| Body in braces  | `(n) => { return n * 2; }` | Braces need the word `return`    |

The last row is the rule that catches people. When the body is a single expression with no braces, its value is returned automatically. When the body is in braces, it is a normal block, and you have to write `return` yourself or the function hands back `undefined`.

A `callback` is a function you pass to another function as an argument, so that the other function can call it. It is like leaving your phone number at a shop: you do not phone them, they phone you when the book arrives. You hand over the steps, and someone else decides when to run them.

```mermaid
sequenceDiagram
  participant Y as Your code
  participant R as repeat
  participant A as announce
  Y->>R: repeat(3, announce)
  R->>A: announce(1)
  R->>A: announce(2)
  R->>A: announce(3)
  R-->>Y: finished
```

*You call repeat once. repeat calls your function three times.*

Passing a function and calling a function look almost the same, and the difference is a pair of parentheses. The name alone is the function itself, ready to be handed over. The name with parentheses runs the function now and leaves its result in that spot.

| You write    | What it is                          | Its type here |
|--------------|-------------------------------------|---------------|
| `hours`      | The function itself                 | `"function"`  |
| `hours()`    | The value it returns, worked out now | `"string"`   |

Callbacks are the pattern most of JavaScript is built on, because so much of a web page happens later: after a click, after a delay, once for each item in a list. In every case you describe what should happen as a function, and JavaScript calls it at the right moment.

| You want code to run   | You pass a callback to   | It is called            |
|------------------------|--------------------------|-------------------------|
| When a button is clicked | `addEventListener`     | On every click          |
| After a delay          | `setTimeout`             | Once, when time is up   |
| For each item in a list | Array methods, soon     | Once per item           |

## Code

A function is a value. The second line gives the same function a second name, with no parentheses, and the last line shows what the name is with and without them.

```javascript
// value.js
function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}

const label = formatPrice;
console.log(label(9.99));
console.log(typeof formatPrice, typeof formatPrice(9.99));
```

**What the code does**

- **Lines 1-3**: An ordinary function declaration.
- **Line 5**: No parentheses, so nothing is called. The function itself is stored under a second name.
- **Line 6**: Call it through the new name.
- **Line 7**: The name alone is a function. The name with parentheses is whatever the function returned.

**Output**

```text
$9.99
function string
```

The same kind of function written three ways. The first stores a function with no name in a `const`. The second is the arrow form with a block body. The third drops the braces and the word `return`.

```javascript
// arrow.js
const double = function (n) {
  return n * 2;
};

const triple = (n) => {
  return n * 3;
};

const half = (n) => n / 2;

console.log(double(4), triple(4), half(4));
```

**What the code does**

- **Lines 1-3**: The keyword function with no name after it. The function is the value on the right of the equals sign.
- **Lines 5-7**: The arrow form: the word function is gone, and an arrow sits between the parameters and the body.
- **Line 9**: The short form. No braces, so the value of n divided by 2 is returned automatically.
- **Line 11**: All three are called the same way.

**Output**

```text
8 12 2
```

The other shapes from the table: two parameters, and none. The last function shows the trap, a body in braces with no `return`.

```javascript
// shapes.js
const total = (price, copies) => price * copies;
const hours = () => "Open 9 to 6";
const broken = (n) => { n * 2; };

console.log(total(8.75, 2));
console.log(hours());
console.log(broken(4));
```

**What the code does**

- **Line 1**: Two parameters, and a single expression that is returned.
- **Line 2**: No parameters, so the parentheses are empty.
- **Line 3**: Braces make this a block. The multiplication happens, and the result is thrown away.
- **Lines 5-7**: Call all three.
- **Output**: The first two return what you expect. The third returns undefined, because a body in braces returns nothing unless you write return.

**Output**

```text
17.5
Open 9 to 6
undefined
```

Now a callback. The function `repeat` takes a number and a function, and calls that function once per round. It has no idea what the function does.

```javascript
// callback.js
function repeat(times, action) {
  for (let i = 1; i <= times; i++) {
    action(i);
  }
}

const announce = (round) => console.log(`Round ${round}`);

repeat(3, announce);
```

**What the code does**

- **Line 1**: Two parameters. The second one, action, is going to hold a function.
- **Lines 2-4**: A loop that calls whatever is in action, passing the round number as its argument.
- **Line 7**: A function to hand over. It expects one value and prints it.
- **Line 9**: Call repeat with 3 and the function itself. There are no parentheses after announce.

**Output**

```text
Round 1
Round 2
Round 3
```

A callback that is used once does not need a name. You can write the arrow function directly in the call, where the argument goes. This is the form you will read most often.

```javascript
// inline.js
function repeat(times, action) {
  for (let i = 1; i <= times; i++) {
    action(i);
  }
}

repeat(2, (n) => console.log(`Copy ${n} packed`));
repeat(2, (n) => console.log(`Label ${n} printed`));
```

**What the code does**

- **Lines 1-5**: The same repeat as before.
- **Line 7**: The second argument is an arrow function, written in place. It starts after the comma and ends before the last parenthesis.
- **Line 8**: The same repeat, given different steps to run.

**Output**

```text
Copy 1 packed
Copy 2 packed
Label 1 printed
Label 2 printed
```

A callback can return a value to the function that called it. Here `applyRule` does not know how the discount works; each callback is a different pricing rule.

```javascript
// rules.js
function applyRule(price, rule) {
  const reduced = rule(price);
  return `$${reduced.toFixed(2)}`;
}

const tenPercentOff = (price) => price * 0.9;
const twoDollarsOff = (price) => price - 2;

console.log(applyRule(14.5, tenPercentOff));
console.log(applyRule(14.5, twoDollarsOff));
console.log(applyRule(14.5, (price) => price / 2));
```

**What the code does**

- **Line 1**: A price and a rule. The rule is a function.
- **Line 2**: Call the rule with the price and keep what it returns.
- **Line 3**: Format the result and return it.
- **Lines 6-7**: Two rules. Each takes a price and returns a lower one.
- **Lines 9-10**: The same price, two different rules.
- **Line 11**: A third rule written in place: half price.

**Output**

```text
$13.05
$12.50
$7.25
```

Some callbacks are called later. The built-in `setTimeout` takes a function and a number of milliseconds, and calls the function once that time has passed. Predict the order of the three lines.

```javascript
// later.js
console.log("Order placed");

setTimeout(() => console.log("Order confirmed"), 500);

console.log("Waiting for the shop");
```

**What the code does**

- **Line 1**: Runs immediately.
- **Line 3**: Hand setTimeout a function and 500 milliseconds, which is half a second. The function is not run here.
- **Line 5**: Runs immediately too. The program does not stop and wait.
- **Output**: The line from the callback is last, even though it is written in the middle. JavaScript kept the function and called it half a second later. A later lesson explains how that waiting works.

**Output**

```text
Order placed
Waiting for the shop
Order confirmed
```

On a page, the most common callback is the one that answers a click. This is the cart from the previous lesson, with no `onclick` in the HTML this time: the button has an id and nothing else.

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
    <button id="add">Add to cart</button>
    <p id="cart">Books in cart: 0</p>
  </body>
</html>
```

**What the code does**

- **Line 5**: The script.
- **Line 9**: A plain button with the id add. The HTML does not mention any JavaScript.
- **Line 10**: The paragraph the script will update.

The script finds the button and calls `addEventListener` on it with two arguments: the name of the event, and a callback. The browser keeps the callback and calls it on every click. The events lesson covers this method in full.

```javascript
// cart.js
let count = 0;
const button = document.querySelector("#add");
const cart = document.querySelector("#cart");

button.addEventListener("click", () => {
  count++;
  console.log(`Callback ran, count is ${count}`);
  cart.textContent = `Books in cart: ${count}`;
});

console.log("Script finished");
```

**What the code does**

- **Lines 1-3**: A counter, and the two elements found by their ids.
- **Line 5**: Two arguments: the string click, and an arrow function that starts here.
- **Lines 6-8**: The body of the callback: count, log, update the paragraph.
- **Line 9**: The closing brace ends the callback, and the closing parenthesis ends the call to addEventListener.
- **Line 11**: The last line of the script.

The page has loaded and nobody has clicked. The script ran to its last line, so the console shows that message, but the callback has not run.

![The script has finished and the callback is waiting for a click.](figures/fig-02.jpg)

*The script has finished and the callback is waiting for a click.*

After two clicks, the browser has called the callback twice, long after the script finished.

![Two clicks, two calls to the callback.](figures/fig-03.jpg)

*Two clicks, two calls to the callback.*

## Try it yourself

Create `callbacks.js`. Write an arrow function `withTax` that takes a price and returns it multiplied by 1.2. Then write a function `showPrice` that takes a price and a callback, calls the callback with the price, and prints the result with two decimals. Call `showPrice` three times with the price 10: once with `withTax`, once with an arrow function written in place that subtracts 1, and once with one that returns the price unchanged.

## Common mistakes

- Calling the function instead of passing it. `repeat(3, announce())` runs `announce` once, immediately, and passes its result, which is `undefined`. Pass the name with no parentheses.
- Adding braces to an arrow function and forgetting `return`. `(n) => { n * 2; }` returns `undefined`. Remove the braces, or write `return` inside them.
- Expecting a callback to have run by the next line. Code after `setTimeout` or `addEventListener` runs first. Anything that depends on the callback belongs inside the callback.

## What's next

- A function is a value: it can be stored under a name and passed as an argument.
- An arrow function is a short way to write one. With no braces the expression is returned; with braces you write `return`.
- A callback is a function you hand to other code, which calls it later: once per round, after a delay, or on every click.

The click callback in this lesson changed a variable called `count` that was created outside it, and it still found that variable long after the script had finished. The next lesson explains the rules behind that: where a variable can be seen from, and how a function remembers the variables around it.

---

The code from this lesson is in this folder: [`arrow.js`](arrow.js), [`callback.js`](callback.js), [`cart.html`](cart.html), [`cart.js`](cart.js), [`inline.js`](inline.js), [`later.js`](later.js), [`rules.js`](rules.js), [`shapes.js`](shapes.js), [`value.js`](value.js).

← [Functions](../../4-javascript/58-functions) · [Contents](../../README.md) · [Scope, hoisting, and closures](../../4-javascript/60-scope-hoisting-and-closures) →
