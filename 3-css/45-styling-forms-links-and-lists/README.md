# Styling forms, links, and lists

Lesson 45 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/45-styling-forms-links-and-lists)

[![Watch the video: Styling forms, links, and lists](figures/video.jpg)](https://www.youtube.com/watch?v=n9DEL1NqYeU)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=n9DEL1NqYeU)** · 15 min · available from 1 February 2027, 00:00 UTC

> In this lesson you'll style links, lists, inputs, and buttons, keep focus visible, and build a navigation bar.

## What you'll learn

- Style a link in each of its states without hiding that it is a link
- Change or remove list markers, and turn a list of links into a navigation bar
- Make inputs, selects, and buttons match the rest of the page
- Keep keyboard focus visible on every control, and mark a field that was filled in wrongly

## Concept

Links, lists, and form controls arrive with strong default styles: blue underlined text, bullets, gray boxes. Those defaults are the reason an unstyled page still works. Restyling them is safe as long as each thing still looks like what it is.

| Element | Default look | What must survive your styling |
|---------|--------------|--------------------------------|
| Link | Blue, underlined | It is clearly a link |
| List | Bullets or numbers, indented | It reads as a group |
| Input | Thin border, small text | It looks like a box to type in |
| Button | Gray, raised | It looks pressable |

A link has more states than any other element, and the order of the rules matters. All five selectors have the same specificity, so a later rule wins over an earlier one. Write them in this order and each state can override the one before it.

| Order | Selector | True when |
|-------|----------|-----------|
| 1 | `a:link` | The link has not been visited |
| 2 | `a:visited` | Its address is in the browser history |
| 3 | `a:hover` | The pointer is over it |
| 4 | `a:focus-visible` | It was reached with the keyboard |
| 5 | `a:active` | It is being pressed |

Inside a paragraph, keep the underline. Color alone is not enough, because some visitors cannot tell your link color from your text color. The underline can still be tuned so that it looks deliberate.

| Property | What it changes |
|----------|-----------------|
| `text-decoration` | Whether there is a line at all |
| `text-underline-offset` | How far the line sits below the letters |
| `text-decoration-thickness` | How thick the line is |
| `text-decoration-color` | The line's color, apart from the text |

A list marker is controlled by `list-style-type`. It can be a different shape, a different kind of number, or nothing. The bullet lives in the list's left padding, so when you remove the marker you usually remove that padding too.

| `list-style-type` | Marker |
|-------------------|--------|
| `disc` | A filled circle, the default for `ul` |
| `square` | A filled square |
| `decimal` | 1, 2, 3, the default for `ol` |
| `upper-roman` | I, II, III |
| `none` | No marker |

A navigation bar is a list of links, and that is how it should stay in the HTML. CSS removes the markers, lays the items out in a row with flexbox, and gives each link padding so that it is a comfortable target for a finger.

```mermaid
flowchart TD
  A[nav] --> B["ul: flex row, no markers"]
  B --> C[li]
  B --> D[li]
  B --> E[li]
  C --> F["a: Home"]
  D --> G["a: Catalog"]
  E --> H["a: Contact"]
```

*A navigation bar is a list of links laid out in a row.*

Form controls have a surprise in them: they do not inherit the page's font. A browser draws inputs and buttons in its own small system font unless you say otherwise, which is why an unstyled form looks like it belongs to a different site. One declaration fixes it.

| Declaration | On | Why |
|-------------|----|-----|
| `font: inherit` | Inputs, selects, textareas, buttons | Use the page's font and size |
| `width: 100%` | Text fields | Fill the form's width |
| `padding` | Text fields and buttons | Room to read and to tap |
| `border` and `border-radius` | Text fields | A clear edge in your own style |

Controls have states too, and the same pseudo-classes apply. Two are specific to forms. `:user-invalid` matches a field with a wrong value, but only after the visitor has finished with it, so nobody is shown an error before they have typed. `:disabled` matches a control that cannot be used.

| Selector | True when |
|----------|-----------|
| `:focus-visible` | The control has focus and needs a ring |
| `:user-invalid` | The visitor left the field with an invalid value |
| `:disabled` | The control has the `disabled` attribute |
| `::placeholder` | Not a state: the hint text in an empty field |

## Code

The page is the bookshop's contact page: a navigation list, a paragraph with a link, a short list of facts, and a form. It asks for two stylesheets, one for the site and one for forms, and neither exists yet.

```html
<!-- contact.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Contact - Harbor Books</title>
    <link rel="stylesheet" href="site.css">
    <link rel="stylesheet" href="forms.css">
  </head>
  <body>
    <nav>
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="catalog.html">Catalog</a></li>
        <li><a href="contact.html" aria-current="page">Contact</a></li>
      </ul>
    </nav>
    <main>
      <h1>Contact us</h1>
      <p>Come by the shop, or <a href="#form">send us a message</a>.</p>
      <ul class="facts">
        <li>Open every day, 9 to 6</li>
        <li>12 Quay Street</li>
        <li>hello@harborbooks.example</li>
      </ul>
      <form id="form">
        <label for="name">Name</label>
        <input id="name" name="name" type="text" placeholder="Your name" required>
        <label for="email">Email</label>
        <input id="email" name="email" type="email" placeholder="you@example.com" required>
        <label for="subject">Subject</label>
        <select id="subject" name="subject">
          <option>An order</option>
          <option>A book request</option>
          <option>Something else</option>
        </select>
        <label for="message">Message</label>
        <textarea id="message" name="message" rows="3"></textarea>
        <button type="submit">Send message</button>
      </form>
    </main>
  </body>
</html>
```

**What the code does**

- **Lines 7-8**: Two stylesheet links. The browser loads both, in this order, and applies them as if they were one file.
- **Lines 11-17**: The navigation: a nav element holding a list of three links. The link to this page carries aria-current, which tells assistive technology which page is the current one.
- **Lines 19-25**: A heading, a paragraph with one link inside the sentence, and a list of three facts with the class facts.
- **Lines 26-40**: The form: a text input, an email input, a select with three options, a textarea, and a submit button. Each field has a label tied to it by for and id.

Before any CSS, every element is recognizable and nothing matches. Look at the form in particular: labels and fields run together on one line, and the text inside the fields is smaller than the text of the page.

![The contact page with browser defaults only.](figures/fig-02.jpg)

*The contact page with browser defaults only.*

The site stylesheet handles the links, the two lists, and focus. One `:focus-visible` rule with no element in front of it covers every focusable thing on the page at once.

```css
/* site.css */
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, sans-serif;
  line-height: 1.5;
  color: #1d1b2f;
  background-color: #faf9fd;
}

main {
  max-width: 34rem;
  margin: 0 auto;
  padding: 1rem;
}

a {
  color: #483d8b;
  text-underline-offset: 0.2em;
}

a:hover {
  text-decoration-thickness: 3px;
}

:focus-visible {
  outline: 3px solid #d98e00;
  outline-offset: 2px;
}

nav {
  background-color: #483d8b;
}

nav ul {
  display: flex;
  gap: 0.25rem;
  max-width: 34rem;
  margin: 0 auto;
  padding: 0.5rem 1rem;
  list-style-type: none;
}

nav a {
  display: block;
  padding: 0.5rem 0.875rem;
  color: #ffffff;
  text-decoration: none;
  border-radius: 0.5rem;
}

nav a:hover {
  background-color: rgb(255 255 255 / 0.18);
}

nav a[aria-current="page"] {
  color: #483d8b;
  background-color: #ffffff;
}

.facts {
  padding-left: 1.25rem;
  list-style-type: square;
}

.facts li::marker {
  color: #d98e00;
}
```

**What the code does**

- **Lines 1-17**: The base from the portfolio project: border-box, the system font, colors, and a centered column.
- **Lines 19-22**: Links take the shop's dark blue, and the underline moves a little away from the letters so it does not cut through them.
- **Lines 24-26**: On hover the underline gets thicker. The link in the paragraph keeps its underline in every state.
- **Lines 28-31**: Anything that receives keyboard focus gets the same orange ring: links now, form controls later.
- **Lines 33-44**: The navigation bar. The nav is the dark blue strip. The list inside it is a flex row with its markers removed, and its padding replaced with our own.
- **Lines 46-52**: Each link in the bar is a block with padding, so the whole pill is clickable, not only the word. Here the underline is removed, because a bar of links at the top of a page is already understood as navigation.
- **Lines 54-56**: Hovering a link in the bar puts a faint white layer behind it.
- **Lines 58-61**: The link to the current page is inverted, white with blue text. The attribute selector reads the aria-current attribute that the HTML already has.
- **Lines 63-70**: The facts list keeps its markers but changes them: squares, a smaller indent, and an orange color set through the marker pseudo-element.

The top of the page now has a blue bar with three links in a row, and Contact is marked as the current page. Under the heading, the link in the sentence is still underlined, and the facts have orange squares.

![After site.css, the navigation bar, the link, and the list.](figures/fig-03.jpg)

*After site.css, the navigation bar, the link, and the list.*

With the pointer over Catalog, that link gets its pale background. Contact stays white, because its rule comes later in the file and has the same specificity as the hover rule.

![The navigation bar while the pointer is over Catalog.](figures/fig-04.jpg)

*The navigation bar while the pointer is over Catalog.*

Now the form stylesheet. It gives the controls the page's font, makes the text fields identical, and styles the two states a form needs most: a field left with a wrong value, and a button under the pointer.

```css
/* forms.css */
form {
  display: grid;
  gap: 0.375rem;
  padding: 1.25rem;
  background-color: #ffffff;
  border: 1px solid #d9d6e8;
  border-radius: 0.75rem;
}

label {
  margin-top: 0.5rem;
  font-weight: 600;
}

input,
select,
textarea,
button {
  font: inherit;
}

input,
select,
textarea {
  width: 100%;
  padding: 0.5rem 0.75rem;
  color: inherit;
  background-color: #ffffff;
  border: 1px solid #8b87a3;
  border-radius: 0.5rem;
}

::placeholder {
  color: #77738c;
}

input:user-invalid {
  background-color: #fdf1f0;
  border-color: #b3261e;
}

button {
  justify-self: start;
  margin-top: 0.75rem;
  padding: 0.625rem 1.25rem;
  color: #ffffff;
  background-color: #483d8b;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
}

button:hover {
  background-color: #2c2460;
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
```

**What the code does**

- **Lines 1-8**: The form is a white card and a one-column grid, so every label and field sits on its own row with an even gap.
- **Lines 10-13**: Labels are a little heavier than body text, with space above each one to separate the fields.
- **Lines 15-20**: The line that fixes the mismatch. All four kinds of control inherit the font, the size, and the line height of the page.
- **Lines 22-31**: The three kinds of text field share one look: full width, comfortable padding, a visible gray border, and rounded corners. The border is dark enough to see on white.
- **Lines 33-35**: The placeholder hint is gray, but dark enough to read.
- **Lines 37-40**: A field the visitor has left with an invalid value gets a red border and a faint red background.
- **Lines 42-51**: The button: the shop's blue, no border, and a pointer cursor. Justify-self start keeps it as wide as its text instead of stretching across the grid.
- **Lines 53-55**: A darker blue under the pointer.
- **Lines 57-60**: A disabled button is faded and shows a not-allowed cursor.

The form is now a white card. The four fields are the same width, their text is the same font and size as the rest of the page, and the button is a solid blue.

![The form after forms.css.](figures/fig-05.jpg)

*The form after forms.css.*

Here a name was typed and the Tab key was pressed. Focus has moved to the email field, and the orange ring from `site.css` is around it. That one rule was written before the form had any styles.

![Keyboard focus on the email field.](figures/fig-06.jpg)

*Keyboard focus on the email field.*

And here the email field was filled with the word alex, which is not an email address, and the visitor moved on. The email field turns red through `:user-invalid`, and the focus ring is now on the subject.

![An invalid email address, marked after the visitor left the field.](figures/fig-07.jpg)

*An invalid email address, marked after the visitor left the field.*

## Try it yourself

Add a fourth link, About, to the navigation bar and move `aria-current="page"` onto it. Then change the facts list from `square` to `decimal` and see what the markers become. Last, press the Tab key from the top of the page and count the stops: every link and every form control should show the orange ring in turn.

## Common mistakes

- Removing the underline from links inside paragraphs. A visitor who cannot distinguish your link color from your text color no longer sees any link. Remove underlines only where position already says "these are links," such as a navigation bar.
- Forgetting `font: inherit` on form controls. The inputs and the button stay in the browser's small default font, and the form looks pasted in from another site.
- Using a placeholder in place of a label. The placeholder disappears as soon as the visitor types, and it is announced poorly by screen readers. Every field needs a real `label`; the placeholder is only an example of what to type.

## What's next

- Restyle links, lists, and controls freely, but keep each one recognizable: links underlined in text, fields with a visible border.
- A navigation bar is a `ul` of links with `list-style-type: none` and `display: flex`, and padding on the links.
- `font: inherit` makes controls match the page, one `:focus-visible` rule covers every control, and `:user-invalid` marks mistakes only after the visitor has typed.

The same few colors were typed again and again in these two files: the shop's blue, the orange ring, the gray border. The next lesson stores each of them once under a name, and then uses those names to give the whole page a dark theme.

---

The code from this lesson is in this folder: [`contact.html`](contact.html), [`forms.css`](forms.css), [`site.css`](site.css).

← [Pseudo-classes and pseudo-elements](../../3-css/44-pseudo-classes-and-elements) · [Contents](../../README.md) · [Custom properties and dark mode](../../3-css/46-custom-properties-and-dark-mode) →
