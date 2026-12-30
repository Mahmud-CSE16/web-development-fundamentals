# Basic types and inference

Lesson 84 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/84-basic-types-and-inference)

[![Watch the video: Basic types and inference](figures/video.jpg)](https://www.youtube.com/watch?v=r9Fs7NeNm8Q)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=r9Fs7NeNm8Q)** · 15 min · available from 27 February 2027, 12:00 UTC

> In this lesson you'll annotate values, arrays, and tuples, and learn how much TypeScript works out without being told.

## What you'll learn

- Annotate a variable as a `string`, a `number`, or a `boolean`
- Read the two most common type errors and say what each one objects to
- Predict the type TypeScript infers when you leave the annotation off
- Type an array so that every item in it has the same type
- Use a tuple for a short list where each position has its own type

## Concept

A type annotation sits between the name and the equals sign. It is a colon followed by the name of a type. The value on the right has to match the type on the left, and so does every value given to that name later.

| Piece | In `let price: number = 12.99;` | What it does                  |
|-------|----------------------------------|-------------------------------|
| Name  | `price`                          | What you call the value       |
| Colon | `:`                              | Starts the annotation         |
| Type  | `number`                         | What the name may hold        |
| Value | `12.99`                          | Must match the type           |

Three types cover single values, and you have met all three: they are the words `typeof` prints. They are written in lowercase. TypeScript also knows a capitalized `String` and `Number`, which mean something else, so the lowercase spelling is the one to use.

| Type      | Example values       | Holds               |
|-----------|----------------------|---------------------|
| `string`  | `"Dune"`             | Text                |
| `number`  | `12.99` or `3`       | Any number          |
| `boolean` | `true` or `false`    | A yes or a no       |

A type controls two things: which values may be stored under the name, and what you may do with the value once it is there. A number has `toFixed` and no `toUpperCase`, so the checker allows one call and refuses the other.

| Line, for a `price` of type `number` | Verdict                              |
|--------------------------------------|--------------------------------------|
| `price = 9.5;`                       | Allowed: a number into a number      |
| `price = "9.50";`                    | Error: text into a number            |
| `price.toFixed(2)`                   | Allowed: numbers have this method    |
| `price.toUpperCase()`                | Error: numbers have no such method   |

You do not have to annotate everything. When a variable is created with a value, TypeScript reads the type from the value. This is `type inference`, and the result is exactly as strict as if you had written the annotation yourself.

| You write                       | TypeScript infers |
|---------------------------------|-------------------|
| `let stock = 5;`                | `number`          |
| `let genre = "Classic";`        | `string`          |
| `let inStock = true;`           | `boolean`         |
| `let prices = [12.99, 8.75];`   | `number[]`        |

That leaves a short rule for when to write an annotation. If the variable starts with a value, leave the annotation off and let inference work. Write one when there is no value to read the type from, which is the case for a variable created empty and for every function parameter.

```mermaid
flowchart TD
  A{Is it a function parameter?} -- yes --> B[Write the annotation]
  A -- no --> C{Is it created with a value?}
  C -- yes --> D[Leave it to inference]
  C -- no --> B
```

*Annotate where TypeScript has nothing to read the type from.*

An array type is the type of one item followed by square brackets. `number[]` is an array in which every item is a number. The checker then guards both directions: what you put into the array, and what you do with an item you take out.

| Type        | Every item is | Example                        |
|-------------|---------------|--------------------------------|
| `string[]`  | Text          | `["Dune", "Frankenstein"]`     |
| `number[]`  | A number      | `[12.99, 8.75, 10]`            |
| `boolean[]` | A yes or no   | `[true, false]`                |

A `tuple` is an array with a fixed length in which each position has its own type. `[string, number]` means exactly two items, text first and a number second. It suits a small fixed group, such as a title with its price. A tuple needs its annotation: without one, TypeScript infers an ordinary array.

| Question            | `number[]`         | `[string, number]`       |
|---------------------|--------------------|--------------------------|
| How many items?     | Any number         | Exactly two              |
| Type of each item?  | All the same       | One type per position    |
| Good for            | A list of prices   | One title and its price  |

## Code

Three annotated variables, used correctly. Each call on the last three lines is one that its type allows.

```typescript
// basics.ts
let title: string = "Dune";
let price: number = 12.99;
let inStock: boolean = true;

price = 9.5;

console.log(title.toUpperCase());
console.log(price.toFixed(2));
console.log(inStock, typeof inStock);
```

**What the code does**

- **Lines 1-3**: A string, a number, and a boolean, each with its annotation.
- **Line 5**: A new number for price. The type allows it.
- **Line 7**: toUpperCase belongs to strings.
- **Line 8**: toFixed belongs to numbers. It writes the number with two decimals.
- **Line 9**: The boolean and what typeof says about it.
- **Output**: The annotations changed nothing about how the code runs.

**Output**

```text
DUNE
9.50
true boolean
```

The same variables, used wrongly in three ways: text into a number, a number into a string, and a string method on a number.

```typescript
// wrong.ts
let title: string = "Dune";
let price: number = 12.99;

price = "9.50";
title = 1965;
console.log(price.toUpperCase());
```

**What the code does**

- **Lines 1-2**: The same annotations as before.
- **Line 4**: Text, in quotes, given to a name that holds numbers.
- **Line 5**: A number given to a name that holds text.
- **Line 6**: A method that only strings have, called on a number.

The compiler reports one error per line. Read the first two from right to left: the name is a `number`, and a `string` does not fit.

```bash
# check-wrong.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict wrong.ts
```

**Output**

```text
wrong.ts(4,1): error TS2322: Type 'string' is not assignable to type 'number'.
wrong.ts(5,1): error TS2322: Type 'number' is not assignable to type 'string'.
wrong.ts(6,19): error TS2339: Property 'toUpperCase' does not exist on type 'number'.
```

Now a file with no annotations at all. In the lesson on variables, JavaScript allowed `stock` to hold a number and then text. Line 4 tries the same thing.

```typescript
// infer.ts
let stock = 5;
let genre = "Classic";

stock = "sold out";
genre = genre.toUpperCase();
stock = stock - 1;
```

**What the code does**

- **Lines 1-2**: No annotations. TypeScript infers number for stock and string for genre.
- **Line 4**: Text given to stock.
- **Lines 5-6**: Two lines that respect the inferred types.

The error names the type `number`, though nobody wrote that word in the file. It was inferred from the `5`.

```bash
# check-infer.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict infer.ts
```

**Output**

```text
infer.ts(4,1): error TS2322: Type 'string' is not assignable to type 'number'.
```

Arrays next. One array is annotated and one is inferred, and each `push` adds an item of the wrong type.

```typescript
// arrays.ts
const prices: number[] = [12.99, 8.75, 10];
const titles = ["Dune", "Frankenstein", "The Odyssey"];

prices.push("11.25");
titles.push(1851);
```

**What the code does**

- **Line 1**: An array of numbers, annotated.
- **Line 2**: An array of strings, inferred from its three items.
- **Line 4**: Text pushed into the array of numbers.
- **Line 5**: A number pushed into the array of strings.

Both are refused, the inferred array as firmly as the annotated one.

```bash
# check-arrays.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict arrays.ts
```

**Output**

```text
arrays.ts(4,13): error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
arrays.ts(5,13): error TS2345: Argument of type 'number' is not assignable to parameter of type 'string'.
```

Tuples. The first line is correct. The second has its two items in the wrong order, and the third has one item too many.

```typescript
// tuples.ts
const dune: [string, number] = ["Dune", 12.99];
const frankenstein: [string, number] = [8.75, "Frankenstein"];
const odyssey: [string, number] = ["The Odyssey", 10, "Poetry"];
```

Line 2 gets two errors, one for each position. Line 3 gets one error with an indented second line that gives the reason.

```bash
# check-tuples.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict tuples.ts
```

**Output**

```text
tuples.ts(2,41): error TS2322: Type 'number' is not assignable to type 'string'.
tuples.ts(2,47): error TS2322: Type 'string' is not assignable to type 'number'.
tuples.ts(3,7): error TS2322: Type '[string, number, string]' is not assignable to type '[string, number]'.
  Source has 3 element(s) but target allows only 2.
```

Everything together, done correctly: an array of tuples for three featured books, turned into an array of strings ready to show.

```typescript
// featured.ts
const featured: [string, number][] = [
  ["Dune", 12.99],
  ["Frankenstein", 8.75],
  ["The Odyssey", 10],
];

const lines: string[] = [];
for (const [title, price] of featured) {
  lines.push(title + ": $" + price.toFixed(2));
}

console.log(lines);
```

**What the code does**

- **Lines 1-5**: A tuple type followed by square brackets: an array in which every item is a title and a price.
- **Line 7**: An empty array has no items to infer from, so it is annotated.
- **Line 8**: Destructuring each tuple. TypeScript knows title is a string and price is a number from their positions.
- **Line 9**: toFixed is allowed because price is a number. The result is text, which fits a string array.
- **Output**: Three strings, each price with two decimals.

**Output**

```text
[ 'Dune: $12.99', 'Frankenstein: $8.75', 'The Odyssey: $10.00' ]
```

The compiler agrees with the file, and says so by printing nothing.

```bash
# check-featured.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict featured.ts
```

**Output**

```text
(no output)
```

For the browser, this is `featured.js`: the same file written by hand without its two annotations, which is the JavaScript that `featured.ts` becomes.

```javascript
// featured.js
const featured = [
  ["Dune", 12.99],
  ["Frankenstein", 8.75],
  ["The Odyssey", 10],
];

const lines = [];
for (const [title, price] of featured) {
  lines.push(title + ": $" + price.toFixed(2));
}

console.log(lines);
```

**What the code does**

- **Line 1**: The tuple annotation is gone.
- **Line 7**: So is the string array annotation. Every other character is the same.

A page with an empty list loads that file, and a second script puts each line into the list.

```html
<!-- featured.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <script src="featured.js" defer></script>
    <script src="page.js" defer></script>
  </head>
  <body>
    <h2>Featured this week</h2>
    <ul id="featured"></ul>
  </body>
</html>
```

**What the code does**

- **Line 5**: The JavaScript that featured.ts became.
- **Line 6**: A second script that fills the list.
- **Line 10**: The empty list.

The second script is ordinary DOM code from the JavaScript part of the course.

```javascript
// page.js
const list = document.querySelector("#featured");
for (const line of lines) {
  const item = document.createElement("li");
  item.textContent = line;
  list.append(item);
}
```

**What the code does**

- **Line 1**: Find the empty list.
- **Lines 2-6**: For each string in lines, create a list item, set its text, and add it to the list.

The three lines built from the tuples are on the page, and the console shows the array that the script logged.

![Three tuples in, three list items out.](figures/fig-02.jpg)

*Three tuples in, three list items out.*

## Try it yourself

Create `shelf.ts`. Declare an annotated `string[]` of three book titles and an inferred array of their three prices. Add one tuple of type `[string, number, boolean]` for a title, a price, and whether it is in stock. Then push a value of the wrong type into each array, check the file with `tsc`, and match each error to its line.

## Common mistakes

- Writing `String` or `Number` with a capital letter in an annotation. Those names mean something different. The types for values are lowercase: `string`, `number`, `boolean`.
- Annotating every variable. `let stock: number = 5;` says the same thing twice. Leave the annotation off when the value is right there.
- Expecting a pair such as `["Dune", 12.99]` to be inferred as a tuple. Without an annotation it is an ordinary array, and the positions are not checked.

## What's next

- An annotation is a colon and a type after the name. The everyday types are `string`, `number`, and `boolean`.
- A variable created with a value gets its type by inference, and that type is enforced the same way.
- `number[]` is an array of numbers of any length. `[string, number]` is a tuple: fixed length, one type per position.

Variables are covered. The place where annotations do the most work is the boundary of a function: what it accepts and what it hands back. The next lesson types parameters and return values.

---

The code from this lesson is in this folder: [`arrays.ts`](arrays.ts), [`basics.ts`](basics.ts), [`featured.html`](featured.html), [`featured.js`](featured.js), [`featured.ts`](featured.ts), [`infer.ts`](infer.ts), [`page.js`](page.js), [`tuples.ts`](tuples.ts), [`wrong.ts`](wrong.ts).

← [Why TypeScript](../../5-typescript/83-why-typescript) · [Contents](../../README.md) · [Typing functions](../../5-typescript/85-typing-functions) →
