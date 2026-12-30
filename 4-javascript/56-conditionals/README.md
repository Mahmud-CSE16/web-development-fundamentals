# Conditionals

Lesson 56 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/56-conditionals)

[![Watch the video: Conditionals](figures/video.jpg)](https://www.youtube.com/watch?v=KRBCYklA6pw)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=KRBCYklA6pw)** · 14 min · available from 10 February 2027, 00:00 UTC

> In this lesson you'll make code choose between paths with if, else, switch, and the ternary operator, and learn which values count as true.

## What you'll learn

- Run code only when a condition is true, with `if`, `else`, and `else if`
- Combine conditions with `&&`, `||`, and `!`
- Predict which values count as true and which count as false
- Choose between two values in one line with the ternary operator
- Match one value against a list of options with `switch`

## Concept

Until now every program ran every line. A `conditional` is a fork in the road: the program asks a question with a true or false answer and runs one piece of code or another depending on it. The question goes in parentheses after the word `if`, and the code to run goes in curly braces, called a block.

```mermaid
flowchart TD
  A{"stock > 0 ?"} -- true --> B["Print In stock"]
  A -- false --> C["Print Sold out"]
  B --> D([The program carries on])
  C --> D
```

*One question, two paths, and both paths join again afterwards.*

Two paths are not always enough. An `else if` adds another question, asked only when the one before it was false. The chain is read from the top, the first true condition wins, and everything after it is skipped, so the order of the questions matters.

```mermaid
flowchart TD
  A{"stock === 0 ?"} -- true --> B([Sold out])
  A -- false --> C{"stock < 3 ?"}
  C -- true --> D([Only a few left])
  C -- false --> E([In stock])
```

*The second question is asked only if the first answer was false.*

Two questions can be joined into one. `&&` means "and": the result is true only when both sides are true. `||` means "or": true when at least one side is. An exclamation mark in front, `!`, means "not" and flips true to false.

A condition does not have to be a comparison. Put any value there and JavaScript coerces it to a boolean. A short list of values count as false and are called `falsy`. Every other value counts as true and is called `truthy`, including some that look empty.

| Value                         | In a condition | Why                         |
|-------------------------------|----------------|-----------------------------|
| `0`                           | false          | Zero                        |
| `""`                          | false          | A string with no characters |
| `null`, `undefined`, `NaN`    | false          | Nothing, or not a number    |
| `"0"`                         | true           | A string with one character |
| `" "`                         | true           | A space is a character      |
| `-1`                          | true           | Any number except zero      |

When all you need is one of two values, a full `if` and `else` is a lot of lines. The `ternary` operator does it inside one expression. It has three parts: a condition, the value to use when it is true, and the value to use when it is false.

| Part      | In `stock > 0 ? "In stock" : "Sold out"` | Meaning          |
|-----------|-------------------------------------------|------------------|
| Before `?` | `stock > 0`                              | The question     |
| After `?`  | `"In stock"`                             | The value if true |
| After `:`  | `"Sold out"`                             | The value if false |

A `switch` compares one value against a list of exact matches, like a signpost with one arm for each destination. Each `case` names a match, `break` ends it, and `default` catches everything that matched nothing.

```mermaid
flowchart LR
  A[genre] -->|Classic| B([Shelf A])
  A -->|Horror| C([Shelf B])
  A -->|anything else| D([Ask at the desk])
```

*A switch picks one branch by exact match.*

## Code

The smallest conditional. The block between the braces runs only when the condition is true; the last line is outside the block, so it always runs.

```javascript
// if.js
const stock = 3;

if (stock > 0) {
  console.log("In stock");
}

console.log("Done");
```

**What the code does**

- **Line 1**: Three copies.
- **Line 3**: The question, in parentheses: is stock greater than zero? Then the opening brace of the block.
- **Line 4**: Inside the block, indented to show it belongs to the if.
- **Line 5**: The closing brace ends the block.
- **Line 7**: Not inside any block.

**Output**

```text
In stock
Done
```

Add `else` for the other path. Exactly one of the two blocks runs, never both and never neither.

```javascript
// else.js
const stock = 0;

if (stock > 0) {
  console.log("In stock");
} else {
  console.log("Sold out");
}
```

**What the code does**

- **Line 1**: This time there are no copies.
- **Lines 3-4**: The same question and the same block as before.
- **Lines 5-6**: else, with a block of its own for when the answer is false.

**Output**

```text
Sold out
```

A chain with three outcomes. With a stock of 2, work out which block runs before you read the output.

```javascript
// else-if.js
const stock = 2;

if (stock === 0) {
  console.log("Sold out");
} else if (stock < 3) {
  console.log(`Only ${stock} left`);
} else {
  console.log("In stock");
}
```

**What the code does**

- **Lines 3-4**: First question: is stock exactly zero?
- **Lines 5-6**: Asked only if the first answer was false: is stock less than three?
- **Lines 7-8**: Runs when every question above was false.

**Output**

```text
Only 2 left
```

Combining conditions. The first three lines print what each operator gives, and the `if` uses one of them as its condition.

```javascript
// logic.js
const price = 9.99;
const stock = 2;

console.log(price < 10 && stock > 0);
console.log(price > 20 || stock > 0);
console.log(!(stock > 0));

if (price < 10 && stock > 0) {
  console.log("A bargain you can buy today");
}
```

**What the code does**

- **Line 4**: And: is the price under ten, and is there stock?
- **Line 5**: Or: is the price over twenty, or is there stock?
- **Line 6**: Not: the opposite of "there is stock".
- **Lines 8-10**: The and condition, deciding whether a block runs.

**Output**

```text
true
true
false
A bargain you can buy today
```

Truthy and falsy. The condition here is a string with nothing in it, not a comparison. `Boolean` on the last line converts a value the same way a condition does, so you can see the answer.

```javascript
// truthy.js
const typed = "";

if (typed) {
  console.log(`Searching for ${typed}`);
} else {
  console.log("Type something first");
}

console.log(Boolean("0"), Boolean(0), Boolean(" "));
```

**What the code does**

- **Line 1**: An empty search box.
- **Lines 3-7**: The value itself is the condition. An empty string is falsy, so the else block runs.
- **Line 9**: Three values converted to booleans: the string zero, the number zero, and a string holding one space.
- **Output**: The last line is the trap. The string "0" is truthy because it has a character in it. Only the number zero is falsy.

**Output**

```text
Type something first
true false true
```

The ternary operator chooses a value. Each line here would take five lines as an `if` and `else`.

```javascript
// ternary.js
const stock = 0;
const total = 38.97;

const label = stock > 0 ? "In stock" : "Sold out";
const shipping = total >= 35 ? 0 : 4.99;

console.log(label);
console.log(shipping);
```

**What the code does**

- **Lines 1-2**: No stock, and an order total of 38.97.
- **Line 4**: If stock is above zero, label is In stock; otherwise it is Sold out.
- **Line 5**: Orders of 35 or more ship free; smaller ones pay 4.99.
- **Lines 7-8**: Print both choices.

**Output**

```text
Sold out
0
```

A `switch` on a genre. JavaScript compares the value with each case using strict equality and jumps to the first match.

```javascript
// switch.js
const genre = "Horror";
switch (genre) {
  case "Classic":
    console.log("Shelf A");
    break;
  case "Horror":
    console.log("Shelf B");
    break;
  default:
    console.log("Ask at the desk");
}
```

**What the code does**

- **Lines 1-2**: The value to examine goes in the parentheses after switch.
- **Lines 3-5**: If genre is Classic, print Shelf A, then break out of the switch.
- **Lines 6-8**: If genre is Horror, print Shelf B, then break.
- **Lines 9-10**: default runs when no case matched.

**Output**

```text
Shelf B
```

Now a decision that shows on a page. The HTML is a book with an empty paragraph for its stock message.

```html
<!-- status.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <script src="status.js" defer></script>
  </head>
  <body>
    <h2>Dune</h2>
    <p>$12.99</p>
    <p id="status"></p>
  </body>
</html>
```

**What the code does**

- **Line 5**: The script, loaded with defer.
- **Lines 8-10**: The title, the price, and an empty paragraph with the id status.

The script picks a message from the stock count. It starts with the usual message and replaces it only if one of the conditions is true. The last line puts the message on the page.

```javascript
// status.js
const stock = 2;

let message = "In stock";
if (stock === 0) {
  message = "Sold out";
} else if (stock < 3) {
  message = `Only ${stock} left`;
}
console.log(message);

document.querySelector("#status").textContent = message;
```

**What the code does**

- **Line 1**: Two copies.
- **Line 3**: The message for the ordinary case. It is a let, because it may be replaced.
- **Lines 4-8**: Replace the message if stock is zero, or if it is low. There is no else: when neither is true, the first message stays.
- **Line 9**: Log the result.
- **Line 11**: Put the message into the empty paragraph.

With two copies, the second condition is true, so the page warns that stock is low.

![Stock is 2, so the page says Only 2 left.](figures/fig-04.jpg)

*Stock is 2, so the page says Only 2 left.*

Change one value, the stock, and leave every other line alone.

```javascript
// status.js
const stock = 0;

let message = "In stock";
if (stock === 0) {
  message = "Sold out";
} else if (stock < 3) {
  message = `Only ${stock} left`;
}
console.log(message);

document.querySelector("#status").textContent = message;
```

**What the code does**

- **Line 1**: Zero copies. Nothing else changed.

The same code took the other path. Different data, different page.

![Stock is 0, so the same script now says Sold out.](figures/fig-05.jpg)

*Stock is 0, so the same script now says Sold out.*

## Try it yourself

Create `shipping.js` with a `total` variable. Print "Free shipping" when the total is 35 or more, "Shipping: $2.99" when it is at least 20, and "Shipping: $4.99" otherwise. Run it three times with totals of 40, 25, and 10. Then add one line that uses a ternary to print "Gift wrap available" or "No gift wrap", depending on whether the total is over 15.

## Common mistakes

- Writing one equals sign in a condition. `if (stock = 0)` does not ask a question. It assigns zero to stock, zero is falsy, and the block never runs.
- Leaving out `break` in a `switch`. Without it, JavaScript keeps going into the next case and runs that code too.
- Expecting the strings `"0"` and `"false"` to be falsy. Any string with at least one character is truthy. Convert with `Number` first, or compare with `===`.

## What's next

- `if`, `else if`, and `else` run one block out of several; the first true condition wins.
- Six values are falsy: `false`, `0`, `""`, `null`, `undefined`, and `NaN`. Everything else is truthy.
- Use a ternary to choose a value, and a `switch` to match one value against exact options.

Your programs can now take different paths. The next lesson adds the other half of control: doing the same steps many times, once for each book in a list, without writing them out again and again.

---

The code from this lesson is in this folder: [`else-if.js`](else-if.js), [`else.js`](else.js), [`if.js`](if.js), [`logic.js`](logic.js), [`status.html`](status.html), [`status.js`](status.js), [`switch.js`](switch.js), [`ternary.js`](ternary.js), [`truthy.js`](truthy.js).

← [Strings and template literals](../../4-javascript/55-strings-and-template-literals) · [Contents](../../README.md) · [Loops](../../4-javascript/57-loops) →
