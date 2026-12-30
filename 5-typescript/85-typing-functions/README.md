# Typing functions

Lesson 85 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/85-typing-functions)

[![Watch the video: Typing functions](figures/video.jpg)](https://www.youtube.com/watch?v=7ewv0db-uVs)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=7ewv0db-uVs)** · 15 min · available from 28 February 2027, 00:00 UTC

> In this lesson you'll type parameters and return values, and make parameters optional or give them defaults.

## What you'll learn

- Annotate the parameters and the return value of a function
- Read the errors for a wrong argument, a missing argument, and a missing `return`
- Make a parameter optional and handle the case where it was left out
- Give a parameter a default value and know when that beats an optional one
- Recognize when a callback needs no annotations at all

## Concept

A function has a boundary. Values go in through the parameters and one value comes out through `return`. A typed function states both sides: a type after each parameter, and one more type after the closing parenthesis for what comes out.

```mermaid
flowchart LR
  A["price: number"] --> C[lineTotal]
  B["quantity: number"] --> C
  C --> D["returns: number"]
```

*Two typed inputs, one typed output. The checker guards both sides.*

Parameters are always annotated. A parameter has no value until someone calls the function, so there is nothing to infer from. With `--strict`, a parameter without a type is an error. The message uses the word `any`, which means "not checked at all"; a later lesson covers it.

| Written as                   | The checker says              |
|------------------------------|-------------------------------|
| `function half(n)`           | Error: `n` has no type        |
| `function half(n: number)`   | Fine                          |

Every call is then checked twice: the type of each argument, and how many there are. JavaScript checks neither. It fills a missing argument with `undefined` and throws extra ones away.

| Call                         | JavaScript alone       | TypeScript             |
|------------------------------|------------------------|------------------------|
| `lineTotal(12.99)`           | `NaN`                  | Error: expected 2      |
| `lineTotal(12.99, 2, 0.1)`   | Ignores the third      | Error: expected 2      |
| `lineTotal("12.99", 2)`      | Works by accident      | Error: wrong type      |

The return type comes after the parameter list. TypeScript could infer it, but writing it down makes the checker compare every `return` in the body with your intention, and notice a path through the function that returns nothing. A function that returns nothing on purpose has the return type `void`.

| Return type | The function gives back              |
|-------------|--------------------------------------|
| `: number`  | A number, on every path              |
| `: string`  | Text, on every path                  |
| `: void`    | Nothing; it only does something      |

A question mark after a parameter name makes it an `optional parameter`: callers may leave it out. Inside the function it then holds either a value or `undefined`, and the checker makes you find out which before you use it. Optional parameters must come after the required ones.

```mermaid
flowchart TD
  A["note?: string"] --> B{Was it passed?}
  B -- yes --> C[note is a string]
  B -- no --> D[note is undefined]
```

*An optional parameter has two possible states inside the function.*

A `default parameter` is the other way to let callers skip an argument. Write `= value` after the name; the type is inferred from the value, and inside the function the parameter is never `undefined`. Prefer a default when a sensible fallback exists.

| Kind     | Written as          | Caller may skip it | Inside the function       |
|----------|---------------------|--------------------|---------------------------|
| Required | `price: number`     | No                 | Always a number           |
| Optional | `note?: string`     | Yes                | A string or `undefined`   |
| Default  | `currency = "usd"`  | Yes                | Always a string           |

Arrow functions take the same annotations. A callback handed to an array method is the exception: TypeScript already knows the type of the array's items, so it infers the callback's parameter and you write nothing.

| Written as                                     | The type of the parameter   |
|------------------------------------------------|-----------------------------|
| `const double = (n: number): number => n * 2;` | You annotate it             |
| `prices.map((p) => p * 2)`                     | Inferred from `prices`      |

## Code

A function from the JavaScript segment, saved as a `.ts` file with nothing added.

```typescript
// untyped.ts
function lineTotal(price, quantity) {
  return price * quantity;
}

console.log(lineTotal(12.99, 2));
```

**What the code does**

- **Line 1**: Two parameters and no types.
- **Line 2**: The price multiplied by the number of copies.
- **Line 5**: A correct call.

The call is fine, and the compiler still refuses the file: once for each parameter on line 1.

```bash
# check-untyped.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict untyped.ts
```

**Output**

```text
untyped.ts(1,20): error TS7006: Parameter 'price' implicitly has an 'any' type.
untyped.ts(1,27): error TS7006: Parameter 'quantity' implicitly has an 'any' type.
```

Before typing it, see what JavaScript does with three careless calls: text for the price, a missing quantity, and one argument too many.

```javascript
// calls.js
function lineTotal(price, quantity) {
  return price * quantity;
}

console.log(lineTotal("12.99", 2));
console.log(lineTotal(12.99));
console.log(lineTotal(12.99, 2, 0.1));
```

**What the code does**

- **Lines 1-3**: The same function, untyped.
- **Line 5**: Text where the price belongs.
- **Line 6**: The quantity is missing.
- **Line 7**: A third argument the function never asked for.
- **Output**: Three calls, no errors. The first works only because multiplying converts the text. The second is NaN. The third silently drops the 0.1.

**Output**

```text
25.98
NaN
25.98
```

The typed version, with the same three calls.

```typescript
// calls.ts
function lineTotal(price: number, quantity: number): number {
  return price * quantity;
}

console.log(lineTotal("12.99", 2));
console.log(lineTotal(12.99));
console.log(lineTotal(12.99, 2, 0.1));
```

**What the code does**

- **Line 1**: Each parameter is a number, and so is the result.
- **Lines 5-7**: The three careless calls, unchanged.

All three calls are stopped. The first error is about a type; the other two are about the count.

```bash
# check-calls.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict calls.ts
```

**Output**

```text
calls.ts(5,23): error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
calls.ts(6,13): error TS2554: Expected 2 arguments, but got 1.
calls.ts(7,33): error TS2554: Expected 2 arguments, but got 3.
```

Return types. Both functions promise a `string`. The first forgets what to return when the stock is zero, and the second returns the wrong kind of value.

```typescript
// returns.ts
function stockLabel(stock: number): string {
  if (stock > 0) {
    return "In stock";
  }
}

function formatPrice(price: number): string {
  return price * 100;
}
```

**What the code does**

- **Line 1**: The function promises to return a string.
- **Lines 2-4**: It returns one when there is stock, and nothing at all otherwise.
- **Line 7**: Another promise of a string.
- **Line 8**: The body returns a number.

The first error points at the return type on line 1, because the promise there is the thing that was broken.

```bash
# check-returns.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict returns.ts
```

**Output**

```text
returns.ts(1,37): error TS2366: Function lacks ending return statement and return type does not include 'undefined'.
returns.ts(8,3): error TS2322: Type 'number' is not assignable to type 'string'.
```

An optional parameter, used without checking whether it was passed.

```typescript
// optional.ts
function priceLabel(price: number, currency?: string): string {
  return price.toFixed(2) + " " + currency.toUpperCase();
}
```

The checker knows `currency` may be missing, and that calling a method on `undefined` crashes.

```bash
# check-optional.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict optional.ts
```

**Output**

```text
optional.ts(2,35): error TS18048: 'currency' is possibly 'undefined'.
```

A callback with no annotation. The checker still knows what `p` is, as the error shows.

```typescript
// callback.ts
const prices = [12.99, 8.75, 10];
const loud = prices.map((p) => p.toUpperCase());
```

The error names the type that was inferred for `p`.

```bash
# check-callback.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict callback.ts
```

**Output**

```text
callback.ts(2,34): error TS2339: Property 'toUpperCase' does not exist on type 'number'.
```

Now the correct forms in one file: a default for the currency, and an optional note that is checked before it is used.

```typescript
// labels.ts
function priceLabel(price: number, currency = "usd"): string {
  return price.toFixed(2) + " " + currency.toUpperCase();
}

function bookLine(title: string, price: number, note?: string): string {
  const line = title + ": " + priceLabel(price);
  if (note === undefined) {
    return line;
  }
  return line + " (" + note + ")";
}

const lines: string[] = [
  bookLine("Dune", 12.99),
  bookLine("Frankenstein", 8.75, "signed copy"),
  priceLabel(10, "eur"),
];

for (const line of lines) {
  console.log(line);
}
```

**What the code does**

- **Line 1**: currency has a default, so its type is inferred as string and callers may leave it out.
- **Line 2**: No check is needed. Inside the function currency is always a string.
- **Line 5**: note is optional: a string or undefined.
- **Line 6**: priceLabel is called with one argument, so the default applies.
- **Lines 7-9**: Compare note with undefined first. If it was left out, return early.
- **Line 10**: Past the check, the checker knows note is a string.
- **Lines 13-17**: Calls with the optional argument, without it, and with the default replaced.
- **Output**: Two labels in USD from the default, one note in parentheses, and one label in EUR.

**Output**

```text
Dune: 12.99 USD
Frankenstein: 8.75 USD (signed copy)
10.00 EUR
```

The compiler has no objection to this file.

```bash
# check-labels.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict labels.ts
```

**Output**

```text
(no output)
```

For the browser, `labels.js`: the same file written by hand with its annotations and the question mark removed, which is the JavaScript that `labels.ts` becomes.

```javascript
// labels.js
function priceLabel(price, currency = "usd") {
  return price.toFixed(2) + " " + currency.toUpperCase();
}

function bookLine(title, price, note) {
  const line = title + ": " + priceLabel(price);
  if (note === undefined) {
    return line;
  }
  return line + " (" + note + ")";
}

const lines = [
  bookLine("Dune", 12.99),
  bookLine("Frankenstein", 8.75, "signed copy"),
  priceLabel(10, "eur"),
];

for (const line of lines) {
  console.log(line);
}
```

**What the code does**

- **Line 1**: The default stays. A default value is JavaScript, not a type.
- **Line 5**: The annotations and the question mark are gone.
- **Lines 7-9**: The check for undefined stays. It is ordinary code, and it is still needed.

A page loads it, and a second script writes each line into a list.

```html
<!-- labels.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <script src="labels.js" defer></script>
    <script src="page.js" defer></script>
  </head>
  <body>
    <h2>Price labels</h2>
    <ul id="labels"></ul>
  </body>
</html>
```

**What the code does**

- **Line 5**: The JavaScript that labels.ts became.
- **Line 6**: A second script that fills the list.
- **Line 10**: The empty list.

The second script is ordinary DOM code from the JavaScript part of the course.

```javascript
// page.js
const list = document.querySelector("#labels");
for (const line of lines) {
  const item = document.createElement("li");
  item.textContent = line;
  list.append(item);
}
```

**What the code does**

- **Line 1**: Find the empty list.
- **Lines 2-6**: Add one list item for each line.

The page shows the three labels, and the console shows the same three lines logged by `labels.js`.

![Default and optional parameters, running as plain JavaScript.](figures/fig-03.jpg)

*Default and optional parameters, running as plain JavaScript.*

## Try it yourself

Create `shipping.ts` with a function `shippingCost(weight: number, express?: boolean): number`. Return the weight times 2, plus 5 when `express` is `true`. Call it with one argument and with two. Then change `express` to a default parameter set to `false` and see which line of the body you can simplify.

## Common mistakes

- Using an optional parameter without checking it. The value may be `undefined`, and the checker reports `is possibly 'undefined'` until you compare it or give it a default.
- Putting an optional parameter before a required one. Arguments are matched by position, so the checker rejects `(note?: string, price: number)`.
- Leaving off the return type and trusting inference. It works, but a forgotten `return` then changes the function's type silently instead of producing an error at the function.

## What's next

- Annotate every parameter, and write the return type after the parentheses.
- TypeScript checks the type and the number of arguments at every call.
- `name?: type` may be `undefined` inside the function; `name = value` never is.

Functions now state what they take and return, but so far only with single values. Real functions receive whole objects, such as a book with a title, an author, and a price. The next lesson describes the shape of an object.

---

The code from this lesson is in this folder: [`callback.ts`](callback.ts), [`calls.js`](calls.js), [`calls.ts`](calls.ts), [`labels.html`](labels.html), [`labels.js`](labels.js), [`labels.ts`](labels.ts), [`optional.ts`](optional.ts), [`page.js`](page.js), [`returns.ts`](returns.ts), [`untyped.ts`](untyped.ts).

← [Basic types and inference](../../5-typescript/84-basic-types-and-inference) · [Contents](../../README.md) · [Object types and interfaces](../../5-typescript/86-object-types-and-interfaces) →
