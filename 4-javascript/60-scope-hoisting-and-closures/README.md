# Scope, hoisting, and closures

Lesson 60 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/60-scope-hoisting-and-closures)

[![Watch the video: Scope, hoisting, and closures](figures/video.jpg)](https://www.youtube.com/watch?v=eZODxUTus3U)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=eZODxUTus3U)** · 14 min · available from 12 February 2027, 00:00 UTC

> In this lesson you'll learn where a variable is visible, why some code works before its declaration, and how a function remembers values.

## What you'll learn

- Say where a variable can be used and where it cannot
- Explain how JavaScript finds the value behind a name
- Predict what happens when code uses a name before the line that declares it
- Write a function that remembers a value between calls
- Read the error JavaScript gives when a name is out of reach

## Concept

Every variable has a `scope`: the part of the program where its name can be used. Picture rooms with one-way glass. From inside a room you can see out into the house, but from the hallway you cannot see into the room. Scopes sit inside each other the same way, and code can always look outward and never inward.

```mermaid
flowchart TD
  A["Global scope: shop"] -->|contains| B["Function scope: title, line"]
  B -->|contains| C["Block scope: message"]
  C -.->|can see| B
  B -.->|can see| A
```

*Scopes are nested. The dashed arrows show the only direction code can look.*

There are three kinds of scope, and what creates each one is a pair of braces or the lack of one. A variable made with `let` or `const` belongs to the nearest pair of braces around it. Parameters belong to their function.

| Scope    | Created by                        | The name works             |
|----------|-----------------------------------|----------------------------|
| Global   | Code outside every brace          | Everywhere in the file     |
| Function | The body of a function            | Only inside that function  |
| Block    | The braces of an `if` or a loop   | Only inside those braces   |

When JavaScript meets a name, it searches for it. It starts in the scope where the code is running, then moves outward one scope at a time, and uses the first match it finds. If it reaches the global scope and still finds nothing, the program stops with a `ReferenceError`.

```mermaid
flowchart TD
  A{"In this block?"} -- no --> B{"In the function?"}
  B -- no --> C{"In the global scope?"}
  C -- no --> D([ReferenceError])
  A -- yes --> E([Use that value])
  B -- yes --> E
  C -- yes --> E
```

*The search for a name goes outward and stops at the first match.*

Before it runs a scope, JavaScript reads through it and registers every declaration it contains. This is called `hoisting`, because it behaves as if the declarations were lifted to the top. What you can do with a name before its own line depends on how it was declared.

| Declared with         | Used before its line        |
|-----------------------|-----------------------------|
| `function` and a name | Works: the whole function is ready |
| `let` or `const`      | Stops with a `ReferenceError` |
| `var`, in older code  | Gives `undefined`, with no error |

A `closure` is a function together with the variables it could see where it was created. The function keeps access to those variables for as long as the function itself exists, even after the code that created them has finished. Think of a backpack: wherever the function is carried, the variables it needs go with it.

```mermaid
flowchart TD
  A["makeCounter runs"] --> B["count is created"]
  B --> C["A new function is returned"]
  C --> D["makeCounter ends"]
  C -.->|remembers| B
```

*makeCounter has finished, but the function it returned still holds count.*

Closures give you something no other tool so far can: a variable that survives between calls and that no other code can touch. The `count` inside a closure cannot be reset or overwritten from outside, because nothing outside can see it. Every click callback you write relies on this.

## Code

Block scope first. The variable `message` is created inside the braces of the `if`. The program uses it once inside the block and once after it.

```javascript
// block.js
const stock = 2;

if (stock < 3) {
  const message = "Only a few left";
  console.log(message);
}

console.log(message);
```

**What the code does**

- **Line 1**: A global variable.
- **Line 3**: The braces of the if open a block scope.
- **Line 4**: The variable message is created inside the block, so it belongs to the block.
- **Line 5**: Used inside the block.
- **Line 6**: The block ends, and message ends with it.
- **Line 8**: Used outside the block.
- **Output**: The first line is the message, printed from inside the block. Then the program stops. The error names the file and line 8, points at the name, and says message is not defined. Read ReferenceError as: there is no variable with this name that can be seen from here.

**Output**

```text
Only a few left
block.js:8
console.log(message);
            ^

ReferenceError: message is not defined
    at Object.<anonymous> (block.js:8:13)
    at Module._compile (node:internal/modules/cjs/loader:1968:14)
    at Object..js (node:internal/modules/cjs/loader:2108:10)
    at Module.load (node:internal/modules/cjs/loader:1690:32)
    at Module._load (node:internal/modules/cjs/loader:1480:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:171:5)
    at node:internal/main/run_main_module:33:47

Node.js v26.13.1
```

Looking outward works. The function here uses `shop`, which it does not declare. The last line asks `typeof` about two names that exist only inside the function; `typeof` is the one safe way to ask about a name that may not exist.

```javascript
// outward.js
const shop = "Harbor Books";

function receipt(title) {
  const line = `${title}, sold by ${shop}`;
  return line;
}

console.log(receipt("Dune"));
console.log(typeof shop, typeof title, typeof line);
```

**What the code does**

- **Line 1**: A global variable.
- **Line 3**: The parameter title belongs to the function.
- **Line 4**: The function has no variable called shop, so JavaScript looks one scope outward and finds the global one.
- **Line 5**: Return the finished line.
- **Line 8**: Call the function from the global scope.
- **Line 9**: From out here, ask about one global name and two names that live inside the function.
- **Output**: The function could read shop. But from outside, title and line come back as undefined: the global scope cannot see into the function.

**Output**

```text
Dune, sold by Harbor Books
string undefined undefined
```

Hoisting. This file calls a function on its first line and declares it afterwards.

```javascript
// hoisted.js
console.log(formatPrice(8.75));

function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}
```

**What the code does**

- **Line 1**: A call to a function that has not been reached yet.
- **Lines 3-5**: The declaration. JavaScript registered it before running line 1.

**Output**

```text
$8.75
```

Now the same file with the function written as an arrow function in a `const`. Only the declaration changed.

```javascript
// not-hoisted.js
console.log(formatPrice(8.75));

const formatPrice = (amount) => `$${amount.toFixed(2)}`;
```

**What the code does**

- **Line 1**: The same call, on the first line.
- **Line 3**: The same function, stored in a const.
- **Output**: The error is different from the first one. JavaScript knows the name formatPrice exists, because it registered the declaration, but a const cannot be used before the line that gives it a value. The message says so: cannot access before initialization.

**Output**

```text
not-hoisted.js:1
console.log(formatPrice(8.75));
            ^

ReferenceError: Cannot access 'formatPrice' before initialization
    at Object.<anonymous> (not-hoisted.js:1:13)
    at Module._compile (node:internal/modules/cjs/loader:1968:14)
    at Object..js (node:internal/modules/cjs/loader:2108:10)
    at Module.load (node:internal/modules/cjs/loader:1690:32)
    at Module._load (node:internal/modules/cjs/loader:1480:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:171:5)
    at node:internal/main/run_main_module:33:47

Node.js v26.13.1
```

The third row of the table is `var`, the keyword from older code. It is registered too, and it starts out holding `undefined` instead of raising an error.

```javascript
// var.js
console.log(stock);
var stock = 5;
console.log(stock);
```

**Output**

```text
undefined
5
```

Now a closure. The function `makeCounter` creates a variable and returns a new function that uses it. The outer function finishes on line 9, but its variable does not disappear.

```javascript
// counter.js
function makeCounter() {
  let count = 0;
  return () => {
    count++;
    return count;
  };
}

const next = makeCounter();
console.log(next());
console.log(next());
```

**What the code does**

- **Line 1**: An ordinary function.
- **Line 2**: A variable in its function scope. Nothing outside makeCounter can see it.
- **Lines 3-6**: Return an arrow function. It adds one to count and returns the new number. It can see count because it was created inside makeCounter.
- **Line 9**: Call makeCounter once. It runs, returns the arrow function, and ends. The arrow function is stored in next.
- **Lines 10-11**: Call that function twice.
- **Output**: One, then two. The count was not created again for the second call. The returned function kept access to the same count, and it is the only code that can reach it.

**Output**

```text
1
2
```

Each call to the outer function creates a fresh set of variables, so each returned function has its own. Here the remembered value is the parameter `percent`.

```javascript
// discount.js
function makeDiscount(percent) {
  return (price) => price * (1 - percent / 100);
}

const tenOff = makeDiscount(10);
const halfOff = makeDiscount(50);

console.log(tenOff(20));
console.log(halfOff(20));
```

**What the code does**

- **Line 1**: One parameter, the percent to take off.
- **Line 2**: Return a function that takes a price and uses percent, a name from the scope around it.
- **Line 5**: The first call. The function it returns remembers that percent is 10.
- **Line 6**: The second call makes a separate function that remembers 50.
- **Lines 8-9**: The same price through both.

**Output**

```text
18
10
```

On a page, this is why a click callback keeps working after the script has ended. The HTML is the cart button once more.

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
- **Lines 9-10**: A button and the paragraph that shows the count.

This time the counter lives inside a function. The click callback is created in that function too, so it closes over `count`. The last line asks, from the global scope, whether `count` can be seen.

```javascript
// cart.js
function setUpCart() {
  let count = 0;
  const cart = document.querySelector("#cart");
  const button = document.querySelector("#add");
  button.addEventListener("click", () => {
    count++;
    cart.textContent = `Books in cart: ${count}`;
    console.log(`Click ${count}`);
  });
}
setUpCart();
console.log(`Outside, count is ${typeof count}`);
```

**What the code does**

- **Line 1**: Everything about the cart goes in one function.
- **Lines 2-4**: The counter and the two elements are variables of that function.
- **Lines 5-9**: The callback is created here, inside the function, so it can see count, cart, and button.
- **Line 10**: The function ends.
- **Line 11**: Call it once, when the page loads.
- **Line 12**: Ask about count from outside.

The script finished long before the three clicks in this screenshot. The first console line shows that the global scope cannot see `count`; the next three show that the callback still can.

![The callback remembers count after setUpCart has finished.](figures/fig-04.jpg)

*The callback remembers count after setUpCart has finished.*

## Try it yourself

Create `greeter.js`. Write a function `makeGreeter` that takes a greeting such as "Welcome back" and returns a function. The returned function takes a name and returns the greeting, a comma, and the name. Make two greeters with different greetings and call each with "Alex". Then add a line at the very top of the file that calls one of your greeters, run it, and read the error.

## Common mistakes

- Declaring a variable inside a block and using it after the block. A result that has to outlive an `if` or a loop must be declared with `let` before the block and assigned inside it.
- Reusing a name in an inner scope by accident. Writing `const price` inside a function creates a second variable that hides the outer `price` for the rest of that function. The outer one is not changed, which is confusing when you meant to update it.
- Relying on hoisting. A call above a function declaration works, but a call above an arrow function stored in a `const` does not. Declare things before you use them and the difference never matters.

## What's next

- A variable made with `let` or `const` lives in the nearest pair of braces. Code can see outward into enclosing scopes, never inward.
- Function declarations can be called before their line; `let` and `const` cannot be used before theirs.
- A closure is a function that keeps access to the variables around it, which is how a callback remembers a value between calls.

So far each variable has held one thing: one title, one price, one count. A bookshop has many titles. The next lesson introduces the array, a single value that holds a whole ordered list, and puts the loops from earlier to work on it.

---

The code from this lesson is in this folder: [`block.js`](block.js), [`cart.html`](cart.html), [`cart.js`](cart.js), [`counter.js`](counter.js), [`discount.js`](discount.js), [`hoisted.js`](hoisted.js), [`not-hoisted.js`](not-hoisted.js), [`outward.js`](outward.js), [`var.js`](var.js).

← [Arrow functions and callbacks](../../4-javascript/59-arrow-functions-and-callbacks) · [Contents](../../README.md) · [Arrays](../../4-javascript/61-arrays) →
