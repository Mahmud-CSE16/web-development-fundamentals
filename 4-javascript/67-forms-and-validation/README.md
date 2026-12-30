# Forms and validation

Lesson 67 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/67-forms-and-validation)

[![Watch the video: Forms and validation](figures/video.jpg)](https://www.youtube.com/watch?v=fuQvYVT5ncE)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=fuQvYVT5ncE)** · 15 min · available from 15 February 2027, 12:00 UTC

> In this lesson you'll read what a visitor typed, check it, including with a first regular expression, and show helpful errors.

## What you'll learn

- Stop a form from sending with `preventDefault` so your script can check it first
- Read what a visitor typed from the `value` of an input
- Write a check as a small function that returns an error message
- Read a first regular expression, one character at a time
- Show each error on the page, next to the field it belongs to

## Concept

In the HTML lessons the browser checked a form for you, with attributes such as `required`. That works, but the browser decides the wording and shows one small bubble at a time. Checking in JavaScript, which is called `validation`, lets you write the rules and the messages yourself and put every message where the visitor is looking.

| Who checks | The rules | The messages |
|------------|-----------|--------------|
| The browser, from HTML attributes | A fixed set: required, type, length | The browser's wording, one bubble at a time |
| Your JavaScript | Anything you can write as code | Your wording, next to each field |

When a visitor presses the button, the browser fires a `submit` event on the form and then sends the data and loads a new page. Your listener runs in between. Calling `event.preventDefault()` cancels the sending, which gives your code time to look at the fields, like a clerk who reads a paper form at the counter before stamping it.

```mermaid
flowchart LR
  A([Button pressed]) --> B[submit event]
  B --> C[preventDefault]
  C --> D{All fields valid?}
  D -- no --> E[Show the errors]
  D -- yes --> F([Accept the form])
```

*The listener stops the form, checks it, and then decides.*

Every input and textarea has a `value` property that holds what is in the box right now. It is always a string, even when the visitor typed digits, and it includes any spaces typed by accident. The string method `trim` removes spaces from both ends, so call it before you check anything.

| The visitor typed | `value` | `value.trim()` |
|-------------------|---------|----------------|
| Sam | `"Sam"` | `"Sam"` |
| Sam with two spaces after it | `"Sam  "` | `"Sam"` |
| Only spaces | `"   "` | `""` |
| Nothing | `""` | `""` |

A check is easiest to write as a function that takes the trimmed text and returns a message. An empty string means there is nothing to complain about. One function per field keeps each rule in one place, and each message can say exactly what is wrong.

| Field | Rule | Message when it fails |
|-------|------|-----------------------|
| Name | At least 2 characters | A name needs at least 2 characters. |
| Email | Has the shape of an email address | That does not look like an email address. |
| Message | At least 10 characters | A message needs at least 10 characters. |

"Has the shape of an email address" is hard to say with `length`. A `regular expression` is a pattern that describes the shape of a piece of text, written between two slashes. This lesson uses one pattern, `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, and it reads as: some characters, an at sign, some characters, a dot, some characters.

| Piece | What it means |
|-------|---------------|
| `/` at each end | The pattern starts and stops here |
| `^` | The text must begin here |
| `[^\s@]+` | One or more characters that are not a space and not an at sign |
| `@` | Exactly one at sign |
| `\.` | A real dot; a bare dot would mean any character |
| `$` | The text must end here |

Each field in the HTML gets an empty paragraph under it for its message. To show an error, the script sets that paragraph's `textContent` and adds a class to the field so that CSS can draw a red border. To clear the error, it sets the text back to an empty string and removes the class.

```mermaid
flowchart TD
  A[Run the check for one field] --> B{Message empty?}
  B -- no --> C[Put the message under the field]
  C --> D[Add the class invalid]
  B -- yes --> E[Clear the text under the field]
  E --> F[Remove the class invalid]
```

*One function does this for any field.*

Validation in the browser is a courtesy to the visitor. It is not security. Anyone can switch JavaScript off or send data to your server without using the page at all, so the server must run the same checks again before it trusts anything.

```mermaid
flowchart LR
  A[Visitor] --> B[Checks in the page]
  B --> C[Server checks again]
  C --> D([Data is trusted])
  E[Someone skipping the page] --> C
```

*The page helps honest visitors. The server protects the data.*

## Code

This is the contact form for Harbor Books: a name, an email address, and a message. Each field is followed by an empty paragraph with the class `error`, and the `novalidate` attribute on the form switches off the browser's own bubbles so the script is in charge.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Contact Harbor Books</title>
    <link rel="stylesheet" href="styles.css">
    <script src="app.js" defer></script>
  </head>
  <body>
    <h1>Contact Harbor Books</h1>
    <form id="contact-form" novalidate>
      <label for="name">Your name</label>
      <input type="text" id="name" name="name">
      <p class="error" id="name-error"></p>

      <label for="email">Your email</label>
      <input type="email" id="email" name="email">
      <p class="error" id="email-error"></p>

      <label for="message">Message</label>
      <textarea id="message" name="message" rows="2"></textarea>
      <p class="error" id="message-error"></p>

      <button type="submit">Send</button>
      <p id="status"></p>
    </form>
  </body>
</html>
```

**What the code does**

- **Lines 3-8**: The head links a stylesheet and loads app.js with defer, so the script runs after the form exists.
- **Line 11**: The form has an id for the script to find, and novalidate, which tells the browser not to run its own checks.
- **Lines 12-14**: The name field: a label, an input, and an empty paragraph with the id name-error. The id is the field's name plus the word error, and the script relies on that.
- **Lines 16-22**: The email field and the message field follow the same three-part pattern.
- **Lines 24-25**: The submit button, and one more empty paragraph with the id status for a message about the whole form.

The stylesheet is short. It stacks the labels and fields, colors the error text red, and defines the class `invalid` that the script will add to a field with a problem.

```css
/* styles.css */
body {
  max-width: 30rem;
  margin: 1rem auto;
  padding: 0 1rem;
  font-family: system-ui, sans-serif;
}

label {
  display: block;
  font-weight: 600;
}

input,
textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 0.4rem;
  font: inherit;
  border: 2px solid #8a8799;
  border-radius: 0.4rem;
}

.invalid {
  border-color: #b3261e;
  background-color: #fdf1f0;
}

.error {
  min-height: 1.2rem;
  margin: 0.15rem 0 0.6rem;
  font-size: 0.9rem;
  color: #b3261e;
}

#status {
  font-weight: 600;
  color: #1b6e3c;
}
```

**What the code does**

- **Lines 1-6**: The page is a narrow centered column in the system font.
- **Lines 8-11**: Each label sits on its own line above its field.
- **Lines 13-21**: Inputs and the textarea fill the column and get a gray border two pixels thick.
- **Lines 23-26**: The class invalid turns that border red and tints the background. No element has this class yet; the script adds it.
- **Lines 28-33**: The error paragraphs are small and red, and the minimum height keeps their space reserved so the form does not jump when a message appears.
- **Lines 35-38**: The status message is green.

The first script does no checking yet. It listens for the `submit` event, cancels the sending, and logs what is in each field, once as typed and once trimmed.

```javascript
// app.js
const form = document.querySelector("#contact-form");
const nameField = document.querySelector("#name");
const emailField = document.querySelector("#email");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log("name as typed:", JSON.stringify(nameField.value));
  console.log("name trimmed:", JSON.stringify(nameField.value.trim()));
  console.log("email:", JSON.stringify(emailField.value));
  console.log("type of email:", typeof emailField.value);
});
```

**What the code does**

- **Lines 1-3**: Find the form and two of its fields once, at the top, and keep them in constants.
- **Line 5**: Listen on the form, not on the button. The submit event also fires when the visitor presses Enter inside a field.
- **Line 6**: Cancel what the browser would do next, which is send the data and load a new page.
- **Lines 7-8**: Log the name twice. JSON.stringify puts quotes around the text, so spaces at the ends are visible.
- **Lines 9-10**: Log the email and ask what type of value it is.

Here is the form before anyone touches it: three empty fields, a button, and no messages.

![The empty contact form.](figures/fig-04.jpg)

*The empty contact form.*

Now the name is typed with two spaces after it, the email field is left empty, and Send is clicked. The page did not reload, and the console shows the two spaces, the empty string, and the type.

![After clicking Send, the script logs what the fields hold.](figures/fig-05.jpg)

*After clicking Send, the script logs what the fields hold.*

Before the pattern goes into the form, try it alone. A regular expression has a method named `test` that takes a string and answers `true` or `false`. This file runs in Node and tries the pattern on five strings.

```javascript
// pattern.js
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const samples = [
  "sam@example.com",
  "sam@example",
  "sam example.com",
  "sam smith@example.com",
  "@example.com",
];

for (const sample of samples) {
  console.log(emailPattern.test(sample), JSON.stringify(sample));
}
```

**What the code does**

- **Line 1**: The pattern, between two slashes. No quotes: a regular expression is its own kind of value.
- **Lines 3-9**: Five strings to try. Only the first is a complete address.
- **Lines 11-13**: For each string, test answers true if the whole string fits the pattern, and the string is printed beside the answer.
- **Output**: One true and four false. The second has no dot after the at sign, the third has no at sign, the fourth has a space, and the fifth has nothing before the at sign.

**Output**

```text
true "sam@example.com"
false "sam@example"
false "sam example.com"
false "sam smith@example.com"
false "@example.com"
```

Now the real script. Three small functions hold the rules, one function shows or clears the error for any field, and the submit listener runs it for every field and decides what to do.

```javascript
// app.js
const form = document.querySelector("#contact-form");
const fields = form.querySelectorAll("input, textarea");
const status = document.querySelector("#status");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function checkName(text) {
  if (text === "") return "Please enter your name.";
  if (text.length < 2) return "A name needs at least 2 characters.";
  return "";
}

function checkEmail(text) {
  if (text === "") return "Please enter your email address.";
  if (!emailPattern.test(text)) return "That does not look like an email address. Example: sam@example.com";
  return "";
}

function checkMessage(text) {
  if (text === "") return "Please write a message.";
  if (text.length < 10) return `A message needs at least 10 characters. You have ${text.length}.`;
  return "";
}

const checks = { name: checkName, email: checkEmail, message: checkMessage };

function validateField(field) {
  const check = checks[field.name];
  const message = check(field.value.trim());
  const error = document.querySelector(`#${field.name}-error`);
  error.textContent = message;
  field.classList.toggle("invalid", message !== "");
  return message === "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let firstInvalid = null;
  for (const field of fields) {
    const valid = validateField(field);
    if (!valid && firstInvalid === null) firstInvalid = field;
  }
  if (firstInvalid !== null) {
    status.textContent = "";
    firstInvalid.focus();
    return;
  }
  const name = document.querySelector("#name").value.trim();
  status.textContent = `Thanks, ${name}. Your message is ready to send.`;
  form.reset();
});
```

**What the code does**

- **Lines 1-4**: Find the form, every input and textarea inside it, and the status paragraph. Keep the email pattern in a constant.
- **Lines 6-10**: The name rule. Empty text gets one message, a single character gets another, and anything else returns an empty string, which means no error.
- **Lines 12-16**: The email rule: first the empty case, then the pattern. The exclamation mark means not, so the message is returned when the test fails.
- **Lines 18-22**: The message rule counts characters and puts the count into the message with a template literal.
- **Line 24**: An object that maps each field's name attribute to its check function.
- **Lines 26-33**: validateField works for any field. It looks up the right check by the field's name, runs it on the trimmed value, finds the error paragraph by building its id, and writes the message there.
- **Line 31**: classList.toggle with a second argument adds the class when that argument is true and removes it when it is false.
- **Lines 35-36**: The submit listener stops the form first.
- **Lines 37-41**: It validates every field, not only the first bad one, and remembers the first field that failed.
- **Lines 42-46**: If anything failed, it clears the status, moves the cursor to that first field, and stops.
- **Lines 47-49**: Otherwise it thanks the visitor by name and empties the form with reset. Really sending the data comes in the lesson on fetch.

Click Send on the empty form. All three messages appear at once, each under its own field, each field has a red border, and the cursor is in the first one.

![Three empty fields, three messages.](figures/fig-06.jpg)

*Three empty fields, three messages.*

Now fill it in wrongly: one letter for the name, an address with no dot after the at sign, and a two-letter message. The messages change to say exactly what is wrong with each.

![Wrong in three different ways, with three specific messages.](figures/fig-07.jpg)

*Wrong in three different ways, with three specific messages.*

And filled in correctly. No red, no messages under the fields, the form has been emptied, and the status line under the button thanks Sam by name.

![A valid form is accepted.](figures/fig-08.jpg)

*A valid form is accepted.*

One thing is still unfriendly: an error stays on screen until the next click on Send. The `input` event fires on every keystroke and bubbles up to the form, so one more listener on the form can re-check the field being edited. Add these lines to the end of `app.js`.

```javascript
// app.js
const form = document.querySelector("#contact-form");
const fields = form.querySelectorAll("input, textarea");
const status = document.querySelector("#status");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function checkName(text) {
  if (text === "") return "Please enter your name.";
  if (text.length < 2) return "A name needs at least 2 characters.";
  return "";
}

