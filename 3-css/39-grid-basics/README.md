# Grid: the basics

Lesson 39 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/39-grid-basics)

[![Watch the video: Grid: the basics](figures/video.jpg)](https://www.youtube.com/watch?v=51MOuJhrpuI)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=51MOuJhrpuI)** · 13 min · available from 29 January 2027, 00:00 UTC

> In this lesson you'll define rows and columns with CSS grid and place items into them.

## What you'll learn

- Turn an element into a grid container with `display: grid`
- Define columns and rows with `grid-template-columns` and `grid-template-rows`
- Share space between columns with the `fr` unit and `repeat()`
- Place an item across several columns or rows using line numbers and `span`
- Lay out a catalog of book cards in aligned columns

## Concept

Flexbox arranges items along one line. CSS grid arranges them in rows and columns at the same time, like the cells of a spreadsheet. The big difference is who is in charge. In flexbox each item's content decides its size. In a grid you draw the columns first, and the items fit into them.

| Question            | Flexbox                 | Grid                        |
|---------------------|-------------------------|-----------------------------|
| How many directions | One: a row or a column  | Two: rows and columns       |
| Who sets the sizes  | Mostly the items        | The container's columns     |
| Lines stay aligned  | No, each line is separate | Yes, every row shares the columns |

A grid has its own vocabulary. A column or a row is called a track. The space where a column and a row cross is a cell. The edges of the tracks are grid lines, and they are numbered starting from 1, so three columns have four lines. You will use those numbers to say where an item starts and ends.

```mermaid
flowchart LR
  A((1)) --- B[Column 1]
  B --- C((2))
  C --- D[Column 2]
  D --- E((3))
  E --- F[Column 3]
  F --- G((4))
```

*Three column tracks sit between four numbered lines.*

Track sizes can be fixed lengths, but the most useful unit is new: `fr`, short for fraction. One `fr` is one share of the space left over after fixed tracks and gaps are subtracted. It is the same idea as `flex-grow`, written on the container.

| `grid-template-columns` | Result                                   |
|-------------------------|------------------------------------------|
| `150px 150px 150px`     | Three fixed columns                      |
| `1fr 1fr 1fr`           | Three equal columns that fill the width  |
| `200px 1fr`             | A fixed sidebar and a flexible rest      |
| `repeat(3, 1fr)`        | Short way to write three equal columns   |

You do not have to position every item. By default each item takes the next free cell, left to right and then down to a new row, like text filling a page. This is called auto-placement. You only give a position to the few items that should break the pattern.

```mermaid
flowchart TD
  A[Next item] --> B{Does it have a position?}
  B -- yes --> C[It goes between its line numbers]
  B -- no --> D[It takes the next free cell]
  D --> E([Row full: a new row is added])
```

*Auto-placement fills the grid for you.*

## Code

The test page has one parent with the class `grid` and six numbered children. Two of them carry a class name that the last experiment will use.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Grid basics</title>
    <link rel="stylesheet" href="boxes.css">
    <link rel="stylesheet" href="grid.css">
  </head>
  <body>
    <div class="grid">
      <div class="banner">1</div>
      <div class="tall">2</div>
      <div>3</div>
      <div>4</div>
      <div>5</div>
      <div>6</div>
    </div>
  </body>
</html>
```

**What the code does**

- **Lines 1-6**: The standard head with the viewport line.
- **Lines 7-8**: One stylesheet for the look of the boxes, and one for the grid rules, which is not written yet.
- **Line 11**: The parent. This will become the grid container.
- **Lines 12-17**: Six children. The first is also called banner and the second tall; those names matter only at the end.

As in the flexbox lessons, the first stylesheet only makes things visible: a pale parent with a dashed outline and dark numbered boxes.

```css
/* boxes.css */
body { font-family: system-ui, sans-serif; margin: 16px; }
.grid {
  background: #ece9fb;
  border: 2px dashed #5b4bc4;
  padding: 8px;
}
.grid div {
  background: #5b4bc4;
  color: white;
  font-weight: bold;
  padding: 10px 18px;
  border: 2px solid white;
}
```

**What the code does**

- **Line 1**: Page font and margin.
- **Lines 2-6**: The parent is pale purple with a dashed border, so empty grid space shows.
- **Lines 7-13**: Each child is a dark purple box with a white edge.

With no grid rules yet, the six boxes are ordinary blocks in normal flow.

![Six blocks, stacked, before any grid rule.](figures/fig-03.jpg)

*Six blocks, stacked, before any grid rule.*

Two declarations make a grid. `display: grid` turns the parent into a grid container, and `grid-template-columns` lists the width of each column, one value per column.

```css
/* grid.css */
.grid {
  display: grid;
  grid-template-columns: 150px 150px 150px;
}
```

Three values, so three columns of 150 pixels. The six boxes filled them in order, and a second row appeared when the first was full. The pale strip on the right is width the fixed columns do not use.

![Three fixed columns of 150 pixels.](figures/fig-04.jpg)

*Three fixed columns of 150 pixels.*

Now swap the pixels for `fr` units and add a `gap`, which works in a grid the way it does in flexbox.

```css
/* grid.css */
.grid {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  gap: 12px;
}
```

**What the code does**

- **Lines 1-2**: Still a grid container.
- **Line 3**: Three columns again, sized in shares: one, two, one.
- **Line 4**: Twelve pixels between columns and between rows.

The columns now fill the whole width. The middle one has two shares and is twice as wide as each of the others, and boxes 2 and 5 line up exactly because they sit in the same column track.

![Columns of one, two, and one fractions with a gap.](figures/fig-05.jpg)

*Columns of one, two, and one fractions with a gap.*

Rows can be sized too. Here `repeat(3, 1fr)` writes three equal columns, and `grid-template-rows` makes the first row 60 pixels tall and the second 120.

```css
/* grid.css */
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: 60px 120px;
  gap: 12px;
}
```

**What the code does**

- **Lines 1-2**: The parent is a grid container.
- **Line 3**: Repeat, three times, one fraction: three equal columns.
- **Line 4**: Two row sizes, one for each row.
- **Line 5**: Twelve pixels between tracks in both directions.

Every box stretches to fill its cell, so the first row of boxes is short and the second row is tall. If you leave the row sizes out, each row is as tall as its tallest item.

![Three equal columns, a 60 pixel row and a 120 pixel row.](figures/fig-06.jpg)

*Three equal columns, a 60 pixel row and a 120 pixel row.*

The last experiment places two items by hand. `grid-column` and `grid-row` take a start line and an end line with a slash between them.

```css
/* grid.css */
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.banner { grid-column: 1 / 4; }
.tall { grid-row: 2 / 4; }
```

**What the code does**

- **Lines 1-5**: The same three equal columns, with rows left to size themselves.
- **Line 6**: The banner box runs from column line 1 to column line 4, which is all three columns.
- **Line 7**: The tall box runs from row line 2 to row line 4, which is two rows.

Box 1 now spans the full first row. Box 2 covers two rows in the first column. Boxes 3 to 6 were not given a position, so auto-placement fitted them into the cells that were left.

![Box 1 spans three columns and box 2 spans two rows.](figures/fig-07.jpg)

*Box 1 spans three columns and box 2 spans two rows.*

A catalog is the classic grid job. This page lists the six Harbor Books titles, each as an `article` with a cover image, a title, and the author.

```html
<!-- catalog.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Catalog - Harbor Books</title>
    <link rel="stylesheet" href="catalog.css">
  </head>
  <body>
    <h1>Catalog</h1>
    <main class="books">
      <article class="book">
        <img src="images/dune.jpg" alt="Cover of Dune" width="80" height="120">
        <h2>Dune</h2>
        <p>Frank Herbert</p>
      </article>
      <article class="book">
        <img src="images/war-and-peace.jpg" alt="Cover of War and Peace" width="80" height="120">
        <h2>War and Peace</h2>
        <p>Leo Tolstoy</p>
      </article>
      <article class="book">
        <img src="images/pride-and-prejudice.jpg" alt="Cover of Pride and Prejudice" width="80" height="120">
        <h2>Pride and Prejudice</h2>
        <p>Jane Austen</p>
      </article>
      <article class="book">
        <img src="images/moby-dick.jpg" alt="Cover of Moby-Dick" width="80" height="120">
        <h2>Moby-Dick</h2>
        <p>Herman Melville</p>
      </article>
      <article class="book">
        <img src="images/frankenstein.jpg" alt="Cover of Frankenstein" width="80" height="120">
        <h2>Frankenstein</h2>
        <p>Mary Shelley</p>
      </article>
      <article class="book">
        <img src="images/the-odyssey.jpg" alt="Cover of The Odyssey" width="80" height="120">
        <h2>The Odyssey</h2>
        <p>Homer</p>
      </article>
    </main>
  </body>
