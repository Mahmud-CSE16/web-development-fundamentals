# Flexbox in practice

Lesson 38 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/38-flexbox-in-practice)

[![Watch the video: Flexbox in practice](figures/video.jpg)](https://www.youtube.com/watch?v=OlZKecWMviU)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=OlZKecWMviU)** · 14 min · available from 28 January 2027, 12:00 UTC

> In this lesson you'll control how items grow, shrink, and wrap, and build a navigation bar and a row of cards.

## What you'll learn

- Let items take up leftover space with `flex-grow`
- Control what happens when space runs out with `flex-shrink` and `flex-wrap`
- Set a starting size with `flex-basis` and write all three with the `flex` shorthand
- Build a navigation bar that keeps its two ends apart on any screen
- Build a row of cards that rearranges itself as the window narrows

## Concept

A flex container rarely has the exact amount of room its items need. There is either space left over or not enough. Three properties, written on the items, tell the browser what each item does about that. Think of passengers on a bench: how much seat each one wants, who spreads out when the bench is half empty, and who squeezes when it is full.

| Property      | Question it answers                     | Default |
|---------------|-----------------------------------------|---------|
| `flex-basis`  | How big do I start?                     | `auto`, the content size |
| `flex-grow`   | How much leftover space do I take?      | `0`, none |
| `flex-shrink` | How much do I give up when it is tight? | `1`, a fair share |

The browser uses them in a fixed order. It adds up the starting sizes, compares the total with the container, and then either hands out the extra or takes back the shortage.

```mermaid
flowchart TD
  A[Add up the starting sizes] --> B{Compare with the container}
  B -- space left over --> C[Share it out by flex-grow]
  B -- not enough space --> D[Take it back by flex-shrink]
```

*Every flex row is sized in these two steps.*

You will rarely write the three properties separately. The shorthand `flex` sets grow, shrink, and basis in that order, and a few values cover almost every case.

| You write         | It means            | Use it for                         |
|-------------------|---------------------|------------------------------------|
| `flex: 1`         | grow 1, shrink 1, basis 0 | Equal shares of the row      |
| `flex: 1 1 220px` | grow 1, shrink 1, basis 220px | Cards with a sensible start size |
| `flex: none`      | grow 0, shrink 0, basis auto | A size that never changes  |

Shrinking has a limit: an item will not get smaller than its longest word or its image. When items cannot shrink any further they spill out of the container. The property `flex-wrap`, set on the container, gives them a second choice: move to a new line.

```mermaid
flowchart TD
  A{Do the items fit on one line?} -- yes --> B([One line])
  A -- no --> C{flex-wrap}
  C -- nowrap, the default --> D[Shrink, then overflow]
  C -- wrap --> E([Start a new line])
```

*Wrapping is off until you turn it on.*

## Code

The first page tests `flex-grow`. It has four rows of three boxes. In some rows a box carries the class `grow` or `grow2`, and those are the boxes allowed to take leftover space.

```html
<!-- grow.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>flex-grow</title>
    <link rel="stylesheet" href="boxes.css">
    <link rel="stylesheet" href="grow.css">
  </head>
  <body>
    <p>no item grows</p>
    <div class="row"><div>1</div><div>2</div><div>3</div></div>
    <p>box 2 grows</p>
    <div class="row"><div>1</div><div class="grow">2</div><div>3</div></div>
    <p>all three grow</p>
    <div class="row">
      <div class="grow">1</div><div class="grow">2</div><div class="grow">3</div>
    </div>
    <p>box 2 takes a double share</p>
    <div class="row">
      <div class="grow">1</div><div class="grow2">2</div><div class="grow">3</div>
    </div>
  </body>
</html>
```

**What the code does**

- **Lines 1-9**: The standard head, with one stylesheet for the look of the boxes and one for this experiment.
- **Lines 11-12**: A label and a plain row. No box has a class, so this row shows the default.
- **Lines 13-14**: In the second row only box 2 has the class grow.
- **Lines 15-22**: In the third row every box may grow. In the fourth, box 2 has grow2 instead, for a double share.

This stylesheet is the same paint as in the previous lesson, with every row already a flex container. It also sets `box-sizing: border-box` on the boxes, so a size given later includes padding and border.

```css
/* boxes.css */
body { font-family: system-ui, sans-serif; margin: 16px; }
p { margin: 8px 0 2px; font-family: monospace; }
.row {
  display: flex;
  background: #ece9fb;
  border: 2px dashed #5b4bc4;
  padding: 8px;
}
.row div {
  box-sizing: border-box;
  background: #5b4bc4;
  color: white;
  font-weight: bold;
  padding: 10px 18px;
  border: 2px solid white;
}
```

**What the code does**

- **Lines 1-2**: Page font and margins, and a code-style font for the labels.
- **Lines 3-8**: Every row is a flex container with a pale background and a dashed outline, so free space is visible.
- **Lines 9-16**: Every box is dark purple, and its size counts padding and border.

The experiment itself is two rules. A value of `flex-grow` is not a size. It is a number of shares of the leftover space.

```css
/* grow.css */
.grow  { flex-grow: 1; }
.grow2 { flex-grow: 2; }
```

In the first row the leftover space sits unused on the right. In the second, box 2 takes all of it. In the third, three boxes split it evenly. In the fourth, box 2 gets two shares for every one its neighbors get.

![Four rows, four ways of sharing the leftover space.](figures/fig-03.jpg)

*Four rows, four ways of sharing the leftover space.*

Now the opposite problem. Each row on this page is only 360 pixels wide, and each of its three boxes wants to start at 150 pixels. That is 450 pixels of boxes in a 360 pixel row.

```html
<!-- squeeze.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Not enough room</title>
    <link rel="stylesheet" href="boxes.css">
    <link rel="stylesheet" href="squeeze.css">
  </head>
  <body>
    <p>default: items shrink</p>
    <div class="row"><div>1</div><div>2</div><div>3</div></div>
    <p>flex-shrink: 0</p>
    <div class="row rigid"><div>1</div><div>2</div><div>3</div></div>
    <p>flex-wrap: wrap</p>
    <div class="row wrap"><div>1</div><div>2</div><div>3</div></div>
  </body>
</html>
```

**What the code does**

- **Lines 1-9**: The same head, pointing at a new stylesheet.
- **Lines 11-12**: The first row has no extra class and shows what flexbox does by default.
- **Lines 13-14**: The second row has the class rigid, where the boxes will refuse to shrink.
- **Lines 15-16**: The third row has the class wrap.

The stylesheet sets the narrow row and the starting size, then changes one thing in each of the last two rows.

```css
/* squeeze.css */
.row { width: 360px; }
.row div { flex-basis: 150px; }

.rigid div { flex-shrink: 0; }
.wrap { flex-wrap: wrap; }
```

**What the code does**

- **Line 1**: Every row is 360 pixels wide.
- **Line 2**: Every box starts at 150 pixels along the main axis.
- **Line 4**: In the rigid row, the boxes give up nothing.
- **Line 5**: In the wrap row, the container allows a second line.

By default all three boxes shrink by the same amount, to 120 pixels each, and fit. With `flex-shrink: 0` they keep their 150 pixels and box 3 pokes out through the border. With `flex-wrap: wrap`, box 3 moves to a second line at full size.

![Three answers to a row that is too narrow.](figures/fig-04.jpg)

*Three answers to a row that is too narrow.*

Time for a real component: the header of the Harbor Books site. It has two children, the shop name and a `nav` holding a list of links.

```html
<!-- nav.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Harbor Books</title>
    <link rel="stylesheet" href="nav.css">
  </head>
  <body>
    <header class="site-header">
      <a class="brand" href="nav.html">Harbor Books</a>
      <nav>
        <ul class="links">
          <li><a href="nav.html">Home</a></li>
          <li><a href="nav.html">Catalog</a></li>
          <li><a href="nav.html">Contact</a></li>
        </ul>
      </nav>
    </header>
    <main>
      <h1>Independent bookshop by the water.</h1>
      <p>Open every day, 9 to 6.</p>
    </main>
  </body>
</html>
```

**What the code does**

- **Lines 1-8**: The head links one stylesheet, which does not exist yet.
- **Lines 10-11**: The header, and its first child: the shop name as a link.
- **Lines 12-18**: Its second child: a nav element with an unordered list of three links.
- **Lines 20-23**: A heading and a sentence, so the page has some content under the header.

Before any CSS, the browser shows the header in normal flow: the name on one line and a bulleted list under it.

![The header with no stylesheet.](figures/fig-05.jpg)

*The header with no stylesheet.*

The stylesheet uses flexbox twice. The header is a flex container for its two children, and the list is a flex container for its three links.

```css
/* nav.css */
body { font-family: system-ui, sans-serif; margin: 0; }
main { padding: 16px; }
.site-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px 24px;
  padding: 12px 16px;
  background: darkslateblue;
}
.site-header a { color: white; text-decoration: none; }
.brand { font-size: 1.25rem; font-weight: bold; }
.links {
  display: flex;
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}
```

**What the code does**

- **Lines 1-2**: Remove the page margin so the header reaches the edges, and give the content its own padding.
- **Lines 3-7**: The header is a flex row. Its two children are pushed to opposite ends and centered vertically.
- **Line 5**: If the screen is too narrow for both, the links may wrap to a second line instead of spilling out.
- **Lines 8-10**: A gap with two values, 8 pixels between lines and 24 between items, then padding and the brand color.
- **Lines 12-13**: White links with no underline, and a larger, bold shop name.
- **Lines 14-20**: The list is a second flex container: links in a row with a gap, and the bullets and default spacing removed.

The same file in a phone-sized window and a desktop-sized one. The name stays at the left edge and the links at the right. Only the free space between them changes.

![One header, two window widths.](figures/fig-06.jpg)

*One header, two window widths.*

The second component is a row of cards, using the three projects from the portfolio. Each card is an `article` with a title, a sentence, and a link.

```html
<!-- cards.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Projects</title>
    <link rel="stylesheet" href="cards.css">
  </head>
  <body>
    <main class="cards">
      <article class="card">
        <h2>Recipe Box</h2>
        <p>A page that collects family recipes.</p>
        <a href="cards.html">View project</a>
      </article>
      <article class="card">
        <h2>Weather Now</h2>
        <p>A forecast page that works on any screen.</p>
        <a href="cards.html">View project</a>
      </article>
      <article class="card">
        <h2>Quick Notes</h2>
        <p>A notes app that remembers what you typed.</p>
        <a href="cards.html">View project</a>
      </article>
    </main>
  </body>
</html>
```

**What the code does**

- **Lines 1-8**: The head, with one stylesheet.
- **Line 10**: The parent with the class cards. This will be the flex container.
- **Lines 11-15**: The first card: a title, one sentence, and a link.
- **Lines 16-25**: Two more cards with the same three parts.

The layout is three declarations on the container and one on the cards. `flex: 1 1 220px` says: start at 220 pixels, grow to fill the line, and shrink if you must.

```css
/* cards.css */
body { font-family: system-ui, sans-serif; margin: 0; background: #faf9fd; }
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding: 16px;
}
.card {
  flex: 1 1 220px;
  padding: 16px;
  background: white;
  border: 1px solid #d9d4f0;
  border-radius: 8px;
}
.card h2 { margin: 0; font-size: 1.2rem; color: #5b4bc4; }
```

**What the code does**

- **Line 1**: Page font, no margin, and a paper-colored background.
- **Lines 2-7**: The container: a flex row that may wrap, with 16 pixels between cards in both directions.
- **Lines 8-9**: Each card starts at 220 pixels wide, and may grow and shrink from there.
- **Lines 10-13**: The look of a card: padding, a white background, a thin border, rounded corners.
- **Line 15**: A smaller, colored title.

On the wide window three cards of 220 pixels fit on one line, and they grow to share the rest. On the phone only one fits per line, so each card wraps and grows to the full width. No rule mentions a screen size.

![The same cards in a phone window and a desktop window.](figures/fig-07.jpg)

*The same cards in a phone window and a desktop window.*

At a width in between, two cards fit on the first line and the third wraps alone. Because it may grow, it stretches across the whole second line. Flexbox sizes each line by itself, and it does not keep columns aligned between lines.

![At 600 pixels the last card fills its own line.](figures/fig-08.jpg)

*At 600 pixels the last card fills its own line.*

## Try it yourself

Take the header from this lesson and add a button with the text "Sign in" as a third child, after the `nav`. Change the CSS so the shop name stays at the left and the links and the button sit together at the right. Then give the button `flex: none` and narrow the window until the header wraps.

## Common mistakes

- Reading `flex-grow: 2` as "twice as wide". It means twice the share of the leftover space. The item's starting size is added on top, so the final widths are rarely in a clean two to one ratio.
- Writing `flex-wrap: wrap` on an item. Wrapping is a decision of the container, like `gap` and `justify-content`. Grow, shrink, and basis belong to the items.
- Setting `flex-shrink: 0` everywhere to stop text from squashing. The items then overflow on a small screen. Allow wrapping, or let the items shrink.

## What's next

- `flex-basis` is the starting size, `flex-grow` shares out leftover space, and `flex-shrink` shares out the shortage.
- `flex-wrap: wrap` lets items move to a new line, and with `flex: 1 1 220px` a row of cards adapts to any width.
- Flexbox lays out one line at a time, so wrapped lines do not line up in columns.

That last point is the limit of flexbox. When you need rows and columns that line up with each other, you need a tool that thinks in two directions at once. The next lesson introduces CSS grid.

---

The code from this lesson is in this folder: [`boxes.css`](boxes.css), [`cards.css`](cards.css), [`cards.html`](cards.html), [`grow.css`](grow.css), [`grow.html`](grow.html), [`nav.css`](nav.css), [`nav.html`](nav.html), [`squeeze.css`](squeeze.css), [`squeeze.html`](squeeze.html).

← [Flexbox: the basics](../../3-css/37-flexbox-basics) · [Contents](../../README.md) · [Grid: the basics](../../3-css/39-grid-basics) →
