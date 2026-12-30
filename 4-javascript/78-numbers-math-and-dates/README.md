# Numbers, math, and dates

Lesson 78 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/78-numbers-math-and-dates)

[![Watch the video: Numbers, math, and dates](figures/video.jpg)](https://www.youtube.com/watch?v=MQ-WCz64UGk)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=MQ-WCz64UGk)** · 15 min · available from 21 February 2027, 00:00 UTC

> In this lesson you'll handle number precision, use Math, work with dates, and format both for any language.

## What you'll learn

- Explain why `0.1 + 0.2` is not exactly `0.3`, and add money safely
- Convert text to a number and detect when the conversion failed
- Round and compare values with `Math`
- Create a date, read its parts, and move it forward by a number of days
- Format numbers, prices, and dates for a given language with `Intl`

## Concept

JavaScript stores every number in binary, in a fixed amount of space. Some fractions cannot be written exactly that way, in the same way that one third cannot be written exactly in decimal: you write 0.333 and stop somewhere. One tenth is such a fraction in binary, so `0.1` is stored as the nearest value that fits, and the tiny error shows up when you add.

| Fraction   | Written in | Problem                          |
|------------|------------|----------------------------------|
| One third  | Decimal    | 0.333... never ends              |
| One tenth  | Binary     | Never ends either, so it is cut  |
| One half   | Binary     | Fits exactly                     |

Whole numbers do not have this problem. Every integer up to about nine quadrillion is stored exactly. So the standard way to handle money is to count in the smallest unit, cents, do all the arithmetic on whole numbers, and divide by one hundred only when showing the result.

```mermaid
flowchart LR
  A["12.99 and 14.50"] --> B["1299 and 1450 cents"]
  B --> C["Add: 2749"]
  C --> D["Show: 27.49"]
```

*Do the arithmetic in whole cents. Convert once, at the end.*

Numbers often arrive as text, from a form field or from storage. `Number` converts text to a number, and when the text is not a number the result is `NaN`, a special value that means "not a number". `NaN` does not stop your program. It flows silently through every calculation after it, so you check for it at the door.

| Tool                 | What it does                               |
|----------------------|--------------------------------------------|
| `Number(text)`       | Converts text, or gives `NaN`              |
| `parseInt(text, 10)` | Reads leading digits and ignores the rest  |
| `Number.isNaN(x)`    | Answers whether the conversion failed      |
| `x.toFixed(2)`       | Gives text with exactly two decimals       |

`Math` is a built-in toolbox of calculations. You never create it. You call its methods directly, and each one takes numbers and returns a number.

| Call                | Gives               | Use it to                 |
|---------------------|---------------------|---------------------------|
| `Math.round(4.6)`   | 5                   | Go to the nearest integer |
| `Math.floor(4.6)`   | 4                   | Always go down            |
| `Math.ceil(4.2)`    | 5                   | Always go up              |
| `Math.max(3, 8)`    | 8                   | Find the highest value    |
| `Math.random()`     | Between 0 and 1     | Get an unpredictable value |

A `Date` is one moment in time, and inside it is a single number: the milliseconds that have passed since midnight on January 1, 1970, in `UTC`, the world's reference clock. Everything else, the year, the month, the weekday, is worked out from that number when you ask for it.

```mermaid
flowchart LR
  A(["January 1, 1970, UTC"]) --> B[Milliseconds since then]
  B --> C[Year, month, day]
  B --> D[Hours and minutes]
  B --> E[Weekday]
```

*A Date is a count of milliseconds. The parts are calculated from it.*

`Date` has two traps. Months are counted from zero, so March is month 2. And one moment has a different clock time in every time zone, so a date has two sets of reading methods: plain ones that answer in the computer's zone, and `UTC` ones that answer the same everywhere.

| You call            | It answers in         | Same on every computer |
|---------------------|-----------------------|------------------------|
| `getHours()`        | The computer's zone   | No                     |
| `getUTCHours()`     | UTC                   | Yes                    |
| `getMonth()`        | Counts from zero      | March is 2             |
| `toISOString()`     | UTC, as standard text | Yes                    |

People in different countries write the same number and the same date differently. `Intl` is the built-in formatter that knows those conventions. You give it a `locale`, a short code for a language and region such as `en-US` or `de-DE`, and it produces the text. Storing and calculating use plain numbers and dates; `Intl` is for the moment you show a value to a person.

```mermaid
flowchart LR
  A[A number or a date] --> B(Intl formatter)
  L["Locale: en-US or de-DE"] --> B
  B --> C([Text for a person])
```

*The value stays the same. The locale decides how it is written.*

`Temporal` is a newer date and time API designed to replace `Date`. It fixes the traps: months count from one, and a calendar date without a time is its own type. It is not available everywhere yet, so check that the browsers and the Node version you target have it before you rely on it. `Date` is what you will meet in existing code.

| With `Date`                   | With `Temporal`                   |
|-------------------------------|-----------------------------------|
| March is month 2              | March is month 3                  |
| Always a full moment in time  | A plain date, a time, or a moment |
| Changing a date changes it in place | Every change gives a new value |

## Code

First the famous surprise, and the fix. Predict the first line before reading the output.

```javascript
// precision.js
console.log(0.1 + 0.2);
console.log(0.1 + 0.2 === 0.3);

const prices = [12.99, 14.5, 9.99];
let total = 0;
for (const price of prices) {
  total += price;
}
console.log("in dollars:", total);

let cents = 0;
for (const price of prices) {
  cents += Math.round(price * 100);
}
console.log("in cents:", cents);
console.log("shown:", (cents / 100).toFixed(2));
```

**What the code does**

- **Lines 1-2**: Add one tenth and two tenths, then ask whether the sum is strictly equal to three tenths.
- **Lines 4-8**: Add three book prices as decimal numbers.
- **Line 9**: Print that total.
- **Lines 11-14**: Add the same prices as whole cents. Each price is multiplied by one hundred and rounded to an integer first.
- **Lines 15-16**: Print the total in cents, then divide by one hundred and format it with two decimals for display.
- **Output**: The first sum has a stray four at the end, so the comparison is false. The dollar total has the same kind of tail. The cent total is a clean integer, and the displayed value is exactly 37.48.

**Output**

```text
0.30000000000000004
false
in dollars: 37.480000000000004
in cents: 3748
shown: 37.48
```

Next, turning text into numbers and using `Math`. The second conversion fails on purpose.

```javascript
// convert.js
const good = Number("12.99");
const bad = Number("12.99 dollars");
console.log(good, bad);
console.log(bad + 5);
console.log(Number.isNaN(good), Number.isNaN(bad));
console.log(parseInt("42px", 10));

const prices = [12.99, 14.5, 9.99, 11.25];
console.log(Math.max(...prices), Math.min(...prices));
console.log(Math.round(11.25), Math.floor(12.99), Math.ceil(9.01));
```

**What the code does**

- **Lines 1-3**: Convert two pieces of text. The first is a clean number. The second has a word after it.
- **Line 4**: Use the failed value in a sum.
- **Line 5**: Ask isNaN about both.
- **Line 6**: parseInt reads digits from the start and stops at the first character that is not one.
- **Lines 8-9**: Spread an array of prices into Math.max and Math.min.
- **Line 10**: Round to nearest, round down, round up.
- **Output**: The second conversion printed NaN, and adding five to it gave NaN again, with no error. isNaN reports false for the good value and true for the bad one. parseInt pulled 42 out of 42px.

**Output**

```text
12.99 NaN
NaN
false true
42
14.5 9.99
11 12 10
```

Now dates. This date is built from a fixed piece of text, and every reading uses a `UTC` method, so the output is the same on any computer.

```javascript
// dates.js
const event = new Date("2026-03-14T09:30:00Z");
console.log(event.getTime());
console.log(event.toISOString());
console.log(event.getUTCFullYear(), event.getUTCMonth(), event.getUTCDate());

const later = new Date(event);
later.setUTCDate(later.getUTCDate() + 30);
console.log(later.toISOString());

const msPerDay = 24 * 60 * 60 * 1000;
console.log((later - event) / msPerDay, "days apart");
```

**What the code does**

- **Line 1**: The text is the standard ISO form: date, the letter T, time, and Z for UTC. This is March 14, 2026, at half past nine.
- **Line 2**: getTime gives the number stored inside.
- **Line 3**: toISOString gives the standard text back.
- **Line 4**: Read the year, month, and day of the month in UTC.
- **Lines 6-7**: Copy the date, then set its day to thirty days past the current day.
- **Line 8**: Print the moved date.
- **Lines 10-11**: Subtracting two dates gives milliseconds. Divide by the milliseconds in a day.
- **Output**: The second number on the third line is 2, not 3, because months count from zero. Day 14 plus 30 is day 44, which does not exist in March, so the date rolled over into April 13 without being asked.

**Output**

```text
1773480600000
2026-03-14T09:30:00.000Z
2026 2 14
2026-04-13T09:30:00.000Z
30 days apart
```

Formatting with `Intl`. The same price and the same moment are written for three locales. The time zone is always passed explicitly, because leaving it out uses the computer's zone.

```javascript
// format.js
const price = 1234.5;
const event = new Date("2026-03-14T09:30:00Z");

for (const locale of ["en-US", "en-GB", "de-DE"]) {
  const money = new Intl.NumberFormat(locale, { style: "currency", currency: "EUR" });
  const day = new Intl.DateTimeFormat(locale, { dateStyle: "full", timeZone: "UTC" });
  console.log(locale, "|", money.format(price), "|", day.format(event));
}

const tokyo = new Intl.DateTimeFormat("en-GB", { timeStyle: "short", timeZone: "Asia/Tokyo" });
console.log("Clock in Tokyo:", tokyo.format(event));
```

**What the code does**

- **Lines 1-2**: One price and one fixed moment.
- **Line 4**: Loop over three locales: American English, British English, and German.
- **Line 5**: A number formatter for that locale, set to show a currency, euros.
- **Line 6**: A date formatter for that locale, with the full date style, reading the moment in UTC.
- **Line 7**: Print the locale, the formatted price, and the formatted date.
- **Lines 10-11**: One more formatter that shows only the time, as a clock in Tokyo would read it.
- **Output**: Compare the three rows. The currency sign moves, the comma and the period swap roles in German, and the day and month change order and language. The last line shows the same moment as half past six in the evening in Tokyo.

**Output**

```text
en-US | €1,234.50 | Saturday, March 14, 2026
en-GB | €1,234.50 | Saturday, 14 March 2026
de-DE | 1.234,50 € | Samstag, 14. März 2026
Clock in Tokyo: 18:30
```

`Temporal` should be checked before it is used. This script asks whether it exists, and only then uses it for the same thirty-day move.

```javascript
// temporal.js
if (typeof Temporal === "undefined") {
  console.log("Temporal is not available here. Use Date.");
} else {
  const event = Temporal.PlainDate.from("2026-03-14");
  console.log("month:", event.month);
  console.log("30 days later:", event.add({ days: 30 }).toString());
  console.log("event is still:", event.toString());
}
```

**What the code does**

- **Lines 1-2**: typeof on a name that does not exist gives the text undefined instead of an error, so this check is safe everywhere.
- **Lines 3-4**: Otherwise, create a plain date: a calendar day with no time and no zone.
- **Line 5**: Read its month.
- **Line 6**: add returns a new date thirty days later.
- **Line 7**: Print the original again.
- **Output**: On the Node version this course pins, Temporal exists. The month is 3, the way people count. The original date did not change when thirty days were added.

**Output**

```text
month: 3
30 days later: 2026-04-13
event is still: 2026-03-14
```

Last, the place this ends up: a page. This is a small Harbor Books price list whose script formats each price and one event date.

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
    <ul id="prices"></ul>
    <p id="event"></p>
  </body>
</html>
```

**What the code does**

- **Lines 3-6**: The head loads app.js.
- **Lines 8-10**: A heading, an empty list for the prices, and an empty paragraph for the event.

The script keeps prices in cents and turns them into text only when writing them to the page.

```javascript
// app.js
const books = [
  { title: "Dune", cents: 1299 },
  { title: "War and Peace", cents: 1450 },
  { title: "Frankenstein", cents: 875 },
];
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const list = document.querySelector("#prices");
let total = 0;
for (const book of books) {
  const item = document.createElement("li");
  item.textContent = `${book.title}: ${money.format(book.cents / 100)}`;
  list.append(item);
  total += book.cents;
}

const night = new Date("2026-03-14T18:00:00Z");
const day = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeZone: "UTC" });
document.querySelector("#event").textContent =
  `All three: ${money.format(total / 100)}. Reading night: ${day.format(night)}.`;
