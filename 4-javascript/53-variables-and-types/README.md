# Variables and types

Lesson 53 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/53-variables-and-types)

[![Watch the video: Variables and types](figures/video.jpg)](https://www.youtube.com/watch?v=Iyq9zR-trOc)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=Iyq9zR-trOc)** · 14 min · available from 8 February 2027, 12:00 UTC

> In this lesson you'll store values with let and const and meet the basic types every program is built from.

## What you'll learn

- Store a value under a name with `const` and `let`
- Choose between `const` and `let` for a given value
- Tell the basic types apart: string, number, boolean, `undefined`, and `null`
- Check the type of any value with `typeof`
- Read your first error message

## Concept

A `variable` is a name attached to a value, like a label on a jar. You create one with a single statement: a keyword, the name you chose, an equals sign, and the value. From then on, writing the name means using the value.

| Piece   | In `const title = "Dune";` | What it does                    |
|---------|----------------------------|---------------------------------|
| Keyword | `const`                    | Announces a new variable        |
| Name    | `title`                    | What you will call the value    |
| `=`     | `=`                        | Attaches the value to the name  |
| Value   | `"Dune"`                   | What is stored                  |

There are two keywords, and the difference is whether the name can be given a new value later. Use `const` by default. Reach for `let` only when the value has to change, such as a count that goes down. You will also see `var` in older code; it is the original keyword and has confusing rules, so do not write it.

| Keyword | New value later? | Use it for                         |
|---------|------------------|------------------------------------|
| `const` | No               | Almost everything                  |
| `let`   | Yes              | A count, a total, a current choice |
| `var`   | Yes              | Nothing new; it is in old code     |

Giving a `let` variable a new value does not change the old value. The name lets go of one value and is attached to another, the way you would peel a label off one jar and stick it on the next.

```mermaid
flowchart LR
  A[stock] -. before .-> B((5))
  A -- after --> C((4))
```

*The statement stock = 4 moves the name to a new value.*

Every value has a `type`, and the type decides what you can do with it: you can multiply two numbers, but not two book titles. Three types cover most of what a program holds. JavaScript works out the type from how you wrote the value.

| Type    | Looks like           | Holds                         |
|---------|----------------------|-------------------------------|
| string  | `"Dune"`             | Text, always inside quotes    |
| number  | `12.99` or `3`       | Any number, whole or decimal  |
| boolean | `true` or `false`    | A yes or a no                 |

Two more types mean "nothing here", and each has a single value. They are easy to mix up, so remember who writes them. The `typeof` operator, placed in front of any value, tells you the name of its type.

| Value       | Who puts it there | It means                     |
|-------------|-------------------|------------------------------|
| `undefined` | JavaScript        | No value has been given yet  |
| `null`      | You               | Empty on purpose             |

Names have rules. They are made of letters, digits, `_` and `$`, cannot start with a digit, and cannot contain a space. Capital letters count, so `title` and `Title` are two different names. For a name of several words, JavaScript developers write `camelCase`: the first word in lowercase, each later word starting with a capital.

| Name         | Verdict                                  |
|--------------|------------------------------------------|
| `bookTitle`  | Good: camelCase, says what it holds      |
| `book title` | Error: a name cannot contain a space     |
| `2ndBook`    | Error: a name cannot start with a digit  |
| `x`          | Allowed, but tells the reader nothing    |

## Code

Two variables made with `const`: a string and a number. After that, the names stand for the values anywhere you use them.

```javascript
// const.js
const title = "Dune";
const price = 12.99;

console.log(title);
console.log(price);
console.log(title, "costs", price);
```

**What the code does**

- **Lines 1-2**: Two variables. The text is in quotes; the number is not.
- **Lines 4-5**: Printing a name prints the value attached to it.
- **Line 6**: Names and plain text can be mixed in one console.log.
- **Output**: The names never appear in the output, only what they stand for.

**Output**

```text
Dune
12.99
Dune costs 12.99
```

A variable made with `let` can be given a new value. The second assignment has no keyword in front of it, because the variable already exists.

```javascript
// let.js
let stock = 5;
console.log(stock);

stock = 4;
console.log(stock);
```

**What the code does**

- **Lines 1-2**: Create stock with the value 5 and print it.
- **Line 4**: Give the same name a new value. No let this time.
- **Line 5**: Print it again.

**Output**

```text
5
4
```

Try the same thing with `const` and the program stops with an error. Error messages are worth reading slowly: this one names the file, the line, the exact spot, and the reason.

```javascript
// const-error.js
const price = 12.99;
price = 9.99;
console.log(price);
```

**Output**

```text
const-error.js:2
price = 9.99;
      ^

TypeError: Assignment to constant variable.
    at Object.<anonymous> (const-error.js:2:7)
    at Module._compile (node:internal/modules/cjs/loader:1968:14)
    at Object..js (node:internal/modules/cjs/loader:2108:10)
    at Module.load (node:internal/modules/cjs/loader:1690:32)
    at Module._load (node:internal/modules/cjs/loader:1480:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:171:5)
    at node:internal/main/run_main_module:33:47

Node.js v26.13.1
```

`typeof` answers with the name of the type. Notice the two numbers: a price with a decimal point and a whole count are the same type.

```javascript
// types.js
console.log(typeof "Dune");
console.log(typeof 12.99);
console.log(typeof 3);
console.log(typeof true);
```

**Output**

```text
string
number
number
boolean
```

Now the two kinds of nothing. A `let` variable created without a value holds `undefined`. A variable you set to `null` holds `null`, but `typeof` reports it as `object`. That answer is a mistake made in the first version of the language, kept so old pages do not break.

```javascript
// nothing.js
let author;
console.log(author);
console.log(typeof author);

const coupon = null;
console.log(coupon);
console.log(typeof coupon);
```

**What the code does**

- **Lines 1-3**: A variable with no value. Print what it holds, then its type.
- **Lines 5-7**: A variable set to null on purpose. Print the same two things.
- **Output**: The last line is the one to remember: typeof null says object, and it is wrong.

**Output**

```text
undefined
undefined
null
object
```

The type belongs to the value, not to the name. JavaScript lets a `let` variable hold a number now and a string later, and it will not warn you.

```javascript
// change-type.js
let stock = 5;
console.log(typeof stock);

stock = "sold out";
console.log(typeof stock);
```

**What the code does**

- **Lines 1-2**: stock holds a number.
- **Lines 4-5**: The same name now holds text, and typeof follows the value.

**Output**

```text
number
string
```

On a page, variables keep the data in one place. This page has an empty heading and an empty paragraph, and loads `book.js` with `defer`.

```html
<!-- book.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <script src="book.js" defer></script>
  </head>
  <body>
    <h2 id="title"></h2>
    <p id="price"></p>
  </body>
</html>
```

**What the code does**

- **Line 5**: The script, with defer, as in the previous lesson.
- **Lines 8-9**: A heading and a paragraph with ids and no text. The script fills them in.

The script stores a title and a price, logs them, and puts each one on the page. The last two lines find an element by its id and set its text; the DOM lesson explains how.

```javascript
// book.js
const title = "Dune";
const price = 12.99;

console.log(title, typeof title);
console.log(price, typeof price);

document.querySelector("#title").textContent = title;
document.querySelector("#price").textContent = price;
```

**What the code does**

- **Lines 1-2**: The data, in two variables.
- **Lines 4-5**: Log each value with its type.
- **Lines 7-8**: Put the title into the heading and the price into the paragraph.

The heading and the paragraph were empty in the HTML. The text you see came from the two variables.

![The page shows the values held by title and price.](figures/fig-02.jpg)

*The page shows the values held by title and price.*

Change only the two values at the top of the script. Every line that uses the names follows.

```javascript
// book.js
const title = "Pride and Prejudice";
const price = 9.99;

console.log(title, typeof title);
console.log(price, typeof price);

document.querySelector("#title").textContent = title;
document.querySelector("#price").textContent = price;
```

**What the code does**

- **Lines 1-2**: Two new values. Nothing else in the file is touched.

The same HTML and the same six lines of script now show a different book, on the page and in the console.

![Two values changed; the page and the console both follow.](figures/fig-03.jpg)

*Two values changed; the page and the console both follow.*

## Try it yourself

Create `profile.js`. Store your name and your city with `const`, and the number of lessons you have finished with `let`. Print each value and its `typeof`. Then give the lesson count a new value and print it again. Run it with `node profile.js`.

## Common mistakes

- Leaving the quotes off text. `const title = Dune;` makes JavaScript look for a variable called `Dune`, and it stops with `ReferenceError: Dune is not defined`.
- Writing `let` a second time to change a value. `let stock = 4;` after `let stock = 5;` is an attempt to create the same variable twice, which is a `SyntaxError`. Assign with the name alone.
- Trusting `typeof null`. It says `object`. When you need to know whether something is `null`, compare it with `null` instead, as the next lesson shows.

## What's next

- A variable is a name attached to a value. Use `const` by default and `let` when the value must change.
- The everyday types are string, number, and boolean. `undefined` means no value yet, and `null` means empty on purpose.
- `typeof` tells you the type of a value, and the type belongs to the value, not the name.

You can hold values under names. The next lesson puts them to work: arithmetic on numbers, comparisons that answer true or false, and the reason JavaScript has two different ways to ask whether two values are equal.

---

The code from this lesson is in this folder: [`book.html`](book.html), [`book.js`](book.js), [`change-type.js`](change-type.js), [`const-error.js`](const-error.js), [`const.js`](const.js), [`let.js`](let.js), [`nothing.js`](nothing.js), [`types.js`](types.js).

← [What JavaScript is](../../4-javascript/52-what-javascript-is) · [Contents](../../README.md) · [Operators and equality](../../4-javascript/54-operators-and-equality) →
