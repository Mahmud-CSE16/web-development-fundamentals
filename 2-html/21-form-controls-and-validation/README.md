# Form controls and validation

Lesson 21 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/21-form-controls-and-validation)

[![Watch the video: Form controls and validation](figures/video.jpg)](https://www.youtube.com/watch?v=Z8wTsQJxKXs)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=Z8wTsQJxKXs)** · 14 min · available from 16 January 2027, 12:00 UTC

> In this lesson you'll use the right input type for each kind of data, group fields, and let the browser validate input before any code runs.

## What you'll learn

- Pick the input `type` that matches the data: email, number, date, password
- Offer choices with checkboxes, radio buttons, and `select`
- Collect longer text with `textarea` and group fields with `fieldset`
- Make the browser check input with `required`, `min`, `max`, and `minlength`
- Explain why the server must check the data again

## Concept

The `type` attribute turns the same `input` element into different controls. Choosing the right one gives you three things for free: a control that fits the data, the right keyboard on a phone, and a check that the value has the right shape.

| Type       | The visitor gets              | The browser checks       |
|------------|-------------------------------|--------------------------|
| `text`     | A plain one-line box          | Nothing                  |
| `email`    | A box, and an @ keyboard on phones | It looks like an email address |
| `number`   | A box with up and down arrows | It is a number           |
| `date`     | A calendar to pick from       | It is a real date        |
| `password` | A box that hides the characters | Nothing                |

Some questions are answered by choosing, not typing. Three controls cover that. A checkbox is a single yes or no. Radio buttons offer a few options where only one can be picked, and they belong together because they share one `name`. A `select` is a drop-down list for one choice out of many.

| Control      | The visitor picks       | Written as                         |
|--------------|-------------------------|------------------------------------|
| Checkbox     | Yes or no               | `input type="checkbox"`            |
| Radio button | One of a few            | `input type="radio"`, same `name`  |
| Select       | One of many             | `select` with `option` elements    |

For text longer than one line, such as a message, there is `textarea`. Together these controls cover nearly every question a form can ask, and the kind of answer you expect tells you which one to use.

```mermaid
flowchart LR
  A[What kind of answer?] --> B([A short line: input])
  A --> C([Several lines: textarea])
  A --> D([Yes or no: checkbox])
  A --> E([One of a few: radio])
  A --> F([One of many: select])
```

*Start from the answer, and the control follows.*

Controls that belong together are wrapped in a `fieldset`, and its first child, `legend`, is the title of the group. Radio buttons need this most. Their labels hold the answers, "By email" and "By phone", so the question itself has to live somewhere, and the legend is that place.

```mermaid
flowchart TD
  A[fieldset] --> B["legend: How should we reply?"]
  A --> C[radio: By email]
  A --> D[radio: By phone]
```

*The legend is the question. The labels are the answers.*

A text box can also offer suggestions. A `datalist` holds a list of `option` values, and an input points at it with the `list` attribute. Unlike a `select`, the visitor may still type something that is not in the list.

Validation means checking the input before it is sent. You ask for it with attributes, and the browser does the checking. No code is involved.

| Attribute   | The rule                         | Example              |
|-------------|----------------------------------|----------------------|
| `required`  | Must not be left empty           | `required`           |
| `minlength` | At least this many characters    | `minlength="10"`     |
| `min`, `max` | A number or date within a range | `min="1" max="5"`    |
| `type`      | The value has the right shape    | `type="email"`       |

When the visitor presses the submit button, the browser checks every field. If one fails, the browser stops, points at the first problem with a message, and sends nothing. The request only leaves once every rule passes.

```mermaid
flowchart TD
  A[Visitor presses submit] --> B{Does every field pass its rules?}
  B -- yes --> C([The request is sent])
  B -- no --> D[Message on the first failing field]
  D --> E([Nothing is sent])
```

*A failed check costs the visitor a second, not a round trip to the server.*

## Code

This form reserves a book at Harbor Books. It uses four input types and a `datalist`, and it marks two fields as `required`.

```html
<!-- reserve.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Reserve a book - Harbor Books</title>
  </head>
  <body>
    <h1>Reserve a book</h1>
    <form action="/reserve" method="post">
      <p>
        <label for="email">Your email</label>
        <input type="email" id="email" name="email" required>
      </p>
      <p>
        <label for="title">Book title</label>
        <input type="text" id="title" name="title" list="titles" required>
        <datalist id="titles">
          <option value="Dune"></option>
          <option value="Frankenstein"></option>
          <option value="Moby-Dick"></option>
        </datalist>
      </p>
      <p>
        <label for="copies">Copies</label>
        <input type="number" id="copies" name="copies" min="1" max="5" value="1">
      </p>
      <p>
        <label for="pickup">Pickup date</label>
        <input type="date" id="pickup" name="pickup">
      </p>
      <button type="submit">Reserve</button>
    </form>
  </body>
</html>
```

**What the code does**

- **Line 9**: The form sends a post to the path slash reserve, because a reservation changes something.
- **Lines 10-13**: An email input. Type email asks the browser to check the shape of the address, and required says the box may not stay empty.
- **Lines 14-22**: A text input for the title, also required. Its list attribute names the datalist under it, which suggests three titles.
- **Lines 23-26**: A number input. It may hold one to five, and value sets what it starts with: one.
- **Lines 27-30**: A date input, with no rules. It is optional.
- **Line 31**: The submit button.

Here is the form filled in correctly. The number box has small arrows at its right edge, and the date box shows the date in the visitor's own format with a calendar icon.

![Four input types in one form, all filled in.](figures/fig-04.jpg)

*Four input types in one form, all filled in.*

Now the opposite: nothing typed, and Reserve pressed. The browser stopped at the first required field and put its own message under it. Nothing was sent.

![An empty required field. The message comes from the browser, not from the page.](figures/fig-05.jpg)

*An empty required field. The message comes from the browser, not from the page.*

Next, the email box holds the word alex and nothing else. It is not empty, so `required` is satisfied, but `type="email"` is not.

![The email type knows an address needs an at sign.](figures/fig-06.jpg)

*The email type knows an address needs an at sign.*

With a proper address, the browser moves on to the next rule that fails. Nine copies is more than the `max` of five.

![A number outside the range set by min and max.](figures/fig-07.jpg)

*A number outside the range set by min and max.*

The contact form uses the choosing controls: a `select`, a `textarea`, two radio buttons inside a `fieldset`, and a checkbox.

```html
<!-- contact.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Contact - Harbor Books</title>
  </head>
  <body>
    <h1>Contact us</h1>
    <form action="/contact" method="post">
      <p>
        <label for="subject">Subject</label>
        <select id="subject" name="subject">
          <option value="question">A question</option>
          <option value="order">An order</option>
          <option value="event">An event</option>
        </select>
      </p>
      <p>
        <label for="message">Message</label>
        <textarea id="message" name="message" rows="3" cols="30"
                  required minlength="10"></textarea>
      </p>
      <fieldset>
        <legend>How should we reply?</legend>
        <input type="radio" id="by-email" name="reply" value="email" checked>
        <label for="by-email">By email</label>
        <input type="radio" id="by-phone" name="reply" value="phone">
        <label for="by-phone">By phone</label>
      </fieldset>
      <p>
        <input type="checkbox" id="news" name="news" value="yes">
        <label for="news">Send me the monthly newsletter</label>
      </p>
      <button type="submit">Send</button>
    </form>
  </body>
</html>
```

**What the code does**

- **Lines 10-17**: A select with three options. The text between the tags is what the visitor reads; the value attribute is what the server receives.
- **Lines 18-22**: A textarea three rows tall and thirty characters wide. It is required, and the message must be at least ten characters long.
- **Lines 23-29**: A fieldset whose legend asks the question. Both radio buttons have the name reply, which is what makes them one group. Checked selects the first one from the start.
- **Lines 30-33**: A checkbox. If it is ticked, the pair news equals yes is sent. If it is not, nothing is sent for it at all.
- **Line 34**: The submit button.

Here it is with An order chosen, a message typed, By phone picked, and the newsletter box ticked. The `fieldset` draws a frame with its `legend` set into the top edge.

![A select, a textarea, a radio group in a fieldset, and a checkbox.](figures/fig-08.jpg)

*A select, a textarea, a radio group in a fieldset, and a checkbox.*

One warning before you trust these checks. They run in the visitor's browser, and a request does not have to come from a browser. This small server prints whatever it receives. You are not expected to write it yet.

```javascript
// server.js
const http = require("node:http");

const server = http.createServer((request, response) => {
  let body = "";
  request.on("data", (chunk) => (body += chunk));
  request.on("end", () => {
    console.log(request.method, request.url);
    console.log("  body:", body);
    response.end("received\n");
  });
});

server.listen(8921);
```

**What the code does**

- **Lines 1-3**: Borrow Node's HTTP tools and create a server.
- **Lines 4-5**: Collect the body of the request as it arrives.
- **Lines 6-10**: When it is complete, print the method, the path, and the body, then answer.
- **Line 13**: Listen on port 8921 of this machine.

Here `curl` sends the reservation directly, with no form and no browser: an email of banana and ninety-nine copies.

```bash
# bypass.sh
node server.js &
sleep 2
curl -s -o /dev/null http://localhost:8921/reserve \
  --data-urlencode "email=banana" \
  --data-urlencode "copies=99"
kill $!
```

**What the code does**

- **Lines 1-2**: Start the server and wait for it.
- **Lines 3-5**: Post two fields to slash reserve. Both values break the rules written in the form.
- **Line 6**: Stop the server.
- **Output**: The server received both values untouched. The form's rules were never consulted, because the form was never used. Browser validation helps honest visitors; the server still has to check everything.

**Output**

```text
POST /reserve
  body: email=banana&copies=99
```

## Try it yourself

Build a sign-up form for a book club with a required name, a required email, an age that must be between 16 and 120, a `select` for a favorite genre, and a checkbox for agreeing to the rules. Make the checkbox `required` too. Then try to submit it wrong in four different ways and read each message the browser gives you.

## Common mistakes

- Using `type="text"` for everything. An email typed into a text box is never checked, and phone users get the wrong keyboard. Match the type to the data.
- Giving radio buttons different `name` values. Each one becomes its own group, so all of them can be selected at once. One question, one `name`.
- Treating browser validation as security. It can be skipped by anyone who sends the request another way. It is a courtesy to the visitor; the server decides what is accepted.

## What's next

- The `type` of an input picks the control, the phone keyboard, and a built-in check.
- Checkbox for yes or no, radio for one of a few, `select` for one of many, `textarea` for long text, and `fieldset` with `legend` to group them.
- `required`, `minlength`, `min`, and `max` make the browser check before sending, and the server must check again.

Everything so far has gone inside `body`, the part of the page a visitor sees. The next lesson opens the other half of the document, the `head`, and the tags in it that decide how a page appears on a tab, on a phone, and when its link is shared.

---

The code from this lesson is in this folder: [`contact.html`](contact.html), [`reserve.html`](reserve.html), [`server.js`](server.js).

← [Forms: the basics](../../2-html/20-forms-basics) · [Contents](../../README.md) · [The head and meta tags](../../2-html/22-the-head-and-meta-tags) →
