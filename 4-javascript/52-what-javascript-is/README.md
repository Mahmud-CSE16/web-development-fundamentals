# What JavaScript is

Lesson 52 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/52-what-javascript-is)

[![Watch the video: What JavaScript is](figures/video.jpg)](https://www.youtube.com/watch?v=V2unsb81GRw)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=V2unsb81GRw)** · 14 min · available from 8 February 2027, 00:00 UTC

> In this lesson you'll learn what JavaScript does on a page, add your first script, and use the console to see what your code is doing.

## What you'll learn

- Explain what JavaScript adds to a page that HTML and CSS cannot
- Run a JavaScript file in the terminal and read what it prints
- Print values with `console.log` to see what your code is doing
- Load a script into a page with the `script` element and `defer`
- Say what a name like ES2015 means

## Concept

HTML and CSS are descriptions. HTML says what is on the page and CSS says how it looks, and neither can make a decision or react to a click. JavaScript is a programming language: you write a `program`, a list of instructions, and the computer carries them out one after another, like the steps of a recipe.

| Language   | What you write            | Example                               |
|------------|---------------------------|---------------------------------------|
| HTML       | A description of content  | This is a heading                     |
| CSS        | A description of looks    | Headings are dark blue                |
| JavaScript | Instructions to carry out | When the button is clicked, open the menu |

On a page, JavaScript mostly waits. Something happens, such as a click, a key press, or the page finishing loading, and a piece of your program runs and changes what the visitor sees. A menu that opens, a list of books that shrinks as you type in a search box, a form that points out a missing email: all three are JavaScript.

```mermaid
flowchart LR
  A([Something happens]) --> B[Your JavaScript runs]
  B --> C([The page changes])
```

*The pattern behind almost everything JavaScript does on a page.*

JavaScript cannot run by itself. It needs a program called an `engine` that reads your instructions and carries them out. Every browser has an engine built in, and Node, which you installed in the setup lesson, is the engine from the Chrome browser packaged to run without a page. So the same file can run in two places.

```mermaid
flowchart LR
  A["hello.js"] --> B[Browser]
  A --> C[Node]
  B --> D([Runs inside a web page])
  C --> E([Runs in the terminal])
```

*One language, two places to run it.*

The `console` is where a program writes notes for its developer, and `console.log` is the instruction that writes one. Visitors never see the console, so you can print as much as you like while you work out what your code is doing. Where the notes show up depends on where the code runs.

| Where the code runs   | Where the message appears      |
|-----------------------|--------------------------------|
| A page in the browser | DevTools, on the Console tab   |
| Node                  | The terminal, under the command |

A page loads a script the same way it loads a stylesheet: one element in the `head` that names a file. For CSS that element is `link`. For JavaScript it is `script` with a `src` attribute, and unlike `link` it needs a closing tag.

```mermaid
flowchart LR
  A["index.html"] -->|link| B["styles.css"]
  A -->|script| C["app.js"]
```

*The page names its stylesheet and its script.*

The browser reads HTML from top to bottom, and a plain `script` in the head stops it: nothing more of the page is built until the script has downloaded and run. That means the script runs while the body does not exist yet. The `defer` attribute changes the order. The browser keeps building the page and runs the script once the page is complete.

| The tag                | Page building   | The script runs          |
|------------------------|-----------------|--------------------------|
| `script` alone         | Stops and waits | Before the body exists   |
| `script` with `defer`  | Carries on      | After the page is built  |

The standard that defines the language is called `ECMAScript`, shortened to ES. A new edition comes out every year and is named after the year. Browsers update themselves, so what this course teaches works in every current browser.

| Name you will see   | What it means                        |
|---------------------|--------------------------------------|
| ECMAScript          | The standard that defines JavaScript |
| ES2015, also ES6    | The 2015 edition, a large update     |
| ES2016 and later    | One smaller edition every year       |

## Code

Start in the terminal, where there is nothing but the language. This file holds one instruction: write a line of text to the console. Save it as `hello.js` and run it with `node hello.js`.

```javascript
// hello.js
console.log("Hello from JavaScript");
```

**Output**

```text
Hello from JavaScript
```

A program is usually more than one instruction. Each instruction is called a `statement` and ends with a semicolon, and statements run in the order they are written, from the top down.

```javascript
// order.js
console.log("Harbor Books");
console.log("Independent bookshop by the water.");
console.log("Open every day, 9 to 6.");
```

**Output**

```text
Harbor Books
Independent bookshop by the water.
Open every day, 9 to 6.
```

`console.log` prints more than text. Anything inside quotes is text and is printed exactly as written. Without quotes, JavaScript works the value out first. Several values separated by commas are printed on one line.

```javascript
// values.js
console.log("9 + 6");
console.log(9 + 6);
console.log("Dune costs", 12.99);
```

**Output**

```text
9 + 6
15
Dune costs 12.99
```

A line that starts with two slashes is a `comment`. The engine skips it, so a comment is a note for people. Putting two slashes in front of a statement switches that statement off without deleting it.

```javascript
// comments.js
// Print the shop name, then the closing time.
console.log("Harbor Books");
// console.log("This line is switched off");
console.log("Closes at 6");
```

**Output**

```text
Harbor Books
Closes at 6
```

Now the browser. This page has a heading, two paragraphs, and a `script` element in the head that names `app.js`. There is no `defer` yet, on purpose.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <script src="app.js"></script>
  </head>
  <body>
    <h1>Harbor Books</h1>
    <p>Independent bookshop by the water.</p>
    <p>Open every day, 9 to 6.</p>
  </body>
</html>
```

**What the code does**

- **Lines 1-2**: The same start as every page: the doctype and the html element.
- **Lines 3-6**: The head. Line five is the new one: a script element whose src attribute names the file to load, followed by its closing tag.
- **Lines 7-11**: The body: one heading and two paragraphs. Nothing here mentions JavaScript.

The script is one statement, the same kind you ran in the terminal.

```javascript
// app.js
console.log("Hello from app.js");
```

The page looks exactly as it would without a script. The message went to the console, drawn here under the page, where only a developer looks.

![The page is unchanged; the message is in the console.](figures/fig-04.jpg)

*The page is unchanged; the message is in the console.*

Now ask the script about the page. This statement counts the paragraphs in the document and prints the number. How it finds them is the subject of the DOM lesson; for now, read it as "how many `p` elements are there". The page has two.

```javascript
// app.js
console.log("Paragraphs found:", document.querySelectorAll("p").length);
```

The same page, reloaded. The script says zero, because it ran in the head, before the browser had reached the body.

![Without defer, the script runs before the paragraphs exist.](figures/fig-05.jpg)

*Without defer, the script runs before the paragraphs exist.*

The fix is one word in the HTML. Add `defer` to the script element and change nothing else.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <script src="app.js" defer></script>
  </head>
  <body>
    <h1>Harbor Books</h1>
    <p>Independent bookshop by the water.</p>
    <p>Open every day, 9 to 6.</p>
  </body>
</html>
```

**What the code does**

- **Line 5**: The only change is the word defer after the file name. It tells the browser to finish building the page first and run the script afterwards.
- **Lines 7-11**: The body is untouched.

With `defer` the script waits for the whole page, and it finds both paragraphs.

![With defer, the script runs after the page is built.](figures/fig-06.jpg)

*With defer, the script runs after the page is built.*

## Try it yourself

Make a folder with an `index.html` and an `app.js`, linked with a `script` element that has `defer`. In `app.js`, log three lines: your name, your city, and the result of `24 * 7`, where the star means multiply. Open the page, open DevTools on the Console tab, and check that all three appear. Then run the same file with `node app.js`.

## Common mistakes

- Leaving out the closing `</script>` tag. The browser then treats the rest of the page as script text, and the page comes up blank.
- Putting a script in the head without `defer`, then wondering why it finds nothing on the page. It ran before the body was built.
- Looking for `console.log` output on the page. It is never on the page. Open DevTools and choose the Console tab.

## What's next

- JavaScript is a programming language: statements that run from the top down, in a browser or in Node.
- `console.log` writes to the console, which is the developer's view of what the code is doing.
- A page loads a script with a `script` element in the head, and `defer` makes it wait until the page is built.

You can run a statement and see its result. A program needs to remember things between statements, so the next lesson gives values a name, with `let` and `const`, and introduces the kinds of value JavaScript has.

---

The code from this lesson is in this folder: [`app.js`](app.js), [`comments.js`](comments.js), [`hello.js`](hello.js), [`index.html`](index.html), [`order.js`](order.js), [`values.js`](values.js).

← [Project: a responsive website](../../3-css/51-project-responsive-site) · [Contents](../../README.md) · [Variables and types](../../4-javascript/53-variables-and-types) →
