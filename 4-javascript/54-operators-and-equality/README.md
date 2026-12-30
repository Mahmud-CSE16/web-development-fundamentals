# Operators and equality

Lesson 54 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/54-operators-and-equality)

[![Watch the video: Operators and equality](figures/video.jpg)](https://www.youtube.com/watch?v=1SfsSwH8xB0)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=1SfsSwH8xB0)** · 14 min · available from 9 February 2027, 00:00 UTC

> In this lesson you'll do arithmetic and comparisons, and learn why three equals signs are safer than two.

## What you'll learn

- Do arithmetic with the six arithmetic operators
- Update a variable with `+=`, `-=`, `++`, and `--`
- Compare two values and get `true` or `false` back
- Spot type coercion, where JavaScript converts a value without telling you
- Choose `===` over `==`, and say why

## Concept

An `operator` is a symbol that takes one or two values and produces a new one. The arithmetic operators are the ones from a calculator, plus two more: `%` gives the remainder left after a division, and `**` raises a number to a power.

| Operator | Meaning   | `7` and `2` give |
|----------|-----------|------------------|
| `+`      | Add       | `9`              |
| `-`      | Subtract  | `5`              |
| `*`      | Multiply  | `14`             |
| `/`      | Divide    | `3.5`            |
| `%`      | Remainder | `1`              |
| `**`     | Power     | `49`             |

When one line has several operators, JavaScript follows the order you learned in school. Multiplication and division happen before addition and subtraction, and anything in parentheses happens first. When in doubt, add parentheses: they cost nothing and make the order visible.

```mermaid
flowchart LR
  A["2 + 3 * 4"] --> B["2 + 12"]
  B --> C(["14"])
  D["(2 + 3) * 4"] --> E["5 * 4"]
  E --> F(["20"])
```

*Same numbers, different order, different answer.*

A comparison operator asks a question about two values, and the answer is always a boolean: `true` or `false`. Those answers are what a program uses to make decisions, which is the subject of the lesson on conditionals.

| Operator | Asks                       | True example    |
|----------|----------------------------|-----------------|
| `<`      | Is the left side smaller?  | `9.99 < 10`     |
| `>`      | Is the left side larger?   | `12.99 > 10`    |
| `<=`     | Smaller or equal?          | `10 <= 10`      |
| `>=`     | Larger or equal?           | `10 >= 10`      |
| `===`    | Equal?                     | `3 === 3`       |
| `!==`    | Not equal?                 | `3 !== 4`       |

Most operators are meant for two values of the same type. When they are not, JavaScript does not stop with an error. It quietly converts one side and carries on, which is called `type coercion`. The plus sign is the dangerous one, because for strings it means "join", so a number next to a string is turned into text.

| You write     | JavaScript does              | Result  |
|---------------|------------------------------|---------|
| `"5" + 1`     | Turns `1` into text, joins   | `"51"`  |
| `"5" - 1`     | Turns `"5"` into a number    | `4`     |
| `"five" * 2`  | Cannot make a number         | `NaN`   |

JavaScript has two equality operators. Three equals signs, `===`, is strict: if the two sides have different types, the answer is `false`, and nothing is converted. Two equals signs, `==`, is loose: it coerces one side first and then compares.

```mermaid
flowchart LR
  A{Same type?} -- yes --> B[Compare the values]
  A -- "no, with ==" --> D[Convert one side]
  D --> B
  A -- "no, with ===" --> C([false])
```

*The only difference between the two operators is the extra conversion step.*

That conversion step gives answers no one would guess. Loose equality says the number zero equals an empty string. Strict equality gives the answer you expect every time, so use `===` and `!==` and treat `==` as a mistake when you see it.

| Compared            | With `==` | With `===` |
|---------------------|-----------|------------|
| `5` and `"5"`       | `true`    | `false`    |
| `0` and `""`        | `true`    | `false`    |
| `null`, `undefined` | `true`    | `false`    |
| `5` and `5`         | `true`    | `true`     |

When you have text that should be a number, convert it yourself, where a reader can see it. `Number("5")` gives the number `5`. Everything a visitor types into a form arrives as a string, so you will write this often.

## Code

Arithmetic on variables works the same as arithmetic on plain numbers. The remainder and the power are the two operators a calculator does not have.

```javascript
// arithmetic.js
const price = 12.99;
const quantity = 3;

console.log(price * quantity);
console.log(10 / 4);
console.log(10 % 4);
console.log(2 ** 3);
```

**What the code does**

- **Lines 1-2**: A price and a quantity.
- **Line 4**: Multiply them: three copies of Dune.
- **Line 5**: Division gives a decimal when it has to.
- **Line 6**: The remainder: 4 goes into 10 twice, with 2 left over.
- **Line 7**: Two to the power of three: 2 times 2 times 2.

**Output**

```text
38.97
2.5
2
8
```

Order matters. The two lines here use the same numbers and the same operators; only the parentheses differ.

```javascript
// order.js
console.log(2 + 3 * 4);
console.log((2 + 3) * 4);
```

**Output**

```text
14
20
```

To change a number, compute the new value from the old one and assign it back. The right side of `=` is worked out first, so `stock = stock - 1` means "take the current stock, subtract one, store the result". The shorter forms do the same thing.

```javascript
// update.js
let stock = 5;

stock = stock - 1;
console.log(stock);

stock -= 1;
console.log(stock);

stock++;
console.log(stock);
```

**What the code does**

- **Line 1**: Five copies in stock.
- **Lines 3-4**: The long form: subtract one and store the result under the same name.
- **Lines 6-7**: The short form of the same statement. There is also a plus-equals.
- **Lines 9-10**: Two plus signs add exactly one. Two minus signs subtract one.

**Output**

```text
4
3
4
```

A comparison produces a boolean, and a boolean is a value like any other. You can print it or store it under a name.

```javascript
// compare.js
const price = 9.99;

console.log(price < 10);
console.log(price >= 10);
console.log(price !== 9.99);

const isBargain = price < 10;
console.log(isBargain, typeof isBargain);
```

**What the code does**

- **Line 1**: A price under ten.
- **Lines 3-5**: Three questions about it. Each line prints the answer.
- **Lines 7-8**: The answer to a comparison stored in a variable, then printed with its type.

**Output**

```text
true
false
false
true boolean
```

Now coercion. The variable `typed` holds the text a visitor typed into a quantity box. It looks like a number, but it has quotes, so it is a string.

```javascript
// coercion.js
const typed = "5";

const sum = typed + 1;
console.log(sum, typeof sum);

const difference = typed - 1;
console.log(difference, typeof difference);

console.log("five" * 2);
```

**What the code does**

- **Line 1**: A string that contains the character 5.
- **Lines 3-4**: Plus with a string joins. Print the result and its type.
- **Lines 6-7**: Minus has no meaning for text, so the string is converted to a number.
- **Line 9**: Text that is not a number at all, multiplied.
- **Output**: Read the types. Plus gave a string, 51. Minus gave a number, 4. The last line is NaN, short for not a number, which is what you get when a conversion fails.

**Output**

```text
51 string
4 number
NaN
```

The two equality operators, asked the same questions. The last line is the reliable way to check for `null`.

```javascript
// equality.js
const coupon = null;

console.log(5 == "5");
console.log(5 === "5");
console.log(0 == "");
console.log(0 === "");
console.log(coupon === null);
```

**What the code does**

- **Lines 3-4**: A number and a string, compared loosely and then strictly.
- **Lines 5-6**: Zero and an empty string, the same two ways.
- **Line 7**: Strict comparison with null.
- **Output**: Loose equality answers true twice, for values that are plainly different. Strict equality answers false both times, and true only for the real null.

**Output**

```text
true
false
true
false
true
```

Here is the coercion bug on a page. The HTML is a cart line for one book, with two empty `span` elements for the script to fill.

```html
<!-- cart.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Your cart</title>
    <script src="cart.js" defer></script>
  </head>
  <body>
    <h2>Dune</h2>
    <p>Quantity: <span id="quantity"></span></p>
    <p>Total: $<span id="total"></span></p>
  </body>
</html>
```

**What the code does**

- **Line 5**: The script, loaded with defer.
- **Lines 8-10**: The book, a quantity and a total. The two spans are empty; the script puts the numbers in.

The visitor typed 3 and then asked for one more copy. The script adds one, multiplies by the price, and puts both results on the page with the same kind of line as in the previous lesson.

```javascript
// cart.js
const price = 12.99;
const typed = "3";

const quantity = typed + 1;
const total = price * quantity;
console.log(quantity, typeof quantity);

document.querySelector("#quantity").textContent = quantity;
document.querySelector("#total").textContent = total;
```

**What the code does**

- **Lines 1-2**: The price, and the quantity as it arrives from a form: a string.
- **Line 4**: One more copy.
- **Line 5**: The total for that quantity.
- **Line 6**: Log the quantity and its type.
- **Lines 8-9**: Put the quantity and the total on the page.

Three plus one came out as thirty-one. The plus joined the text, and the multiplication then converted "31" back into a number without complaint.

![The cart shows 31 copies, and the console shows that quantity is a string.](figures/fig-03.jpg)

*The cart shows 31 copies, and the console shows that quantity is a string.*

The fix is to convert the text once, on purpose, before doing any arithmetic with it.

```javascript
// cart.js
const price = 12.99;
const typed = "3";

const quantity = Number(typed) + 1;
const total = price * quantity;
console.log(quantity, typeof quantity);

document.querySelector("#quantity").textContent = quantity;
document.querySelector("#total").textContent = total;
```

**What the code does**

- **Line 4**: The only change: Number turns the text into a number first, so the plus adds.

Four copies, and the console confirms that the quantity is a number now.

![With Number, three plus one is four.](figures/fig-04.jpg)

*With Number, three plus one is four.*

## Try it yourself

Create `order.js` with the prices of three books from the shop in three `const` variables. Print their total and their average. Then print whether the total is under 40, and whether the most expensive book costs exactly 14.5. Before you run it, write down the four lines you expect.

## Common mistakes

- Writing `=` when you mean `===`. One equals sign assigns a value; it does not ask a question. Read `=` as "becomes" and `===` as "is equal to".
- Adding to a value that came from a form or a page. It is a string, so `+` joins. Convert it with `Number` first, then add.
- Using `==` because it is shorter. It converts types behind your back, and `0 == ""` is `true`. Type the third equals sign every time.

## What's next

- Arithmetic follows school rules: `*` and `/` before `+` and `-`, parentheses first.
- A comparison gives a boolean. Use `===` and `!==`, which never convert types.
- `+` joins when either side is a string. Convert text to a number with `Number` before doing math.

You saw the plus sign join two pieces of text by accident. The next lesson does it on purpose: building, searching, and changing strings, and a cleaner way to drop values into text.

---

The code from this lesson is in this folder: [`arithmetic.js`](arithmetic.js), [`cart.html`](cart.html), [`cart.js`](cart.js), [`coercion.js`](coercion.js), [`compare.js`](compare.js), [`equality.js`](equality.js), [`order.js`](order.js), [`update.js`](update.js).

← [Variables and types](../../4-javascript/53-variables-and-types) · [Contents](../../README.md) · [Strings and template literals](../../4-javascript/55-strings-and-template-literals) →
