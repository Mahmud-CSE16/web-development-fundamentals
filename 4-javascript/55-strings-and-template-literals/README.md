# Strings and template literals

Lesson 55 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/55-strings-and-template-literals)

[![Watch the video: Strings and template literals](figures/video.jpg)](https://www.youtube.com/watch?v=uwhqCrwD4Y8)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=uwhqCrwD4Y8)** · 14 min · available from 9 February 2027, 12:00 UTC

> In this lesson you'll create, search, and change text, and build strings from values with template literals.

## What you'll learn

- Build a string from values with a template literal
- Read the length of a string and pick out single characters
- Search inside a string with `includes`, `startsWith`, and `indexOf`
- Clean up and change text with `trim`, `toLowerCase`, `slice`, and `replaceAll`
- Format a price with two decimals

## Concept

A string is a row of characters between two quote marks. JavaScript accepts three kinds of quote. Single and double quotes make exactly the same string, so pick one and stay with it; this course uses double quotes. The third kind, the backtick, sits at the top left of most keyboards and makes a `template literal`, which can do more.

| Quote mark   | Looks like | What is special                      |
|--------------|------------|--------------------------------------|
| Double quote | `"Dune"`   | Nothing; the everyday choice         |
| Single quote | `'Dune'`   | Nothing; the same string             |
| Backtick     | A slanted quote | Can hold values and line breaks |

A template literal is a sentence with blanks in it, like a form letter. Each blank is written `${ }`, a dollar sign and a pair of curly braces, and whatever you put between the braces is worked out and dropped into the text at that spot.

```mermaid
flowchart LR
  A["name holds Alex"] --> B["Hello, ${name}"]
  B --> C(["Hello, Alex"])
```

*The placeholder is replaced by the value of the variable.*

Every character in a string has a position, called its `index`, and counting starts at zero, not one. The `length` of a string is how many characters it has. Because of the zero start, the last character sits at index length minus one.

```mermaid
flowchart LR
  A["D, index 0"] --- B["u, index 1"]
  B --- C["n, index 2"]
  C --- D["e, index 3"]
```

*The string Dune has length 4, and its last index is 3.*

Strings come with built-in actions called `methods`. You call one by writing the string, a dot, the method name, and parentheses, the same shape as `console.log`. Some methods answer a question about the text, and some give back a changed copy.

| Method               | Gives back                           |
|----------------------|--------------------------------------|
| `includes("and")`    | `true` if the text is inside         |
| `startsWith("Pri")`  | `true` if the string begins with it  |
| `trim()`             | A copy without spaces at the ends    |
| `toLowerCase()`      | A copy in small letters              |
| `slice(0, 4)`        | A copy of one part                   |
| `replaceAll("-", " ")` | A copy with every match swapped    |

The word "copy" in that table matters. A string can never be changed once it exists. Every method leaves the original alone and hands you a new string, so if you do not store or use the result, nothing has happened.

```mermaid
flowchart LR
  A["title holds dune"] --> B["title.toUpperCase()"]
  B --> C(["A new string: DUNE"])
  A --> D(["title still holds dune"])
```

*A method returns a new string and leaves the original as it was.*

Numbers have methods too, and one of them belongs in this lesson because its result is a string. `toFixed(2)` turns a number into text with exactly two digits after the decimal point, which is how a price should look on a page.

## Code

Two ways to build the same sentence from variables. The first joins pieces with plus signs. The second is a template literal, and the last line shows that a placeholder can hold a calculation as well as a name.

```javascript
// join.js
const title = "Dune";
const price = 12.99;
const quantity = 3;

console.log(title + " costs $" + price);
console.log(`${title} costs $${price}`);
console.log(`Total: $${price * quantity}`);
```

**What the code does**

- **Lines 1-3**: A title, a price and a quantity.
- **Line 5**: Joining with plus. Every space and every quote mark has to be placed by hand.
- **Line 6**: The same sentence in backticks. The first dollar sign before price is an ordinary character; the second one starts the placeholder.
- **Line 7**: A placeholder can hold any calculation. It is worked out first, and the result goes into the text.

**Output**

```text
Dune costs $12.99
Dune costs $12.99
Total: $38.97
```

Length and positions. Square brackets after a string pick the character at that index, and `at(-1)` counts from the end.

```javascript
// length.js
const title = "Dune";

console.log(title.length);
console.log(title[0]);
console.log(title[3]);
console.log(title.at(-1));
console.log(title[4]);
```

**What the code does**

- **Line 3**: How many characters. No parentheses: length is a fact about the string, not an action.
- **Lines 4-5**: The first character is at index 0, and the fourth is at index 3.
- **Line 6**: The last character, without counting.
- **Line 7**: An index past the end.
- **Output**: Four characters, so the indexes run from 0 to 3. Asking for index 4 does not fail; it gives undefined.

**Output**

```text
4
D
e
e
undefined
```

Searching. Three methods ask whether, and where, one piece of text appears inside another.

```javascript
// search.js
const title = "Pride and Prejudice";

console.log(title.includes("and"));
console.log(title.includes("And"));
console.log(title.startsWith("Pride"));
console.log(title.indexOf("and"));
```

**What the code does**

- **Lines 3-4**: Is this text inside the title? Asked twice, with one letter in a different case.
- **Line 5**: Does the title begin with this text?
- **Line 6**: At which index does the text start?
- **Output**: The second answer is false. To a program, a capital A and a small a are different characters. The 6 on the last line is the index where the word begins, counting from zero.

**Output**

```text
true
false
true
6
```

Methods do not change the string they are called on. This file calls `toUpperCase` twice, and only the second call keeps the result.

```javascript
// copy.js
const title = "dune";

title.toUpperCase();
console.log(title);

const loud = title.toUpperCase();
console.log(loud);
```

**What the code does**

- **Lines 3-4**: Call the method and throw the result away, then print title.
- **Lines 6-7**: Call it again, store the result under a new name, and print that.

**Output**

```text
dune
DUNE
```

A real use. A visitor typed a title into a search box with stray spaces and capitals, and you want to know whether it matches a book. Methods can be chained: each one works on the result of the one before it.

```javascript
// clean.js
const typed = "  DUNE ";
const title = "Dune";

console.log(typed === title);

const clean = typed.trim().toLowerCase();
console.log(clean);
console.log(clean === title.toLowerCase());
```

**What the code does**

- **Lines 1-2**: What the visitor typed, and the title in the catalog.
- **Line 4**: Compare them as they are.
- **Line 6**: Remove the spaces at both ends, then make the result lowercase.
- **Lines 7-8**: Print the cleaned text, and compare it with the title in lowercase.

**Output**

```text
false
dune
true
```

Taking a part of a string and replacing inside it. `slice` takes a start index and an end index, and stops before the end.

```javascript
// parts.js
const id = "pride-and-prejudice";

console.log(id.slice(0, 5));
console.log(id.replace("-", " "));
console.log(id.replaceAll("-", " "));
```

**What the code does**

- **Line 1**: A book id, with hyphens instead of spaces.
- **Line 3**: The characters from index 0 up to, but not including, index 5.
- **Line 4**: Swap a hyphen for a space.
- **Line 5**: Swap every hyphen for a space.
- **Output**: Compare the last two lines. replace changed only the first hyphen it found. replaceAll changed both.

**Output**

```text
pride
pride and-prejudice
pride and prejudice
```

Now a book card on a page. The HTML has three empty elements, and the script builds the text for each one.

```html
<!-- card.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <script src="card.js" defer></script>
  </head>
  <body>
    <h2 id="title"></h2>
    <p id="byline"></p>
    <p id="price"></p>
  </body>
</html>
```

**What the code does**

- **Line 5**: The script, loaded with defer.
- **Lines 8-10**: A heading and two paragraphs, all empty, each with an id.

The script builds a byline and a price label with template literals, then puts the three strings on the page with the same kind of line as before.

```javascript
// card.js
const title = "War and Peace";
const author = "Leo Tolstoy";
const price = 14.50;

const byline = `by ${author}`;
const label = `$${price}`;
console.log(label);

document.querySelector("#title").textContent = title;
document.querySelector("#byline").textContent = byline;
document.querySelector("#price").textContent = label;
```

**What the code does**

- **Lines 1-3**: The data. The price is typed with two decimals.
- **Line 5**: The byline: the word by, then the author.
- **Line 6**: The label: a dollar sign, then the price.
- **Line 7**: Log the label to check it.
- **Lines 9-11**: Put the three strings into the three elements.

The byline is right, but the price lost its zero. A number does not remember how you typed it: 14.50 and 14.5 are the same number.

![The price shows as 14.5, with one decimal.](figures/fig-04.jpg)

*The price shows as 14.5, with one decimal.*

Formatting is the job of `toFixed`. One line changes.

```javascript
// card.js
const title = "War and Peace";
const author = "Leo Tolstoy";
const price = 14.50;

const byline = `by ${author}`;
const label = `$${price.toFixed(2)}`;
console.log(label);

document.querySelector("#title").textContent = title;
document.querySelector("#byline").textContent = byline;
document.querySelector("#price").textContent = label;
```

**What the code does**

- **Line 6**: Inside the placeholder, toFixed(2) turns the number into text with two decimals.

The card now shows the price the way a shop writes it, on the page and in the console.

![With toFixed(2) the price always has two decimals.](figures/fig-05.jpg)

*With toFixed(2) the price always has two decimals.*

## Try it yourself

Create `welcome.js`. Store a name as someone might type it, with spaces around it and the wrong capitals, such as `"  aLEX "`. Clean it so it reads `Alex`: trim it, then join the first character in uppercase to the rest in lowercase. Print one template literal that says `Welcome back, Alex. Your name has 4 letters.`

## Common mistakes

- Writing a placeholder inside ordinary quotes. `"Hello, ${name}"` prints the dollar sign and braces exactly as typed. Placeholders only work between backticks.
- Calling a method and not keeping the result. `title.trim();` on a line by itself changes nothing, because strings never change. Store the result or use it right away.
- Forgetting that searching is case-sensitive. `"Dune".includes("dune")` is `false`. Convert both sides to lowercase before you compare.

## What's next

- A template literal is written in backticks, and `${ }` drops a value or a calculation into the text.
- Characters are counted from zero, and `length` tells you how many there are.
- String methods return a new string or an answer. The original string never changes.

You can now build any text a page needs. So far every program has run every line, top to bottom. The next lesson lets a program choose: run one piece of code when a condition is true, and another when it is not.

---

The code from this lesson is in this folder: [`card.html`](card.html), [`card.js`](card.js), [`clean.js`](clean.js), [`copy.js`](copy.js), [`join.js`](join.js), [`length.js`](length.js), [`parts.js`](parts.js), [`search.js`](search.js).

← [Operators and equality](../../4-javascript/54-operators-and-equality) · [Contents](../../README.md) · [Conditionals](../../4-javascript/56-conditionals) →
