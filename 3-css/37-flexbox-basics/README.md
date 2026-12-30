# Flexbox: the basics

Lesson 37 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/37-flexbox-basics)

[![Watch the video: Flexbox: the basics](figures/video.jpg)](https://www.youtube.com/watch?v=cmy7YlSjulw)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=cmy7YlSjulw)** · 14 min · available from 28 January 2027, 00:00 UTC

> In this lesson you'll line items up in a row or a column, space them, and center anything with flexbox.

## What you'll learn

- Turn an element into a flex container with `display: flex`
- Tell the main axis from the cross axis and switch them with `flex-direction`
- Space items along the main axis with `justify-content`
- Line items up on the cross axis with `align-items`
- Put space between items with `gap` and center anything in its box

## Concept

In normal flow, block elements stack from top to bottom, one per line. That suits an article, but most of a page is things sitting side by side: links in a menu, a logo next to a button, a row of cards. Flexbox is the layout tool for that job. It arranges items along one line, a row or a column, like books on a shelf.

| Layout tool | Arranges items                  | Typical use              |
|-------------|---------------------------------|--------------------------|
| Normal flow | Top to bottom, one per line     | Articles, plain text     |
| Flexbox     | Along one line, row or column   | Menus, toolbars, card rows |
| Grid        | In rows and columns together    | Whole page layouts       |

Flexbox always involves two roles. The element you set `display: flex` on is the flex container. Its direct children become flex items, and only they are laid out by flexbox. Anything deeper inside an item is laid out the usual way.

```mermaid
flowchart TD
  A[Flex container: the parent] --> B[Flex item]
  A --> C[Flex item]
  A --> D[Flex item]
  D --> E([Text inside: not a flex item])
```

*You style the parent. Its direct children line up.*

A flex container has two directions, called axes. The main axis is the line the items are placed along. The cross axis runs at a right angle to it. The property `flex-direction` picks the main axis, and the cross axis follows.

| `flex-direction` | Main axis runs | Cross axis runs |
|------------------|----------------|-----------------|
| `row` (default)  | Left to right  | Top to bottom   |
| `column`         | Top to bottom  | Left to right   |

Almost everything else in flexbox answers one question: where do the items go on each axis? One property handles the main axis, one handles the cross axis, and a third sets the space between items.

```mermaid
flowchart LR
  A[Main axis] --> B([justify-content])
  C[Cross axis] --> D([align-items])
  E[Space between items] --> F([gap])
```

*Three properties, three jobs. All three go on the container.*

## Code

This page is the test bench for the lesson: one `div` with the class `row`, holding three numbered boxes. A `div` is a plain container with no meaning of its own, which makes it the usual choice for layout wrappers.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Flexbox basics</title>
    <link rel="stylesheet" href="boxes.css">
    <link rel="stylesheet" href="layout.css">
  </head>
  <body>
    <div class="row">
      <div>1</div>
      <div>2</div>
      <div>3</div>
    </div>
  </body>
</html>
```

**What the code does**

- **Lines 1-6**: The usual start of a page, including the viewport line that every page in this course carries.
- **Lines 7-8**: Two stylesheets. The first one paints the boxes, the second one will hold the layout rules.
- **Lines 11-15**: The parent with the class row, and its three children. These four elements are the whole lesson.

The first stylesheet only makes things visible. The parent gets a pale background and a dashed border, so you can see where it begins and ends. Each child gets a solid color and some padding.

```css
/* boxes.css */
body {
  font-family: system-ui, sans-serif;
  margin: 16px;
}
.row {
  background: #ece9fb;
  border: 2px dashed #5b4bc4;
  padding: 8px;
}
.row div {
  background: #5b4bc4;
  color: white;
  font-weight: bold;
  padding: 10px 18px;
  border: 2px solid white;
}
```

**What the code does**

- **Lines 1-4**: A readable font and a little room around the page.
- **Lines 5-9**: The parent: pale purple with a dashed outline. Empty space inside it will show up as pale purple.
- **Lines 10-16**: Every div inside the row: a dark purple box with white text and a white edge, so neighbors stay distinct.

The layout stylesheet starts with no rules at all, so the first screenshot shows normal flow.

```css
/* layout.css */
/* no layout rules yet */
```

Without flexbox, each box is a block. It takes the full width of the parent and the next one starts on a new line.

![Normal flow. Three blocks, stacked.](figures/fig-03.jpg)

*Normal flow. Three blocks, stacked.*

Now the one line that changes everything. Setting `display: flex` on the parent makes it a flex container.

```css
/* layout.css */
.row {
  display: flex;
}
```

The three boxes now sit in a row, starting at the left. Each one is only as wide as its content, and the pale area on the right is free space nobody is using.

![The same page with display flex on the parent.](figures/fig-04.jpg)

*The same page with display flex on the parent.*

The boxes touch each other. The `gap` property puts a fixed space between neighboring items, and only between them, never before the first or after the last.

```css
/* layout.css */
.row {
  display: flex;
  gap: 12px;
}
```

Twelve pixels now separate box 1 from box 2 and box 2 from box 3. The edges of the container are untouched.

![A gap of twelve pixels between items.](figures/fig-05.jpg)

*A gap of twelve pixels between items.*

Next, the free space on the main axis. This page repeats the same row six times, and each row gets a second class naming one value of `justify-content`.

```html
<!-- justify.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>justify-content</title>
    <link rel="stylesheet" href="boxes.css">
    <link rel="stylesheet" href="justify.css">
  </head>
  <body>
    <p>flex-start</p>
    <div class="row start"><div>1</div><div>2</div><div>3</div></div>
    <p>center</p>
    <div class="row center"><div>1</div><div>2</div><div>3</div></div>
    <p>flex-end</p>
    <div class="row end"><div>1</div><div>2</div><div>3</div></div>
    <p>space-between</p>
    <div class="row between"><div>1</div><div>2</div><div>3</div></div>
    <p>space-around</p>
    <div class="row around"><div>1</div><div>2</div><div>3</div></div>
    <p>space-evenly</p>
    <div class="row evenly"><div>1</div><div>2</div><div>3</div></div>
  </body>
</html>
```

**What the code does**

- **Lines 1-9**: The same head as before, with a stylesheet of its own for this page.
- **Lines 11-12**: A label, then a row with two classes: row for the shared look, start for the value being tested.
- **Lines 13-22**: Five more label and row pairs, one for each remaining value.

Every row is a flex container. Then each extra class sets one value of `justify-content`, the property that decides where free space goes along the main axis.

```css
/* justify.css */
.row { display: flex; }
p { margin: 8px 0 2px; font-family: monospace; }

.start   { justify-content: flex-start; }
.center  { justify-content: center; }
.end     { justify-content: flex-end; }
.between { justify-content: space-between; }
.around  { justify-content: space-around; }
.evenly  { justify-content: space-evenly; }
```

**What the code does**

- **Lines 1-2**: All six rows become flex containers, and the labels get a code-style font and tight margins.
- **Lines 4-6**: Three values that keep the items together: packed at the start, in the middle, or at the end.
- **Lines 7-9**: Three values that spread the items out and share the free space between them in different ways.

Read the rows from top to bottom. The first three move the group as a block. The last three split the free space: only between the items, around each item, or in perfectly equal slices.

![Six values of justify-content on the same three boxes.](figures/fig-06.jpg)

*Six values of justify-content on the same three boxes.*

The cross axis works the same way, with `align-items`. To see it, the container needs spare height, so each row here is 80 pixels tall.

```html
<!-- align.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>align-items</title>
    <link rel="stylesheet" href="boxes.css">
    <link rel="stylesheet" href="align.css">
  </head>
  <body>
    <p>stretch</p>
    <div class="row"><div>1</div><div>2</div><div>3</div></div>
    <p>flex-start</p>
    <div class="row start"><div>1</div><div>2</div><div>3</div></div>
    <p>center</p>
    <div class="row center"><div>1</div><div>2</div><div>3</div></div>
    <p>flex-end</p>
    <div class="row end"><div>1</div><div>2</div><div>3</div></div>
  </body>
</html>
```

**What the code does**

- **Lines 1-9**: The same head again, pointing at a stylesheet for this page.
- **Lines 11-12**: The first row has no extra class, so it shows the default value, stretch.
- **Lines 13-18**: Three more rows, one each for flex-start, center, and flex-end.

The stylesheet gives every row a fixed height and then sets `align-items` on three of them.

```css
/* align.css */
.row { display: flex; gap: 12px; height: 80px; }
p { margin: 8px 0 2px; font-family: monospace; }

.start  { align-items: flex-start; }
.center { align-items: center; }
.end    { align-items: flex-end; }
```

**What the code does**

- **Line 1**: Each row is a flex container 80 pixels tall, far taller than the boxes need.
- **Line 2**: The same label style as on the previous page.
- **Lines 4-6**: Three values for the cross axis: top, middle, and bottom of the row.

With the default, `stretch`, the boxes grow to fill the height of the row. The other three keep each box at its own height and move it to the top, the middle, or the bottom.

![Four values of align-items in rows that are 80 pixels tall.](figures/fig-07.jpg)

*Four values of align-items in rows that are 80 pixels tall.*

Back on the first page, use both properties at once. The row gets some height, the items spread out along the main axis and sit in the middle of the cross axis.

```css
/* layout.css */
.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 160px;
}
```

**What the code does**

- **Lines 1-2**: The parent is a flex container, a row by default.
- **Line 3**: Main axis, left to right: push the items apart.
- **Line 4**: Cross axis, top to bottom: put them in the middle.
- **Line 5**: A fixed height, so there is vertical space to center in.

Box 1 touches the left edge, box 3 touches the right edge, and all three float halfway down.

![A row. Spread out left to right, centered top to bottom.](figures/fig-08.jpg)

*A row. Spread out left to right, centered top to bottom.*

Add one line, `flex-direction: column`, and the axes swap. Nothing else in the rule changes.

```css
/* layout.css */
.row {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  height: 160px;
}
```

**What the code does**

- **Lines 1-2**: Still a flex container.
- **Line 3**: The main axis now runs from top to bottom.
- **Line 4**: So justify-content spreads the items vertically.
- **Line 5**: And align-items centers them horizontally.
- **Line 6**: The height is unchanged.

The same two properties now do the opposite jobs on screen. The boxes are spread from top to bottom and centered from left to right.

![A column. The main axis now points down.](figures/fig-09.jpg)

*A column. The main axis now points down.*

That leaves the most requested trick in CSS: centering. Set both properties to `center` and the content sits in the exact middle of its container.

```css
/* layout.css */
.row {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  height: 160px;
}
```

**What the code does**

- **Lines 1-2**: A flex container, back to the default row direction.
- **Lines 3-4**: Center on the main axis and center on the cross axis.
- **Lines 5-6**: A gap between the boxes, and the height that gives them room.

The group of boxes is centered in both directions. With a single child, the same three lines center that one element.

![Centered on both axes with three lines of CSS.](figures/fig-10.jpg)

*Centered on both axes with three lines of CSS.*

## Try it yourself

Build a page with a `header` that contains a site name and three links. Make the header a flex container, push the name to the left and the links to the right with one `justify-content` value, and center everything vertically. Then change `flex-direction` to `column` and predict where each piece will go before you reload.

## Common mistakes

- Putting `display: flex` on the items instead of their parent. Nothing moves, because the property changes how an element lays out its children, not the element itself.
- Using `align-items: center` and seeing no change. The container is only as tall as its items, so there is no spare space on the cross axis to center in. Give it a height first.
- Forgetting that the axes swap in a column. After `flex-direction: column`, `justify-content` works vertically and `align-items` works horizontally.

## What's next

- `display: flex` goes on the parent; its direct children line up along the main axis.
- `justify-content` places items on the main axis, `align-items` on the cross axis, and `gap` sets the space between them.
- `flex-direction: column` turns the main axis downward, and both alignment properties turn with it.

So far every item kept the width of its content. The next lesson covers what happens when there is too much or too little room: items that grow, shrink, and wrap onto a new line, used to build a navigation bar and a row of cards.

---

The code from this lesson is in this folder: [`align.css`](align.css), [`align.html`](align.html), [`boxes.css`](boxes.css), [`index.html`](index.html), [`justify.css`](justify.css), [`justify.html`](justify.html), [`layout.css`](layout.css).

← [Positioning](../../3-css/36-positioning) · [Contents](../../README.md) · [Flexbox in practice](../../3-css/38-flexbox-in-practice) →