</html>
```

**What the code does**

- **Lines 1-8**: The head, with a single stylesheet.
- **Lines 10-11**: A page heading, then the parent with the class books.
- **Lines 12-16**: One book: a small cover image with alt text, the title, and the author.
- **Lines 17-41**: Five more books with exactly the same structure.

The grid is the same three lines as before. The rest of the stylesheet gives each card a border and tidies the text.

```css
/* catalog.css */
body { font-family: system-ui, sans-serif; margin: 16px; }
h1 { margin: 0 0 12px; color: darkslateblue; }
.books {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.book {
  padding: 12px;
  border: 1px solid #d9d4f0;
  border-radius: 8px;
  text-align: center;
}
.book h2 { margin: 6px 0 0; font-size: 1rem; }
.book p { margin: 2px 0 0; color: #555; }
```

**What the code does**

- **Lines 1-2**: Page font, and the heading in the shop's brand color.
- **Lines 3-7**: The grid: three equal columns and a gap. The six cards place themselves.
- **Lines 8-13**: Each card gets padding, a thin border, rounded corners, and centered content.
- **Lines 14-15**: Small margins and sizes for the title and the author.

Six cards, three columns, two rows. Every card in a column has the same width and every card in a row has the same height, with no size written on any card.

![The catalog as a three column grid.](figures/fig-08.jpg)

*The catalog as a three column grid.*

## Try it yourself

Take the test page and change the grid to four equal columns. Make box 1 span the first two columns and box 6 span the last two, using line numbers. Before you reload, sketch on paper where all six boxes will land, then compare.

## Common mistakes

- Counting columns instead of lines. `grid-column: 1 / 3` covers two columns, not three, because the item stops at line 3. Three columns have four lines.
- Mixing up `fr` and percent. Three columns of `33%` plus gaps add up to more than the container and overflow. `fr` shares what is left after the gaps, so it always fits.
- Putting `grid-template-columns` on an item. Track sizes belong to the container; `grid-column` and `grid-row` belong to the items.

## What's next

- `display: grid` with `grid-template-columns` creates column tracks; items fill the cells in order.
- `fr` shares out the leftover space, and `repeat(3, 1fr)` writes three equal columns.
- `grid-column` and `grid-row` place an item between numbered lines; everything else is auto-placed.

Line numbers work, but they are hard to read in a large layout, and a fixed three columns is too many for a phone. The next lesson names the areas of a page, lets the browser decide how many columns fit, and lines up the insides of cards with subgrid.

---

The code from this lesson is in this folder: [`boxes.css`](boxes.css), [`catalog.css`](catalog.css), [`catalog.html`](catalog.html), [`grid.css`](grid.css), [`index.html`](index.html).

← [Flexbox in practice](../../3-css/38-flexbox-in-practice) · [Contents](../../README.md) · [Grid in practice](../../3-css/40-grid-in-practice) →
