# Tables

Lesson 19 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/19-tables)

[![Watch the video: Tables](figures/video.jpg)](https://www.youtube.com/watch?v=AlhCm8EMdqE)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=AlhCm8EMdqE)** · 12 min · available from 15 January 2027, 12:00 UTC

> In this lesson you'll build a data table with headers and a caption, and learn when a table is the right tool and when it is not.

## What you'll learn

- Build a table from rows and cells with `table`, `tr`, and `td`
- Mark header cells with `th` and say what they label with `scope`
- Give a table a title with `caption` and group its rows with `thead`, `tbody`, and `tfoot`
- Stretch one cell across several columns with `colspan`
- Decide whether content belongs in a table at all

## Concept

A table is for information that has two directions. A train timetable is the everyday example: go down to find your train, go across to find your station, and the cell where they meet is your answer. A list has one direction only, so a list cannot hold a timetable.

| Content                     | Directions | Right element |
|-----------------------------|------------|---------------|
| Skills on a portfolio       | One        | A list        |
| Books with author and price | Two        | A table       |
| Opening hours for each day  | Two        | A table       |

Five elements build almost every table. Three of the names are abbreviations, and they are easier to remember once you know what the letters stand for.

| Element   | Stands for   | What it is                      |
|-----------|--------------|---------------------------------|
| `table`   | Table        | The whole grid                  |
| `tr`      | Table row    | One row, left to right          |
| `td`      | Table data   | One ordinary cell               |
| `th`      | Table header | A cell that labels a row or column |
| `caption` | Caption      | The title of the table          |

HTML tables are written row by row. There is no element for a column. A column appears because the first cell of every row lines up, then the second, then the third. That is why every row needs the same number of cells.

```mermaid
flowchart TD
  T[table] --> R1[tr: first row]
  T --> R2[tr: second row]
  R1 --> A[cell 1]
  R1 --> B[cell 2]
  R2 --> C[cell 1]
  R2 --> D[cell 2]
```

*Rows hold cells. Columns are only cells that share a position.*

A header cell is more than bold text. A screen reader uses it to announce each cell together with its labels, so a listener hears "Dune, price, 12.99" and not a bare number. The `scope` attribute removes any doubt about what a header labels: `col` for the column under it, `row` for the row beside it.

```mermaid
flowchart TD
  A[Reader lands on the cell 12.99] --> B[Finds the column header: Price]
  B --> C[Finds the row header: Dune]
  C --> D(["Says: Dune, Price, 12.99"])
```

*Headers are how a cell is understood without seeing the grid.*

Rows can be grouped into three parts. The groups change nothing you can see by default, but they tell the browser which rows are labels, which are data, and which are a summary.

| Group   | Holds                     | How many |
|---------|---------------------------|----------|
| `thead` | The row of column headers | One      |
| `tbody` | The data rows             | Usually one |
| `tfoot` | A summary or note row     | One, optional |

Sometimes one cell should cover several columns, such as a note that runs under the whole table. The `colspan` attribute does that: `colspan="3"` makes one cell as wide as three. Its sibling `rowspan` makes a cell several rows tall. The cells in a row, counted with their spans, must still add up to the same number.

A table is for data, never for arranging a page. Early websites placed menus and sidebars in table cells because nothing better existed. A screen reader then announces "table, two columns" for something that is not a table, and the layout cannot reshape itself on a phone. Putting things side by side is a job for CSS.

```mermaid
flowchart TD
  A[You want things in rows and columns] --> B{Is it data with row and column labels?}
  B -- yes --> C([Use a table])
  B -- no --> D{Do you only want things side by side?}
  D -- yes --> E([That is layout: CSS, later])
  D -- no --> F([Probably a list])
```

*The question is about meaning, not about how it should look.*

## Code

Here is part of the Harbor Books catalog as the smallest possible table: a `table`, three `tr` rows, and three `td` cells in each row.

```html
<!-- catalog.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Catalog - Harbor Books</title>
  </head>
  <body>
    <h1>Catalog</h1>
    <table>
      <tr>
        <td>Dune</td>
        <td>Frank Herbert</td>
        <td>12.99</td>
      </tr>
      <tr>
        <td>War and Peace</td>
        <td>Leo Tolstoy</td>
        <td>14.50</td>
      </tr>
      <tr>
        <td>Pride and Prejudice</td>
        <td>Jane Austen</td>
        <td>9.99</td>
      </tr>
    </table>
  </body>
</html>
```

**What the code does**

- **Line 9**: The table element opens the grid.
- **Lines 10-14**: The first row. A tr, and inside it three td cells: a title, an author, a price.
- **Lines 15-19**: The second row, with the same three kinds of cell in the same order.
- **Lines 20-24**: The third row. Three rows of three cells make a three by three grid.
- **Line 25**: The table closes.

The browser lined the cells up into three columns and made each column as wide as its longest entry. There are no lines and no labels, so a reader has to guess what 12.99 means.

![A table with data cells only. Aligned, but unlabeled.](figures/fig-04.jpg)

*A table with data cells only. Aligned, but unlabeled.*

Now the same table with labels. It gains a `caption`, a header row inside `thead`, and the data rows inside `tbody`. The first cell of each data row becomes a `th` too, because the title is what names the row.

```html
<!-- catalog.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Catalog - Harbor Books</title>
  </head>
  <body>
    <h1>Catalog</h1>
    <table>
      <caption>Books in stock, prices in dollars</caption>
      <thead>
        <tr>
          <th scope="col">Title</th>
          <th scope="col">Author</th>
          <th scope="col">Price</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Dune</th>
          <td>Frank Herbert</td>
          <td>12.99</td>
        </tr>
        <tr>
          <th scope="row">War and Peace</th>
          <td>Leo Tolstoy</td>
          <td>14.50</td>
        </tr>
        <tr>
          <th scope="row">Pride and Prejudice</th>
          <td>Jane Austen</td>
          <td>9.99</td>
        </tr>
      </tbody>
    </table>
  </body>
</html>
```

**What the code does**

- **Line 10**: The caption is the first thing inside the table. It is the table's title, and a screen reader announces it before anything else.
- **Lines 11-17**: The head group holds one row of three header cells. Scope col says each one labels the column under it.
- **Line 18**: The body group opens; the data rows go inside it.
- **Lines 19-23**: The first data row. The title is now a th with scope row, because Dune labels everything else in this row. The author and price stay td.
- **Lines 24-34**: The other two rows follow the same pattern, and the body group closes.

The caption sits above the grid and the header cells are bold and centered. That is the browser's default look for `caption` and `th`; you did not style anything.

![The same data with a caption, column headers, and row headers.](figures/fig-05.jpg)

*The same data with a caption, column headers, and row headers.*

The last version adds a `tfoot` with one cell that spans all three columns. It also draws a border around every cell with one CSS rule in a `style` element. CSS starts later in the course; here it only makes the cells visible so you can see the span.

```html
<!-- catalog.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Catalog - Harbor Books</title>
    <style>
      th, td { border: 1px solid gray; }
    </style>
  </head>
  <body>
    <h1>Catalog</h1>
    <table>
      <caption>Books in stock, prices in dollars</caption>
      <thead>
        <tr>
          <th scope="col">Title</th>
          <th scope="col">Author</th>
          <th scope="col">Price</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Dune</th>
          <td>Frank Herbert</td>
          <td>12.99</td>
        </tr>
        <tr>
          <th scope="row">War and Peace</th>
          <td>Leo Tolstoy</td>
          <td>14.50</td>
        </tr>
        <tr>
          <th scope="row">Pride and Prejudice</th>
          <td>Jane Austen</td>
          <td>9.99</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td colspan="3">Ask at the desk for books not listed here.</td>
        </tr>
      </tfoot>
    </table>
  </body>
</html>
```

**What the code does**

- **Lines 6-8**: One CSS rule that draws a thin gray line around every header cell and data cell. Treat it as a highlighter for now.
- **Lines 13-37**: The caption, the head, and the body are unchanged.
- **Lines 38-42**: The foot group holds one row, and that row holds one cell.
- **Line 40**: Colspan three makes this single cell as wide as three columns, so the row still adds up to three.

With borders on, the grid is easy to read: three columns, four rows, and at the bottom one wide cell where three would normally be.

![Borders drawn, and a footer cell that spans all three columns.](figures/fig-06.jpg)

*Borders drawn, and a footer cell that spans all three columns.*

## Try it yourself

Build a table of opening hours for a shop you know, with the columns Day, Opens, and Closes, and one row for each day of the week. Give it a caption, put the column headers in `thead`, and make each day a `th` with `scope="row"`. If the shop is closed one day, replace that row's two time cells with a single cell that says Closed and spans two columns.

## Common mistakes

- Using a table to place things side by side. If the cells are not data with row and column labels, it is layout, and layout belongs to CSS.
- Giving rows different numbers of cells. The browser fills the gap with nothing and the columns stop meaning the same thing from row to row. Count the cells in every `tr`, adding the spans.
- Making headers with `td` and bold text. It looks the same, but only `th` connects a label to its cells for a screen reader.

## What's next

- A table is `tr` rows of `td` and `th` cells; columns exist only because cells share a position.
- `caption` names the table, `th` with `scope` labels rows and columns, and `thead`, `tbody`, and `tfoot` group the rows.
- Tables are for data with two directions. Arranging a page is not their job.

So far every page has only shown information to the visitor. The next lesson turns that around with forms: boxes the visitor types into, and a button that sends what they typed to a server.

---

The code from this lesson is in this folder: [`catalog.html`](catalog.html).

← [Portfolio project: your own page](../../2-html/18-portfolio-html-page) · [Contents](../../README.md) · [Forms: the basics](../../2-html/20-forms-basics) →
