# Display and normal flow

Lesson 35 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/35-display-and-normal-flow)

[![Watch the video: Display and normal flow](figures/video.jpg)](https://www.youtube.com/watch?v=lJKaaD9J_QY)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=lJKaaD9J_QY)** · 13 min · available from 27 January 2027, 00:00 UTC

> In this lesson you'll learn how the browser lays out a page before you touch anything, and how block, inline, and inline-block change it.

## What you'll learn

- Describe how the browser places boxes before you write any layout CSS
- Tell block boxes from inline boxes by how they behave
- Explain why width, height, and vertical spacing do nothing on an inline element
- Switch an element between `block`, `inline`, `inline-block`, and `none`
- Wrap text around an image with `float`

## Concept

Before you write any layout rules, the browser already has a way of arranging the page. It takes the elements in the order they appear in the HTML and places each one by a fixed set of rules. This default arrangement is called normal flow, and it has two kinds of boxes.

|                    | Block box                   | Inline box                    |
|--------------------|-----------------------------|-------------------------------|
| Starts on          | A new line                  | The same line, if there is room |
| Width              | All the width of its parent | Only what its content needs   |
| Typical elements   | `h1`, `p`, `div`, `nav`     | `a`, `strong`, `em`, `span`   |

Block boxes stack. Each one takes the full width available and pushes the next one down, so a page of headings and paragraphs reads from top to bottom like a pile of boxes.

```mermaid
flowchart TD
  A[Heading, full width] --> B[Paragraph, full width]
  B --> C[Paragraph, full width]
  C --> D[Navigation, full width]
```

*Block boxes: one per line, top to bottom.*

Inline boxes behave like words in a sentence. They sit next to each other from left to right inside a block, and when the line is full they continue on the next line.

```mermaid
flowchart LR
  A[Some text] --> B[a link]
  B --> C[more text]
  C --> D[bold words]
  D --> E[wraps to the next line]
```

*Inline boxes: side by side, wrapping like text.*

Because an inline box is part of a line of text, the browser does not let it disturb the lines above and below. Sizes and vertical spacing that work on a block are ignored or have no effect on an inline box. This is the reason a link sometimes refuses to take the width you gave it.

| Property               | On a block box | On an inline box                 |
|------------------------|----------------|----------------------------------|
| `width`, `height`      | Applied        | Ignored                          |
| Top and bottom margin  | Applied        | Ignored                          |
| Top and bottom padding | Pushes neighbors away | Painted, but pushes nothing |
| Left and right spacing | Applied        | Applied                          |

Every element has a `display` value that decides which kind of box it makes, and you can change it. A link can become a block, a list item can sit in a line. The HTML stays the same; only the box changes.

| `display`      | The box                                              |
|----------------|------------------------------------------------------|
| `block`        | New line, full width, every size respected           |
| `inline`       | In the line, sizes ignored                           |
| `inline-block` | In the line, and every size respected                |
| `none`         | No box at all; the element is not on the page        |

`display: none` removes an element completely: it is not drawn, it leaves no gap, and screen readers skip it. A different property, `visibility: hidden`, only makes the element invisible and keeps its empty space.

| Declaration          | Drawn | Keeps its space |
|----------------------|-------|-----------------|
| `display: none`      | No    | No              |
| `visibility: hidden` | No    | Yes             |

One more property moves a box out of this flow. `float` pushes an element to the left or right edge of its parent, and the text that follows wraps around it. Whole page layouts were once built with floats. Today that work belongs to flexbox and grid, and float keeps the one job it was designed for.

| Job                            | Tool today          |
|--------------------------------|---------------------|
| Text wrapping around a picture | `float`             |
| A row of links or cards        | Flexbox             |
| A page with columns and rows   | Grid                |

## Code

This is the top of the Harbor Books home page: a heading, a navigation with three links, a notice, and a line of opening hours. The stylesheet colors each kind of box so the flow becomes visible.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Books</title>
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <h1>Harbor Books</h1>
    <nav>
      <a href="index.html">Home</a>
      <a href="catalog.html">Catalog</a>
      <a href="contact.html">Contact</a>
    </nav>
    <p class="notice">Closed this Monday for stocktaking.</p>
    <p>Open every day, <strong>9 to 6</strong>, at <a href="contact.html">12 Quay Street</a>.</p>
  </body>
</html>
```

**What the code does**

- **Lines 1-6**: A page that links one stylesheet.
- **Line 8**: A heading, which is a block element.
- **Lines 9-13**: A nav element, also a block, with three links inside. Links are inline elements.
- **Line 14**: A paragraph with the class notice.
- **Line 15**: A second paragraph that contains two more inline elements: a strong and a link.

```css
/* styles.css */
body {
  font-family: system-ui, sans-serif;
  font-size: 1.25rem;
}

h1, nav, p {
  background-color: #dcd9f2;
}

a, strong {
  background-color: #ffd866;
}
```

**What the code does**

- **Lines 1-4**: A readable font and size for the whole page.
- **Lines 6-8**: The four block elements get a pale purple background.
- **Lines 10-12**: The inline elements, the links and the strong, get a yellow one.

No layout rule was written, and the page is already arranged. The purple blocks each fill a whole row. The yellow inline boxes are only as wide as their words and share a line.

![Normal flow made visible, with blocks in purple and inline boxes in yellow.](figures/fig-03.jpg)

*Normal flow made visible, with blocks in purple and inline boxes in yellow.*

Now the navigation links are styled as buttons, with a width, padding, and a dark background. They are still inline boxes.

```css
/* styles.css */
body {
  font-family: system-ui, sans-serif;
  font-size: 1.25rem;
}

h1, nav, p {
  background-color: #dcd9f2;
}

a, strong {
  background-color: #ffd866;
}

nav a {
  width: 150px;
  padding: 14px 16px;
  background-color: #483d8b;
  color: white;
  text-align: center;
}
```

**What the code does**

- **Lines 14-20**: A new rule for the links inside the nav. It asks for a width of 150 pixels, padding of 14 pixels above and below and 16 at the sides, a dark fill, white text, and centered text.

The width was ignored: each link is as wide as its word plus the side padding. The top and bottom padding was painted, but the purple nav did not grow, so the dark boxes stick out of it.

![Inline links ignore the width, and their padding spills out of the nav.](figures/fig-04.jpg)

*Inline links ignore the width, and their padding spills out of the nav.*

One declaration is added to the same rule: `display: inline-block`.

```css
/* styles.css */
body {
  font-family: system-ui, sans-serif;
  font-size: 1.25rem;
}

h1, nav, p {
  background-color: #dcd9f2;
}

a, strong {
  background-color: #ffd866;
}

nav a {
  display: inline-block;
  width: 150px;
  padding: 14px 16px;
  background-color: #483d8b;
  color: white;
  text-align: center;
}
```

**What the code does**

- **Line 15**: The links stay in one line, but each is now a box with real dimensions.
- **Lines 16-17**: So the width is respected, and the padding takes up space.
- **Line 20**: Centering now has something to do, because each box is wider than its word.

All three links are the same width with their words centered, and the nav grew tall enough to hold them. Nothing overlaps anymore.

![The same links as inline-block boxes.](figures/fig-05.jpg)

*The same links as inline-block boxes.*

The notice is out of date, so one more rule takes it off the page without touching the HTML.

```css
/* styles.css */
body {
  font-family: system-ui, sans-serif;
  font-size: 1.25rem;
}

h1, nav, p {
  background-color: #dcd9f2;
}

a, strong {
  background-color: #ffd866;
}

nav a {
  display: inline-block;
  width: 150px;
  padding: 14px 16px;
  background-color: #483d8b;
  color: white;
  text-align: center;
}

.notice {
  display: none;
}
```

**What the code does**

- **Lines 23-25**: The paragraph with the class notice makes no box at all. It is still in the HTML file.

The notice is gone and it left no gap. The opening hours moved up to take its place, as if the paragraph had never been written.

![With display none, the notice takes no space.](figures/fig-06.jpg)

*With display none, the notice takes no space.*

For float, this is a second page: a book cover followed by a title and two paragraphs.

```html
<!-- book.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Dune - Harbor Books</title>
    <link rel="stylesheet" href="book.css">
  </head>
  <body>
    <img class="cover" src="images/dune.jpg" alt="Cover of Dune" width="120" height="180">
    <h1>Dune</h1>
    <p>A desert planet holds the most valuable substance in the universe, and one family is sent to rule it. What starts as a political assignment turns into a fight for survival among the people who call the desert home.</p>
    <p>Our paperback has a new cover and a map of the planet. Ask at the counter for the sequels.</p>
  </body>
</html>
```

**What the code does**

- **Lines 1-6**: A page with its own stylesheet, book.css.
- **Line 8**: The cover image comes first. An image is an inline element.
- **Lines 9-11**: Then a heading and two paragraphs, all blocks.

```css
/* book.css */
body {
  font-family: system-ui, sans-serif;
  font-size: 1.25rem;
}
```

In normal flow the image sits in a line of its own, and the heading and paragraphs stack under it. The space to the right of the cover is wasted.

![In normal flow the cover is on top and the text underneath.](figures/fig-07.jpg)

*In normal flow the cover is on top and the text underneath.*

Two declarations on the cover change that: `float: left`, and a margin to keep the text from touching it.

```css
/* book.css */
body {
  font-family: system-ui, sans-serif;
  font-size: 1.25rem;
}

.cover {
  float: left;
  margin-right: 20px;
}
```

**What the code does**

- **Lines 6-9**: The cover moves to the left edge and leaves the flow. The heading and paragraphs move up beside it, and their lines are shortened to make room. The margin keeps a gap between the picture and the text.

The title and the text now run beside the cover. Below the picture, the lines go back to the full width.

![With float, the text wraps around the cover.](figures/fig-08.jpg)

*With float, the text wraps around the cover.*

## Try it yourself

In the navigation stylesheet, change `display: inline-block` to `display: block` and look at the links. Then remove the `width` line and look again. Explain to yourself, in terms of block boxes, why the links became as wide as the page.

## Common mistakes

- Setting `width`, `height`, or a top margin on a link or a `span` and wondering why nothing changes. The element is inline. Give it `display: inline-block` or `display: block` first.
- Using `display: none` to hide something that screen reader users still need, such as a label. It is removed for everyone, not only for the eyes.
- Building columns with `float`. It works, with a lot of extra care, and flexbox and grid do the same job in two lines.

## What's next

- Normal flow is the browser's default layout: block boxes stack from top to bottom, and inline boxes run along a line like words.
- Inline boxes ignore width, height, and vertical margin; `inline-block` keeps them in the line and makes those sizes work.
- `display: none` removes an element with its space, and `float` is for wrapping text around a picture.

Normal flow never lets two boxes overlap. Sometimes you want exactly that: a badge on the corner of a card, or a header that stays on screen while the page scrolls. The next lesson takes elements out of the flow on purpose.

---

The code from this lesson is in this folder: [`book.css`](book.css), [`book.html`](book.html), [`index.html`](index.html), [`styles.css`](styles.css).

← [Typography and web fonts](../../3-css/34-typography-and-web-fonts) · [Contents](../../README.md) · [Positioning](../../3-css/36-positioning) →