```

**What the code does**

- **Lines 1-5**: Three books, each with its price in whole cents.
- **Line 6**: One currency formatter for American English and US dollars, made once and reused.
- **Lines 8-15**: For each book, build a list item with the title and the formatted price, and add the cents to a running total.
- **Lines 17-18**: A fixed date and a date formatter with an explicit locale and time zone.
- **Lines 19-20**: Write the total and the date into the paragraph.

The page shows three prices with a dollar sign and two decimals, a total of exactly 36.24, and the date written out in full.

![Numbers and a date, formatted for a person.](figures/fig-04.jpg)

*Numbers and a date, formatted for a person.*

## Try it yourself

Change the page's script so both formatters use `de-DE` and the currency is `EUR`. Predict how the three prices and the date will be written, then load the page and compare. Then add a fourth book priced at 9.99 and check the total by hand.

## Common mistakes

- Comparing decimal results with `===`. `0.1 + 0.2 === 0.3` is false. Compare whole cents, or round both sides first.
- Writing March as month 3 in `new Date(2026, 3, 14)`. Months count from zero there, so that is April. An ISO string such as `"2026-03-14"` avoids the trap.
- Formatting dates and prices by gluing strings together. It works for your own country and is wrong for most visitors. Let `Intl` do it.

## What's next

- Decimal fractions are stored approximately; do money arithmetic in whole cents and format at the end.
- A `Date` is a count of milliseconds, months count from zero, and the `UTC` methods give the same answer on every computer.
- `Intl` writes numbers and dates the way a given locale expects; `Temporal` is the newer date API to check for before using.

You have now seen several outputs that were not what a reasonable person would predict. When that happens in your own code, you need a way to stop the program and look inside it, and that is the next lesson: debugging.

---

The code from this lesson is in this folder: [`app.js`](app.js), [`convert.js`](convert.js), [`dates.js`](dates.js), [`format.js`](format.js), [`index.html`](index.html), [`precision.js`](precision.js), [`temporal.js`](temporal.js).

← [Browser storage](../../4-javascript/77-browser-storage) · [Contents](../../README.md) · [Debugging JavaScript](../../4-javascript/79-debugging-javascript) →