function checkEmail(text) {
  if (text === "") return "Please enter your email address.";
  if (!emailPattern.test(text)) return "That does not look like an email address. Example: sam@example.com";
  return "";
}

function checkMessage(text) {
  if (text === "") return "Please write a message.";
  if (text.length < 10) return `A message needs at least 10 characters. You have ${text.length}.`;
  return "";
}

const checks = { name: checkName, email: checkEmail, message: checkMessage };

function validateField(field) {
  const check = checks[field.name];
  const message = check(field.value.trim());
  const error = document.querySelector(`#${field.name}-error`);
  error.textContent = message;
  field.classList.toggle("invalid", message !== "");
  return message === "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let firstInvalid = null;
  for (const field of fields) {
    const valid = validateField(field);
    if (!valid && firstInvalid === null) firstInvalid = field;
  }
  if (firstInvalid !== null) {
    status.textContent = "";
    firstInvalid.focus();
    return;
  }
  const name = document.querySelector("#name").value.trim();
  status.textContent = `Thanks, ${name}. Your message is ready to send.`;
  form.reset();
});

form.addEventListener("input", (event) => {
  if (event.target.classList.contains("invalid")) {
    validateField(event.target);
  }
});
```

**What the code does**

- **Lines 1-50**: Everything from the previous version, unchanged.
- **Line 52**: A second listener on the form, for the input event. Typing in any field inside the form reaches it, because the event bubbles.
- **Lines 53-55**: event.target is the field being typed in. Only a field that is already marked invalid is re-checked, so nobody is told off while typing their first character.

Send is clicked on three bad values, and then only the email is corrected. Its message and red border are gone without another click, while the other two fields still show theirs.

![The email error clears as soon as the address is fixed.](figures/fig-09.jpg)

*The email error clears as soon as the address is fixed.*

## Try it yourself

Add a fourth field to the form: a phone number with the name `phone`, and its empty error paragraph. Write a `checkPhone` function that accepts an empty value, because the field is optional, and otherwise requires at least 7 characters. Add it to the `checks` object and try the form with a phone number of three digits.

## Common mistakes

- Forgetting `event.preventDefault()`. The page reloads the instant Send is clicked, so your messages flash and vanish, and it looks as if the script never ran.
- Checking `value` without `trim`. A field holding three spaces has a length of 3, so it passes a "not empty" rule while looking empty to the visitor.
- Listening for `click` on the button instead of `submit` on the form. Pressing Enter in a field submits the form without a click, and your checks are skipped.

## What's next

- A `submit` listener with `preventDefault` puts your code between the button and the sending of the form.
- `value` is always a string; trim it, pass it to a check function, and get back a message or an empty string.
- A regular expression describes the shape of text, and `test` says whether a string fits it.

The error messages in this lesson went into paragraphs that were already in the HTML. The next lesson builds the elements themselves from a list of data, which is how a page shows a catalog, search results, or anything else that is not known in advance.

---

The code from this lesson is in this folder: [`app.js`](app.js), [`index.html`](index.html), [`pattern.js`](pattern.js), [`styles.css`](styles.css).

← [Events](../../4-javascript/66-events) · [Contents](../../README.md) · [Rendering data to the page](../../4-javascript/68-rendering-data) →
