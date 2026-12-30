# Grid in practice

Lesson 40 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/40-grid-in-practice)

[![Watch the video: Grid in practice](figures/video.jpg)](https://www.youtube.com/watch?v=4XDfZQy6Muo)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=4XDfZQy6Muo)** · 14 min · available from 29 January 2027, 12:00 UTC

> In this lesson you'll build whole-page layouts with named areas, responsive tracks that need no media query, and subgrid.

## What you'll learn

- Draw a whole-page layout with `grid-template-areas` and named items
- Rearrange that layout by editing the template, without touching the HTML
- Let the browser choose the number of columns with `auto-fit` and `minmax()`
- Line up the parts of neighboring cards with `subgrid`

## Concept

Line numbers work for a few boxes, but a page layout written as `1 / 3` and `2 / 4` is hard to read a month later. Grid offers a second way: give each region a name, then draw the layout as rows of names. It reads like a floor plan with the rooms labeled.

| Row of the template | Left column | Right column |
|---------------------|-------------|--------------|
| `"header header"`   | header      | header       |
| `"sidebar main"`    | sidebar     | main         |
| `"footer footer"`   | footer      | footer       |

Named areas take two steps. Each item gets a name with `grid-area`. The container then arranges those names in `grid-template-areas`, one quoted string per row and one word per column. A name repeated across cells makes one large area.

```mermaid
flowchart LR
  A[Name each item with grid-area] --> B[Draw the names in grid-template-areas]
  B --> C([To rearrange, edit only the drawing])
```

*The names stay on the items. The drawing lives on the container.*

A fixed number of columns has a problem: three columns that look right on a laptop are far too narrow on a phone. Two functions fix this together. `minmax(160px, 1fr)` gives a track a smallest and a largest size, and `repeat(auto-fit, ...)` creates as many of those tracks as the container can hold.

```mermaid
flowchart TD
  A[Container width changes] --> B{How many 160px columns fit?}
  B --> C[Create that many columns]
  C --> D([Stretch them equally to fill the row])
```

*The browser redoes this count every time the width changes.*

The last tool solves an alignment problem. A card in a grid is a grid item, but the parts inside the card are not, so a long title in one card pushes its price lower than the price next door. With `subgrid`, a card borrows the row tracks of the parent grid for its own children.

| Question                     | Without subgrid        | With subgrid            |
|------------------------------|------------------------|-------------------------|
| Whose rows do card parts use | The card's own         | The parent grid's       |
| Titles of different lengths  | Push later parts down  | Make the whole row taller |
| Prices across a row          | At different heights   | On one line             |

## Code

This page has the four regions most sites have: a header, a navigation sidebar, the main content, and a footer. They are direct children of the `body`, which carries the class `page`.

```html
<!-- page.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Harbor Books</title>
    <link rel="stylesheet" href="page.css">
    <link rel="stylesheet" href="layout.css">
  </head>
  <body class="page">
    <header>Harbor Books</header>
    <nav>
      <a href="page.html">Home</a>
      <a href="page.html">Catalog</a>
      <a href="page.html">Contact</a>
    </nav>
    <main>
      <h1>Independent bookshop by the water.</h1>
      <p>Open every day, 9 to 6.</p>
    </main>
    <footer>12 Quay Street</footer>
  </body>
</html>
```

**What the code does**

- **Lines 1-9**: The head, with one stylesheet for colors and names and one for the layout.
- **Line 10**: The body is the parent of everything, so it will be the grid container.
- **Line 11**: The header, first child.
- **Lines 12-16**: The nav with three links, second child.
- **Lines 17-20**: The main content, third child.
- **Line 21**: The footer, fourth child.

The first stylesheet colors each region so you can see its edges, and gives each one a name with `grid-area`. A name is any word you choose; it does not have to match the tag.

```css
/* page.css */
body { font-family: system-ui, sans-serif; margin: 0; }
header, nav, main, footer { padding: 12px 16px; }
h1 { margin: 0; font-size: 1.4rem; }
nav a { display: block; padding: 4px 0; }

header { grid-area: header; background: darkslateblue; color: white; }
nav    { grid-area: sidebar; background: #ece9fb; }
main   { grid-area: main; }
footer { grid-area: footer; background: #d9d4f0; }
```

**What the code does**

- **Lines 1-4**: Font, padding for every region, a smaller heading, and links stacked one per line.
- **Line 6**: The header element is named header and painted in the brand color.
- **Line 7**: The nav element is named sidebar.
- **Lines 8-9**: Main and footer get their names too.

Now the drawing. The container defines two columns and three rows, then lays the names out in `grid-template-areas`.

```css
/* layout.css */
.page {
  display: grid;
  grid-template-columns: 180px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header  header"
    "sidebar main"
    "footer  footer";
  min-height: 100vh;
}
```

**What the code does**

- **Lines 1-2**: The body becomes a grid container.
- **Line 3**: Two columns: 180 pixels for the sidebar, the rest for the content.
- **Line 4**: Three rows. Auto means as tall as the content; the middle row takes all the height that is left.
- **Lines 5-8**: The drawing. Header fills both cells of row one, sidebar and main share row two, footer fills row three.
- **Line 9**: The page is at least as tall as the window, so the footer sits at the bottom.

The picture in the CSS and the picture in the browser match: a header across the top, a sidebar at the left, the content beside it, and the footer across the bottom.

![The layout drawn in grid-template-areas.](figures/fig-03.jpg)

*The layout drawn in grid-template-areas.*

On a narrow screen a sidebar wastes space. To stack the regions, only the container rule changes: one column, four rows, four names in a single file.

```css
/* layout.css */
.page {
  display: grid;
  grid-template-columns: 1fr;
  grid-template-rows: auto auto 1fr auto;
  grid-template-areas:
    "header"
    "sidebar"
    "main"
    "footer";
  min-height: 100vh;
}
```

**What the code does**

- **Lines 1-3**: Still a grid, now with a single column.
- **Line 4**: Four rows, and the main content gets the spare height.
- **Lines 5-9**: The drawing has one name per row, top to bottom.
- **Line 10**: The same minimum height as before.

The same HTML in a phone-sized window. The next lesson shows how to make the browser switch between these two drawings by itself.

![The stacked version of the same page.](figures/fig-04.jpg)

*The stacked version of the same page.*

The second page is the bookshop catalog. Each book is an `article` with four parts: cover, title, author, and price.

```html
<!-- catalog.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Catalog - Harbor Books</title>
    <link rel="stylesheet" href="cards.css">
    <link rel="stylesheet" href="grid.css">
  </head>
  <body>
    <main class="books">
      <article class="book">
        <img src="images/dune.jpg" alt="Cover of Dune" width="60" height="90">
        <h2>Dune</h2>
        <p>Frank Herbert</p>
        <p class="price">$12.99</p>
      </article>
      <article class="book">
        <img src="images/war-and-peace.jpg" alt="Cover of War and Peace" width="60" height="90">
        <h2>War and Peace</h2>
        <p>Leo Tolstoy</p>
        <p class="price">$14.50</p>
      </article>
      <article class="book">
        <img src="images/pride-and-prejudice.jpg" alt="Cover of Pride and Prejudice" width="60" height="90">
        <h2>Pride and Prejudice</h2>
        <p>Jane Austen</p>
        <p class="price">$9.99</p>
      </article>
      <article class="book">
        <img src="images/moby-dick.jpg" alt="Cover of Moby-Dick" width="60" height="90">
        <h2>Moby-Dick</h2>
        <p>Herman Melville</p>
        <p class="price">$11.25</p>
      </article>
      <article class="book">
        <img src="images/frankenstein.jpg" alt="Cover of Frankenstein" width="60" height="90">
        <h2>Frankenstein</h2>
        <p>Mary Shelley</p>
        <p class="price">$8.75</p>
      </article>
      <article class="book">
        <img src="images/the-odyssey.jpg" alt="Cover of The Odyssey" width="60" height="90">
        <h2>The Odyssey</h2>
        <p>Homer</p>
        <p class="price">$10.00</p>
      </article>
    </main>
  </body>
</html>
```

**What the code does**

- **Lines 1-9**: The head, again with one stylesheet for looks and one for layout.
- **Line 11**: The parent with the class books.
- **Lines 12-17**: One book: a cover image, a title, the author, and a price with its own class.
- **Lines 18-47**: Five more books built the same way.

The look of a card is ordinary CSS from earlier lessons.

```css
/* cards.css */
body { font-family: system-ui, sans-serif; margin: 12px; }
.book {
  padding: 12px;
  border: 1px solid #d9d4f0;
  border-radius: 8px;
}
.book h2 { margin: 6px 0 0; font-size: 1.1rem; }
.book p { margin: 2px 0 0; }
.price { font-weight: bold; color: darkslateblue; }
```

**What the code does**

- **Line 1**: Page font and margin.
- **Lines 2-6**: Each card has padding, a thin border, and rounded corners.
- **Lines 7-9**: Tight margins for the text, and a bold price in the brand color.

Start with the grid from the previous lesson: always three equal columns.

```css
/* grid.css */
.books {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
```

**What the code does**

- **Lines 1-2**: The parent is a grid container.
- **Line 3**: Three equal columns, whatever the width of the window.
- **Line 4**: Twelve pixels between cards.

Three columns suit the wide window, though the cards are wider than they need to be. In the phone window the same three columns are so narrow that titles break into three lines.

![A fixed three columns in a phone window and a desktop window.](figures/fig-05.jpg)

*A fixed three columns in a phone window and a desktop window.*

Change one value. Instead of the number 3, write `auto-fit`, and instead of `1fr`, write `minmax(160px, 1fr)`.

```css
/* grid.css */
.books {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
}
```

**What the code does**

- **Lines 1-2**: The same grid container.
- **Line 3**: Repeat as many columns as fit. Each is at least 160 pixels wide and may grow to an equal share of the row.
- **Line 4**: The same gap.

The phone window now has two comfortable columns and the desktop window has five, with the sixth book starting a second row. There is no rule about screen sizes anywhere; the browser counts how many 160 pixel columns fit.

![The same page with auto-fit and minmax.](figures/fig-06.jpg)

*The same page with auto-fit and minmax.*

Look closer at the phone layout. Pride and Prejudice needs two lines for its title, so its author and price sit lower than the ones in the card beside it.

![Two columns. The second row of cards is out of step.](figures/fig-07.jpg)

*Two columns. The second row of cards is out of step.*

To fix it, each card becomes a grid of its own that spans four rows of the parent and takes its row sizes from the parent with `subgrid`.

```css
/* grid.css */
.books {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
}
.book {
  display: grid;
  grid-row: span 4;
  grid-template-rows: subgrid;
  row-gap: 0;
}
```

**What the code does**

- **Lines 1-5**: The parent grid is unchanged.
- **Lines 6-7**: Each card is also a grid container, for its four children.
- **Line 8**: A card covers four rows of the parent: one each for cover, title, author, and price.
- **Line 9**: Subgrid: do not create new rows, use the parent's four.
- **Line 10**: Inside a card the rows touch; the 12 pixel gap stays between cards.

Every title row is now as tall as the tallest title in it. The authors share one line and so do the prices, in every row of cards.

![With subgrid the authors and prices line up.](figures/fig-08.jpg)

*With subgrid the authors and prices line up.*

## Try it yourself

Take the page layout from this lesson and add a fifth region, an `aside` named `ads`, to the right of the main content. You will need a third column and a new word in the middle row of the template. Then write the stacked version with five rows.

## Common mistakes

- Drawing an area that is not a rectangle. A name may fill a rectangle of cells only; an L shape makes the whole template invalid and the browser ignores it.
- Leaving a row of the template with the wrong number of words. Every string needs one word per column. Use a dot for a cell that should stay empty.
- Forgetting `grid-row: span 4` with subgrid. A card that covers one row has only one row to borrow, so its parts pile up in a single track.

## What's next

- `grid-template-areas` draws a layout with names, and rearranging it means editing only that drawing.
- `repeat(auto-fit, minmax(160px, 1fr))` gives as many columns as fit, with no screen sizes written anywhere.
- `subgrid` lets a card use the parent's rows, so parts of neighboring cards line up.

You wrote two drawings for the page layout, one wide and one stacked, but only one can be in the file at a time. The next lesson is about responsive design: styles that start from the phone and change at the widths you choose.

---

The code from this lesson is in this folder: [`cards.css`](cards.css), [`catalog.html`](catalog.html), [`grid.css`](grid.css), [`layout.css`](layout.css), [`page.css`](page.css), [`page.html`](page.html).

← [Grid: the basics](../../3-css/39-grid-basics) · [Contents](../../README.md) · [Responsive design](../../3-css/41-responsive-design) →
