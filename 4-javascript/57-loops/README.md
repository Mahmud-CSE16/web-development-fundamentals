# Loops

Lesson 57 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/57-loops)

[![Watch the video: Loops](figures/video.jpg)](https://www.youtube.com/watch?v=pex2IGIHujw)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=pex2IGIHujw)** · 14 min · available from 10 February 2027, 12:00 UTC

> In this lesson you'll repeat work with for, while, and for of, and stop or skip a round on purpose.

## What you'll learn

- Repeat a block a set number of times with a `for` loop
- Repeat a block until a condition stops being true with `while`
- Visit each character of a string with `for...of`
- Leave a loop early with `break` and skip one round with `continue`
- Spot a loop that never ends and say why

## Concept

A `loop` runs the same block of code again and again. Instead of writing one line three times, you write it once and tell JavaScript when to stop. Every loop has the same shape: a question, a block that runs while the answer is true, and a jump back to the question. One pass through the block is called a round, or an iteration.

```mermaid
flowchart TD
  A{"Condition true?"} -- true --> B["Run the block"]
  B --> A
  A -- false --> C([Carry on after the loop])
```

*A loop is a conditional with an arrow that goes back up.*

The `for` loop is the one to use when you know how many rounds you want. Its parentheses hold three parts separated by semicolons: where the counter starts, the condition checked before every round, and the step that changes the counter after every round.

| Part      | In `for (let i = 1; i <= 3; i++)` | When it runs          |
|-----------|-----------------------------------|-----------------------|
| Start     | `let i = 1`                       | Once, before anything |
| Condition | `i <= 3`                          | Before every round    |
| Step      | `i++`                             | After every round     |

A `while` loop keeps only the condition. Use it when you cannot know the number of rounds in advance, such as saving money until you can afford a book. Something inside the block has to change what the condition looks at, or the answer never becomes false.

```mermaid
flowchart TD
  A{"saved < price ?"} -- true --> B["Save 5 more"]
  B --> C["Count one more week"]
  C --> A
  A -- false --> D([Buy the book])
```

*A while loop runs until its condition becomes false.*

A `for...of` loop has no counter and no condition. It walks through a sequence of values and hands you one value per round, like dealing cards from a deck until the deck is empty. A string is a sequence of characters, so `for...of` on a string gives you one character at a time.

| Loop       | Use it when                           | Ends when                  |
|------------|---------------------------------------|----------------------------|
| `for`      | You know the number of rounds         | The condition is false     |
| `while`    | You repeat until something happens    | The condition is false     |
| `for...of` | You want every value in a sequence    | The values run out         |

Two keywords change the route inside any loop. The first, `break`, leaves the loop immediately; it is the same word that ended a case in a `switch`. The second, `continue`, abandons the current round only and goes straight to the next one.

```mermaid
flowchart LR
  A["Round 1"] --> B["Round 2"]
  B -->|continue| C["Round 3"]
  C -->|break| D([After the loop])
  C -.-> E["Round 4, never runs"]
```

*continue skips the rest of one round. break skips every round that is left.*

A loop whose condition never becomes false is an `infinite loop`. The program does not crash; it runs forever and prints the same thing until you stop it. In a terminal you stop it with `Ctrl` and `C`, and on a page the tab freezes. It almost always means the step is missing or goes the wrong way.

## Code

The smallest `for` loop. The block is written once and runs three times, and the counter `i` holds a different number in each round.

```javascript
// for.js
for (let i = 1; i <= 3; i++) {
  console.log(`Round ${i}`);
}

console.log("Done");
```

**What the code does**

- **Line 1**: Start i at 1, keep going while i is at most 3, and add 1 after each round.
- **Line 2**: The block. It can use i like any other variable.
- **Line 3**: The closing brace. From here JavaScript runs the step and goes back to the condition.
- **Line 5**: Outside the loop. It runs once, after the last round.

**Output**

```text
Round 1
Round 2
Round 3
Done
```

A loop is useful because each round can compute something different from the counter. This one prints what one to four copies of Dune cost.

```javascript
// price-list.js
const price = 12.99;

for (let copies = 1; copies <= 4; copies++) {
  const total = price * copies;
  console.log(`${copies} x Dune: $${total.toFixed(2)}`);
}
```

**What the code does**

- **Line 1**: The price of one copy.
- **Line 3**: The counter can have any name. This one is called copies and goes from 1 to 4.
- **Line 4**: A new total is worked out in every round.
- **Line 5**: Print the round's number and its total, with two decimals.

**Output**

```text
1 x Dune: $12.99
2 x Dune: $25.98
3 x Dune: $38.97
4 x Dune: $51.96
```

A loop can also build one result across its rounds. Create a variable before the loop, change it in every round, and read it afterwards.

```javascript
// sum.js
let sum = 0;

for (let n = 1; n <= 5; n++) {
  sum += n;
}

console.log(sum);
```

**What the code does**

- **Line 1**: The running total starts at zero, outside the loop, so it survives from round to round.
- **Line 3**: Five rounds, with n going from 1 to 5.
- **Line 4**: Add this round's number to the total.
- **Line 7**: Read the total once the loop has finished.

**Output**

```text
15
```

Now `while`. You save 5 a week and want a book that costs 12.99. Nobody tells the loop how many weeks that takes; it keeps going until the condition is false.

```javascript
// while.js
const price = 12.99;
let saved = 0;
let weeks = 0;

while (saved < price) {
  saved += 5;
  weeks++;
  console.log(`Week ${weeks}: saved $${saved}`);
}
console.log(`You can buy it after ${weeks} weeks`);
```

**What the code does**

- **Lines 1-3**: The target, the money saved so far, and a week counter.
- **Line 5**: The condition, checked before every round: is there still too little money?
- **Lines 6-7**: The lines that change what the condition looks at. Without them the loop never ends.
- **Line 8**: Report the round.
- **Line 10**: Runs once the condition has turned false.

**Output**

```text
Week 1: saved $5
Week 2: saved $10
Week 3: saved $15
You can buy it after 3 weeks
```

`for...of` on a string. The variable after `const` receives the next character in each round, and the loop ends by itself after the last one.

```javascript
// for-of.js
const title = "Dune";

for (const letter of title) {
  console.log(letter);
}
```

**What the code does**

- **Line 1**: A string with four characters.
- **Line 3**: For each letter of the title. A new const is made in every round, holding one character.
- **Line 4**: Use the character.

**Output**

```text
D
u
n
e
```

`break` stops a loop early. This loop collects the characters of a title until it meets the first space, which leaves the first word.

```javascript
// break.js
const title = "Pride and Prejudice";
let firstWord = "";

for (const letter of title) {
  if (letter === " ") {
    break;
  }
  firstWord += letter;
}
console.log(firstWord);
```

**What the code does**

- **Lines 1-2**: The title, and an empty string to collect letters in.
- **Line 4**: Walk through the title one character at a time.
- **Lines 5-7**: If this character is a space, leave the loop now. No later round runs.
- **Line 8**: Otherwise add the character to the result.
- **Line 10**: Print what was collected.

**Output**

```text
Pride
```

`continue` skips one round and carries on. This loop counts the letters in a book id and does not count the hyphens.

```javascript
// continue.js
const id = "war-and-peace";
let letters = 0;

for (const character of id) {
  if (character === "-") {
    continue;
  }
  letters++;
}
console.log(`${id.length} characters, ${letters} letters`);
```

**What the code does**

- **Lines 1-2**: A book id with two hyphens, and a counter that starts at zero.
- **Line 4**: Walk through every character.
- **Lines 5-7**: If it is a hyphen, skip the rest of this round and move to the next character.
- **Line 8**: Only reached for characters that are not hyphens.
- **Line 10**: Compare the full length with the count.

**Output**

```text
13 characters, 11 letters
```

Now a loop that writes part of a page. The HTML has a heading and an empty list with the id `prices`.

```html
<!-- prices.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <script src="prices.js" defer></script>
  </head>
  <body>
    <h2>Dune: buy more than one</h2>
    <ul id="prices"></ul>
  </body>
</html>
```

**What the code does**

- **Line 5**: The script, loaded with defer.
- **Lines 8-9**: A heading and an unordered list with nothing in it.

The script is the price list loop again. The line with `innerHTML` adds one list item to the list as HTML text; the lessons on the DOM cover that properly, and a safer way to do it.

```javascript
// prices.js
const price = 12.99;
const list = document.querySelector("#prices");

for (let copies = 1; copies <= 3; copies++) {
  const total = (price * copies).toFixed(2);
  list.innerHTML += `<li>${copies} x Dune: $${total}</li>`;
  console.log(`Added row ${copies}`);
}
```

**What the code does**

- **Lines 1-2**: The price, and the empty list found by its id and kept under the name list.
- **Line 4**: Three rounds.
- **Line 5**: This round's total, formatted.
- **Line 6**: Add a list item, built with a template literal, to whatever the list already holds.
- **Line 7**: Log each round so the console shows the loop working.

The list was empty in the HTML. Each round of the loop added one item, so three rounds made three rows.

![Three rounds of the loop wrote three list items.](figures/fig-04.jpg)

*Three rounds of the loop wrote three list items.*

Change one number in the condition, from 3 to 6, and leave everything else alone.

```javascript
// prices.js
const price = 12.99;
const list = document.querySelector("#prices");

for (let copies = 1; copies <= 6; copies++) {
  const total = (price * copies).toFixed(2);
  list.innerHTML += `<li>${copies} x Dune: $${total}</li>`;
  console.log(`Added row ${copies}`);
}
```

**What the code does**

- **Line 4**: The only change: the loop now runs while copies is at most 6.

The same block ran six times. Twice as much page, and not one more line of code.

![Six rounds, six list items, from the same script.](figures/fig-05.jpg)

*Six rounds, six list items, from the same script.*

## Try it yourself

Create `countdown.js`. Use a `for` loop to print the numbers from 10 down to 1, then print "Open" after the loop. Next, change the loop so it skips the number 5 with `continue`. Last, write a `for...of` loop over the string "Frankenstein" that counts how many times the letter n appears, and print the count.

## Common mistakes

- Forgetting to change the variable the condition tests. `while (saved < price)` with no line that raises `saved` is an infinite loop. If the terminal keeps printing, press `Ctrl` and `C` and look for the missing step.
- Being off by one. `i < 3` starting from 1 gives two rounds, and `i <= 3` gives three. Say the first and last value of the counter out loud before you run the loop.
- Reading the counter after a `for` loop. A variable made with `let` in the parentheses exists only inside the loop. To keep a result, create a variable before the loop and change it inside.

## What's next

- A loop repeats a block while a condition is true: `for` when you can count the rounds, `while` when you cannot.
- `for...of` hands you each value of a sequence in turn, with no counter to manage.
- `break` leaves the loop, `continue` skips to the next round, and a condition that never turns false loops forever.

You have now written the same price calculation in three different files. The next lesson gives a set of steps a name, so you write them once and run them from anywhere by calling that name.

---

The code from this lesson is in this folder: [`break.js`](break.js), [`continue.js`](continue.js), [`for-of.js`](for-of.js), [`for.js`](for.js), [`price-list.js`](price-list.js), [`prices.html`](prices.html), [`prices.js`](prices.js), [`sum.js`](sum.js), [`while.js`](while.js).

← [Conditionals](../../4-javascript/56-conditionals) · [Contents](../../README.md) · [Functions](../../4-javascript/58-functions) →
