# Dialog, details, and popover

Lesson 25 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/25-dialog-details-and-popover)

[![Watch the video: Dialog, details, and popover](figures/video.jpg)](https://www.youtube.com/watch?v=D3v8rth1qQQ)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=D3v8rth1qQQ)** · 13 min · available from 18 January 2027, 12:00 UTC

> In this lesson you'll build a modal, a collapsible section, and a popover with HTML alone, no JavaScript needed.

## What you'll learn

- Build a section that opens and closes with `details` and `summary`
- Show a small floating panel with the `popover` attribute
- Open a modal `dialog` from a button and close it from a form
- Choose between the three for a given job
- Explain what the top layer is

## Concept

Three things on a page react to a click: a section that folds open, a small panel that floats over the page, and a box that demands an answer. For years each needed JavaScript. HTML now has all three built in, with keyboard support and the right roles for a screen reader already included.

| You want                     | HTML gives you          | Typical use          |
|------------------------------|-------------------------|----------------------|
| A section that opens, closes | `details` and `summary` | Questions and answers |
| A small floating panel       | The `popover` attribute | Extra information    |
| A box that needs an answer   | `dialog`                | Confirming an action |

A `details` element hides its content until asked. Its first child is a `summary`, the line that is always visible. Clicking the summary shows the rest, and clicking again hides it. The summary can take focus, so Enter and Space work too.

```mermaid
flowchart LR
  A[Closed: summary only] -- click --> B[Open: content shows]
  B -- click --> A
```

*A diagram of the two states of a details element.*

Two attributes change how `details` behaves. Neither needs a value other than the one shown.

| Attribute    | What it does                                  |
|--------------|-----------------------------------------------|
| `open`       | The section starts open                       |
| `name="faq"` | Sections sharing a name open one at a time    |

A popover is any element with the `popover` attribute. It is hidden until a button whose `popovertarget` holds its `id` is clicked. It closes when you click anywhere outside it or press Escape, which is called light dismiss.

```mermaid
flowchart LR
  A["button popovertarget='hours'"] -- click --> B["div id='hours' popover"]
  B --> C[Click outside or Escape]
  C --> D[Hidden again]
```

*A diagram: the button names the popover by its id.*

An open popover is not drawn inside the page. The browser draws it in the `top layer`, a separate sheet that sits above everything else, like a sticky note on a window. Nothing on the page can cover it, however the page is styled later.

```mermaid
flowchart TD
  A[Top layer: popovers and modal dialogs] --> B[The page: everything else]
```

*A diagram: the top layer sits above the whole page.*

A `dialog` is a box for a short conversation: a question, a warning, a small form. It can be opened in two ways, and the difference is what happens to the rest of the page.

| Opened as | The rest of the page         | Closes with               |
|-----------|------------------------------|---------------------------|
| Not modal | Still usable                 | A button in the dialog    |
| Modal     | Dimmed and cannot be clicked | A button, or Escape       |

A button opens a modal dialog with two attributes: `commandfor` holds the `id` of the dialog and `command="show-modal"` says what to do to it. Inside the dialog, a `form` with `method="dialog"` closes it when any of its buttons is pressed, instead of sending a request.

```mermaid
flowchart LR
  A["command='show-modal'"] --> B[Dialog opens]
  B --> C["form method='dialog'"]
  C --> D[Dialog closes]
```

*A diagram of a modal dialog opened and closed with HTML alone.*

To choose, ask what the visitor has to do. If they must answer before anything else, it is a modal dialog. If the content belongs in the page and is only folded away, it is `details`. Otherwise it is a popover.

```mermaid
flowchart TD
  A{Must they answer first?} -- yes --> B[Modal dialog]
  A -- no --> C{Part of the page content?}
  C -- yes --> D[details]
  C -- no --> E[Popover]
```

*A diagram for choosing between the three.*

These features arrived at different times, so check before relying on the newest one. In a browser that does not know `command`, the button does nothing; the fallback is one line of JavaScript, which comes later in the course.

| Feature                    | In all major browsers since |
|----------------------------|-----------------------------|
| `details` and `summary`    | 2020                        |
| `popover`                  | 2024                        |
| `command` and `commandfor` | The end of 2025             |

## Code

A page of questions for the bookshop. Each question is a `summary`, each answer is hidden inside its `details`, and all three share a name.

```html
<!-- faq.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Questions - Harbor Books</title>
  </head>
  <body>
    <h1>Questions</h1>
    <details name="faq">
      <summary>When are you open?</summary>
      <p>Every day, 9 to 6.</p>
    </details>
    <details name="faq">
      <summary>Where is the shop?</summary>
      <p>12 Quay Street, by the water.</p>
    </details>
    <details name="faq">
      <summary>How do I reach you?</summary>
      <p>Write to hello@harborbooks.example.</p>
    </details>
  </body>
</html>
```

**What the code does**

- **Lines 8-11**: The first details element. The summary is the question, and the paragraph after it is the hidden answer.
- **Lines 12-15**: The second, with the same shape.
- **Lines 16-19**: The third.
- **Line 8**: All three carry the same name, faq, so opening one closes the others.

The page as it loads. Three questions, each with a small triangle that the browser adds, and no answers.

![Three closed details elements. Only the summaries show.](figures/fig-06.jpg)

*Three closed details elements. Only the summaries show.*

Now with the keyboard: one press of Tab moves focus to the first summary, and Enter opens it.

![Tab, then Enter. The first answer is open and the triangle points down.](figures/fig-07.jpg)

*Tab, then Enter. The first answer is open and the triangle points down.*

Then a click on the second question. The second answer opens and the first closes by itself, because the two share a name.

![Opening the second question closed the first.](figures/fig-08.jpg)

*Opening the second question closed the first.*

Next, a popover. The button and the panel are separate elements, joined only by the id.

```html
<!-- popover.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Dune - Harbor Books</title>
  </head>
  <body>
    <h1>Dune</h1>
    <p>By Frank Herbert. In stock at the shop.</p>
    <button popovertarget="hours">Opening hours</button>
    <div id="hours" popover>
      <p>Open every day, 9 to 6.</p>
      <p>12 Quay Street.</p>
    </div>
  </body>
</html>
```

**What the code does**

- **Line 10**: A button whose popovertarget is hours, the id of the panel it controls.
- **Lines 11-14**: The panel: a div with that id and the popover attribute. It is not shown when the page loads.

After one click on the button. The panel appears in the middle of the window, above the page, with the border the browser gives every popover.

![The popover after a click on Opening hours.](figures/fig-09.jpg)

*The popover after a click on Opening hours.*

Last, the modal dialog. The button names the dialog and the command, and the form inside the dialog is what closes it.

```html
<!-- dialog.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Dune - Harbor Books</title>
  </head>
  <body>
    <h1>Dune</h1>
    <p>By Frank Herbert. In stock at the shop.</p>
    <button commandfor="reserve" command="show-modal">Reserve this book</button>
    <dialog id="reserve">
      <h2>Reserve Dune?</h2>
      <p>We will keep a copy at the counter for three days.</p>
      <form method="dialog">
        <button value="cancel">Cancel</button>
        <button value="reserve">Reserve</button>
      </form>
    </dialog>
  </body>
</html>
```

**What the code does**

- **Line 10**: The button. commandfor holds the id of the dialog, and command says to show it as a modal.
- **Line 11**: The dialog, with that id. Without the open attribute it is hidden when the page loads.
- **Lines 12-13**: Its content: a heading that asks the question and a sentence that explains it.
- **Lines 14-17**: A form with method dialog. Pressing either button closes the dialog and sends nothing.

After a click on the button. The dialog is centered, and the page behind it is dimmed and cannot be clicked until an answer is given.

![The modal dialog. The gray layer over the page is the backdrop.](figures/fig-10.jpg)

*The modal dialog. The gray layer over the page is the backdrop.*

## Try it yourself

Write a page with three questions about yourself, each in a `details` element, and give them all the same `name`. Add a button that opens a popover with your email address. Open and close everything with the keyboard only.

## Common mistakes

- Putting the `summary` anywhere but first inside `details`. The browser then invents its own summary that says Details, and your text becomes part of the hidden content.
- Mistyping the id. `popovertarget` and `commandfor` must match the `id` of their target letter for letter, and a mismatch fails silently: the button does nothing.
- Using a modal dialog for information nobody has to act on. A modal blocks the whole page, so save it for questions that need an answer, and use a popover for the rest.

## What's next

- `details` with a `summary` folds content away inside the page, and a shared `name` keeps one section open at a time.
- The `popover` attribute and `popovertarget` make a floating panel that closes on a click outside or on Escape.
- A `dialog` opened with `command="show-modal"` blocks the page until a `form` with `method="dialog"` closes it.

That completes the HTML you need. The next lesson puts all of it to work in one project: a four-page website for the bookshop, with navigation, a table, a form, and a proper head on every page.

---

The code from this lesson is in this folder: [`dialog.html`](dialog.html), [`faq.html`](faq.html), [`popover.html`](popover.html).

← [HTML for search engines](../../2-html/24-html-for-seo) · [Contents](../../README.md) · [Project: a multi-page website](../../2-html/26-project-html-site) →
