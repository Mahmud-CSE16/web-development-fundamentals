# Pseudo-classes and pseudo-elements

Lesson 44 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/44-pseudo-classes-and-elements)

[![Watch the video: Pseudo-classes and pseudo-elements](figures/video.jpg)](https://www.youtube.com/watch?v=k2zvXIThLZ8)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=k2zvXIThLZ8)** · 14 min · available from 31 January 2027, 12:00 UTC

> In this lesson you'll style states like hover and focus, pick elements by position, select a parent with has, and add decoration with before and after.

## What you'll learn

- Style an element only while it is in a state, such as hovered, focused, or checked
- Pick elements by their position among their siblings with `:nth-child`
- Select a parent by what it contains with `:has()`
- Add decoration that is not in the HTML with `::before`, `::after`, and `::marker`

## Concept

The selectors you know match what is written in the HTML: a tag name, a class, an id. A `pseudo-class` matches something that is not written anywhere. It is a keyword after a single colon, added to a selector, and it means "only when this is true right now."

| Selector | Matches |
|----------|---------|
| `a` | Every link |
| `a:hover` | A link, only while the pointer is over it |
| `li:first-child` | A list item, only if it is the first one |

The first group describes a `state`: something the visitor is doing to the element at this moment. The style appears when the state begins and disappears when it ends, like a door light that is on only while the door is open.

| Pseudo-class | True while |
|--------------|-----------|
| `:hover` | The pointer is over the element |
| `:active` | It is being pressed |
| `:focus` | It has focus, however it got it |
| `:focus-visible` | It has focus and the browser judges a ring is needed |
| `:checked` | A checkbox or radio button is ticked |

Hover only exists for people with a pointer. A keyboard user moves with the Tab key, and a touch screen has no hover at all. So every hover style needs a `:focus-visible` partner, and nothing important may be reachable by hover alone.

```mermaid
flowchart LR
  A{How does the visitor reach the button?} -- mouse --> B[":hover applies"]
  A -- Tab key --> C[":focus-visible applies"]
  A -- touch --> D[Neither applies before the tap]
```

*Three ways to arrive at the same button.*

The second group describes `position`: where an element sits among its siblings, the elements that share its parent. The browser counts for you, so you do not have to add a class to every other row by hand.

| Pseudo-class | Matches |
|--------------|---------|
| `:first-child` | The first sibling |
| `:last-child` | The last sibling |
| `:nth-child(2)` | The second sibling |
| `:nth-child(odd)` | Siblings 1, 3, 5, and so on |
| `:nth-child(3n)` | Every third sibling: 3, 6, 9 |
| `:not(:last-child)` | Every sibling except the last |

Every selector so far has looked downward, from an ancestor to what is inside it, and has styled the inner element. `:has()` turns that around. It selects an element because of what it contains, so the row is styled because its checkbox is ticked.

```mermaid
flowchart TD
  A["li:has(input:checked)"] --> B[Look at each li]
  B --> C{"Does it contain a checked input?"}
  C -- yes --> D([Style the li itself])
  C -- no --> E([Leave it alone])
```

*has() tests the inside and styles the outside.*

A `pseudo-element` is written with two colons and is a different thing. It does not pick whole elements; it styles one part of an element, or creates a small extra box inside it. `::before` and `::after` create such a box, and they show nothing unless you give them a `content` property.

| Pseudo-element | What it is |
|----------------|------------|
| `::before` | A new box at the start of the element |
| `::after` | A new box at the end of the element |
| `::marker` | The bullet or number of a list item |
| `::first-letter` | The first letter of a block of text |
| `::placeholder` | The hint text inside an empty input |

The two are easy to tell apart by the number of colons. One colon asks "which elements, and when?" Two colons ask "which part of the element?"

| | Pseudo-class | Pseudo-element |
|---|--------------|----------------|
| Written with | One colon | Two colons |
| Selects | Whole elements, by state or position | A part of an element, or a new box |
| Example | `a:hover` | `a::after` |

## Code

The page for this lesson is a numbered reading list of the six books, each with a checkbox, and a link to the catalog under it. It has no classes for odd rows or ticked rows; the CSS will work those out.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Reading list</title>
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <h1>Reading list</h1>
    <ol class="books">
      <li><label><input type="checkbox"> Dune</label>, Frank Herbert</li>
      <li><label><input type="checkbox"> War and Peace</label>, Leo Tolstoy</li>
      <li><label><input type="checkbox"> Pride and Prejudice</label>, Jane Austen</li>
      <li><label><input type="checkbox"> Moby-Dick</label>, Herman Melville</li>
      <li><label><input type="checkbox"> Frankenstein</label>, Mary Shelley</li>
      <li><label><input type="checkbox"> The Odyssey</label>, Homer</li>
    </ol>
    <p><a class="button" href="#top">Browse the catalog</a></p>
  </body>
</html>
```

**What the code does**

- **Line 9**: The page heading.
- **Lines 10-17**: An ordered list with the class books. Each item is a label that wraps a checkbox and the title, followed by the author. All six items are written the same way.
- **Line 18**: One link with the class button.

With only the browser's defaults it is a plain numbered list with six checkboxes and a blue link.

![The reading list before any CSS.](figures/fig-03.jpg)

*The reading list before any CSS.*

The first stylesheet uses position. Three pseudo-classes on the same list items give the odd rows a tint, make the first row bold, and remove the line under the last row.

```css
/* styles.css */
body {
  margin: 0;
  padding: 1.5rem;
  font-family: system-ui, sans-serif;
  color: #1d1b2f;
  background-color: #faf9fd;
}

h1 {
  margin: 0 0 1rem;
}

.books {
  max-width: 30rem;
}

.books li {
  padding: 0.5rem 0.75rem;
  border-bottom: 1px solid #d9d6e8;
}

.books li:nth-child(odd) {
  background-color: #eceaf7;
}

.books li:first-child {
  font-weight: 700;
}

.books li:last-child {
  border-bottom: none;
}
```

**What the code does**

- **Lines 1-15**: Page basics, and a maximum width for the list.
- **Lines 17-20**: Every list item gets padding and a thin line under it.
- **Lines 22-24**: Items one, three, and five get a pale purple background. The word odd does the counting.
- **Lines 26-28**: The first item is bold, as the book at the top of the list.
- **Lines 30-32**: The last item loses its bottom line, so the list does not end with a stray rule.

Rows one, three, and five are tinted, Dune is bold, and there is no line under The Odyssey. Add a seventh book and the pattern continues without touching the CSS.

![Position: odd rows, the first row, and the last row.](figures/fig-04.jpg)

*Position: odd rows, the first row, and the last row.*

The second stylesheet adds state. The link becomes a button with a hover color and a focus ring, and one `:has()` rule crosses out any row whose checkbox is ticked.

```css
/* styles.css */
body {
  margin: 0;
  padding: 1.5rem;
  font-family: system-ui, sans-serif;
  color: #1d1b2f;
  background-color: #faf9fd;
}

h1 {
  margin: 0 0 1rem;
}

.books {
  max-width: 30rem;
}

.books li {
  padding: 0.5rem 0.75rem;
  border-bottom: 1px solid #d9d6e8;
}

.books li:nth-child(odd) {
  background-color: #eceaf7;
}

.books li:first-child {
  font-weight: 700;
}

.books li:last-child {
  border-bottom: none;
}

.button {
  display: inline-block;
  padding: 0.5rem 1rem;
  color: #ffffff;
  background-color: #483d8b;
  border-radius: 0.5rem;
  text-decoration: none;
}

.button:hover {
  background-color: #2c2460;
}

.button:focus-visible {
  outline: 3px solid #d98e00;
  outline-offset: 3px;
}

.books li:has(input:checked) {
  color: #77738c;
  text-decoration: line-through;
}
```

**What the code does**

- **Lines 1-32**: The first stylesheet, unchanged.
- **Lines 34-41**: The link's normal look: a filled dark blue button with white text.
- **Lines 43-45**: While the pointer is over it, the background gets darker. When the pointer leaves, this rule stops matching and the normal color returns.
- **Lines 47-50**: When the button is focused from the keyboard, it gets a thick orange outline, set three pixels away from its edge.
- **Lines 52-55**: The has rule. Any list item that contains a checked input turns gray and is struck through. The checkbox is inside; the style lands on the whole row.

Here the pointer is resting on the button, so `.button:hover` matches and the background is the darker blue.

![The button while the pointer is over it.](figures/fig-05.jpg)

*The button while the pointer is over it.*

Here nobody touched the mouse. The Tab key moved focus onto the button, so `:focus-visible` matches and the orange ring is drawn around it.

![The button with keyboard focus.](figures/fig-06.jpg)

*The button with keyboard focus.*

And here two checkboxes were ticked, Dune and Moby-Dick. Those two rows are gray and struck through, because each `li` now contains a checked input. Untick one and its row returns to normal.

![Two ticked rows, styled by li:has(input:checked).](figures/fig-07.jpg)

*Two ticked rows, styled by li:has(input:checked).*

The last stylesheet adds three pseudo-elements. None of them needs a change in the HTML: a bar under the heading, colored list numbers, and an arrow at the end of the button.

```css
/* styles.css */
body {
  margin: 0;
  padding: 1.5rem;
  font-family: system-ui, sans-serif;
  color: #1d1b2f;
  background-color: #faf9fd;
}

h1 {
  margin: 0 0 1rem;
}

.books {
  max-width: 30rem;
}

.books li {
  padding: 0.5rem 0.75rem;
  border-bottom: 1px solid #d9d6e8;
}

.books li:nth-child(odd) {
  background-color: #eceaf7;
}

.books li:first-child {
  font-weight: 700;
}

.books li:last-child {
  border-bottom: none;
}

.button {
  display: inline-block;
  padding: 0.5rem 1rem;
  color: #ffffff;
  background-color: #483d8b;
  border-radius: 0.5rem;
  text-decoration: none;
}

.button:hover {
  background-color: #2c2460;
}

.button:focus-visible {
  outline: 3px solid #d98e00;
  outline-offset: 3px;
}

.books li:has(input:checked) {
  color: #77738c;
  text-decoration: line-through;
}

h1::after {
  content: "";
  display: block;
  width: 4rem;
  height: 0.3rem;
  margin-top: 0.5rem;
  background-color: #d98e00;
  border-radius: 999px;
}

.books li::marker {
  color: #483d8b;
  font-weight: 700;
}

.button::after {
  content: " \2192";
}
```

**What the code does**

- **Lines 1-55**: Position and state, unchanged.
- **Lines 57-65**: A new box at the end of the heading. Its content is an empty string, because the box is only a shape: a block four rem wide and a few pixels tall, filled with orange, with round ends.
- **Lines 67-70**: The marker is the number in front of each list item. It can take a color and a weight of its own, separate from the text of the item.
- **Lines 72-74**: A new box at the end of the button whose content is a space and a right arrow, written as a code so it survives any file encoding.

The heading has a short orange bar under it, the numbers one to six are bold and dark blue, and the button ends with an arrow. Not one of these three things exists in the HTML file.

![Three pseudo-elements: a bar, colored numbers, and an arrow.](figures/fig-08.jpg)

*Three pseudo-elements: a bar, colored numbers, and an arrow.*

## Try it yourself

Change `:nth-child(odd)` to `:nth-child(3n)` and predict which rows will be tinted before you reload. Then add a rule that gives a list item a slightly darker background while the pointer is over it, and check with the Tab key that the checkboxes can still be reached and ticked without a mouse.

## Common mistakes

- Leaving `content` out of a `::before` or `::after` rule. Without it the box is not created at all, so the width, height, and color you set have nothing to apply to. For a pure shape, write `content: ""`.
- Removing the focus outline with `outline: none` because it looks untidy. Keyboard users then cannot see where they are on the page. Restyle the ring with `:focus-visible`; do not delete it.
- Putting important words in `content`. Generated text cannot be selected or found with the page search, and not every screen reader announces it. Keep it for decoration, and keep real information in the HTML.

## What's next

- A pseudo-class, with one colon, matches elements by state or position; a pseudo-element, with two colons, styles a part or adds a box.
- Give every `:hover` style a `:focus-visible` partner, so the keyboard gets the same feedback as the mouse.
- `:has()` styles an element because of what is inside it, and `::before` and `::after` need `content` to exist.

You used these tools on one button and one list. The next lesson applies them to the controls every site has: links in all their states, list markers, text inputs, and buttons, ending with a navigation bar.

---

The code from this lesson is in this folder: [`index.html`](index.html), [`styles.css`](styles.css).

← [Container queries and fluid layout](../../3-css/43-container-queries-and-fluid-layout) · [Contents](../../README.md) · [Styling forms, links, and lists](../../3-css/45-styling-forms-links-and-lists) →
