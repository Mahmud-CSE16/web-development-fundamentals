# Responsive design

Lesson 41 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/41-responsive-design)

[![Watch the video: Responsive design](figures/video.jpg)](https://www.youtube.com/watch?v=31Y7A97ebnc)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=31Y7A97ebnc)** · 14 min · available from 30 January 2027, 00:00 UTC

> In this lesson you'll make one page work from a phone to a wide monitor, with mobile-first styles, media queries, and images that adapt.

## What you'll learn

- Explain what the viewport meta tag does and why every page needs it
- Write mobile-first styles that work on a small screen before any media query
- Add a media query that changes the layout from a chosen width upward
- Keep images inside their container with `max-width: 100%`
- Control the shape and cropping of an image with `aspect-ratio` and `object-fit`

## Concept

The same page is opened on a phone held in one hand and on a monitor a meter wide. Responsive design means one HTML file whose CSS adapts to the space it is given, like water taking the shape of its glass. The alternative, a separate site for phones, means building and fixing everything twice.

| Device          | Window width, about |
|-----------------|---------------------|
| Phone           | 390 CSS pixels      |
| Tablet          | 768 CSS pixels      |
| Laptop          | 1366 CSS pixels     |
| Desktop monitor | 1920 CSS pixels     |

Responsive pages start with one line of HTML that has been in every page of this course: the viewport meta tag. Without it, a phone assumes the page was made for a desktop, lays it out about 980 pixels wide, and shrinks the result to fit the screen. This cannot be screenshotted on a desktop browser, so the figure is a diagram of the two outcomes.

```mermaid
flowchart TD
  A{Viewport meta tag in the head?} -- no --> B[Phone lays the page out 980 pixels wide]
  B --> C([Shrinks it to fit: tiny text])
  A -- yes --> D[Phone lays the page out at its real width]
  D --> E([Text at a readable size])
```

*A diagram, not a screenshot. The tag tells a phone to use its own width.*

With the tag in place, three techniques do the work. You have already met the first in the flexbox and grid lessons. This lesson adds the other two.

| Technique       | What it does                                   |
|-----------------|------------------------------------------------|
| Fluid layout    | Sizes share the space instead of being fixed   |
| Flexible images | Pictures shrink to fit their container         |
| Media queries   | Rules that apply only at certain widths        |

A media query is a block of CSS with a condition in front. The rules inside it apply only while the condition is true, and the browser checks again every time the window changes size. The width at which a layout changes is called a breakpoint.

```mermaid
flowchart TD
  A["@media (min-width: 720px)"] --> B{Is the window at least 720 pixels wide?}
  B -- yes --> C([Apply the rules inside])
  B -- no --> D([Skip them])
```

*A media query is an if statement for CSS.*

Mobile first is the order in which you write those rules. The styles outside any media query are for the smallest screen, where one column is enough. Each `min-width` query then adds changes for wider windows. Small screens need the simplest layout, so you start simple and add, instead of starting complex and undoing.

| Window width  | Rules that apply                 |
|---------------|----------------------------------|
| Under 720px   | Base styles only                 |
| 720px and up  | Base styles, then the 720 query  |
| 1024px and up | Base styles, then both queries   |

## Code

This is a small home page for Harbor Books: a header, a wide photo of the shop, a heading, and three featured books. It links three short stylesheets so each step of the lesson is one file; on a real site they would be one.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Harbor Books</title>
    <link rel="stylesheet" href="base.css">
    <link rel="stylesheet" href="wide.css">
    <link rel="stylesheet" href="banner.css">
  </head>
  <body>
    <header class="site-header">
      <a class="brand" href="index.html">Harbor Books</a>
      <nav>
        <a href="index.html">Home</a>
        <a href="index.html">Catalog</a>
        <a href="index.html">Contact</a>
      </nav>
    </header>
    <img class="banner" src="images/shop-front.jpg"
         alt="The front of the bookshop" width="1600" height="600">
    <main>
      <h1>Independent bookshop by the water.</h1>
      <div class="books">
        <article class="book">
          <img src="images/dune.jpg" alt="Cover of Dune" width="60" height="90">
          <div><h2>Dune</h2><p>$12.99</p></div>
        </article>
        <article class="book">
          <img src="images/war-and-peace.jpg" alt="Cover of War and Peace" width="60" height="90">
          <div><h2>War and Peace</h2><p>$14.50</p></div>
        </article>
        <article class="book">
          <img src="images/pride-and-prejudice.jpg" alt="Cover of Pride and Prejudice" width="60" height="90">
          <div><h2>Pride and Prejudice</h2><p>$9.99</p></div>
        </article>
      </div>
    </main>
  </body>
</html>
```

**What the code does**

- **Line 5**: The viewport tag. Width equals device width: lay the page out at the real width of the screen. Initial scale 1: do not zoom.
- **Lines 7-9**: Three stylesheets, none of them written yet.
- **Lines 12-19**: The header with the shop name and a nav of three links.
- **Lines 20-21**: The banner photo, which is 1600 pixels wide.
- **Lines 24-37**: Three book cards. Each has a small cover and a div holding the title and the price.

With no CSS at all, text already adapts: it wraps at the edge of any window. The photo does not. It is drawn at its full 1600 pixels and runs out of both windows.

![No stylesheet yet. The photo is wider than both windows.](figures/fig-03.jpg)

*No stylesheet yet. The photo is wider than both windows.*

The base stylesheet is written for the phone. There is no media query and no fixed width in it. The key rule is the second one: an image may never be wider than its container.

```css
/* base.css */
body { margin: 0; font-family: system-ui, sans-serif; color: #1d1b2f; }
img { display: block; max-width: 100%; height: auto; }
.site-header { padding: 12px 16px; background: darkslateblue; }
.site-header a { color: white; margin-right: 12px; }
.brand { font-size: 1.25rem; font-weight: bold; }
main { padding: 0 16px 16px; }
h1 { font-size: 1.5rem; }
.books { display: grid; gap: 12px; }
.book {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border: 1px solid #d9d4f0;
  border-radius: 8px;
}
.book h2, .book p { margin: 0; font-size: 1rem; }
```

**What the code does**

- **Line 1**: No page margin, a system font, and a dark ink color.
- **Line 2**: Every image: at most as wide as its container, with the height following so it keeps its shape.
- **Lines 3-5**: The header: brand color, white links, a larger shop name.
- **Lines 6-7**: Padding around the content and a moderate heading size.
- **Line 8**: The books are a grid with a gap and no columns defined, so there is one column.
- **Lines 9-16**: Each card is a flex row: cover on the left, text on the right.
- **Line 17**: Compact text inside a card.

On the phone the page now fits: the photo is scaled down and the books are a tidy list. On the desktop window the same rules work but waste the width, with every card stretched across the whole window.

![Base styles only. Right for the phone, stretched on the desktop.](figures/fig-04.jpg)

*Base styles only. Right for the phone, stretched on the desktop.*

Now the breakpoint. Everything inside this block applies only when the window is at least 720 pixels wide, and it only lists what should change.

```css
/* wide.css */
@media (min-width: 720px) {
  .site-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  main { max-width: 960px; margin: 0 auto; }
  .books { grid-template-columns: repeat(3, 1fr); }
  .book { flex-direction: column; text-align: center; }
}
```

**What the code does**

- **Line 1**: The condition. Min-width 720 pixels means: from 720 pixels upward.
- **Lines 2-6**: The header becomes a flex row with the name at the left and the links at the right.
- **Line 7**: The content stops growing at 960 pixels and is centered.
- **Line 8**: The books grid gets three equal columns.
- **Line 9**: Each card turns into a column, with the cover above the text.
- **Line 10**: The closing brace of the media query. Rules outside it are not affected.

The phone window is 390 pixels wide, so the query is skipped and nothing changes there. The desktop window passes the test and gets a header in one row and three cards side by side.

![One file, two layouts, switched at 720 pixels.](figures/fig-05.jpg)

*One file, two layouts, switched at 720 pixels.*

Images need one more tool. When you set both a width and a height on an image, `object-fit` decides how the picture fills that box. This page shows one portrait book cover three times in a square box.

```html
<!-- fit.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>object-fit</title>
    <link rel="stylesheet" href="fit.css">
  </head>
  <body>
    <div class="row">
      <div>
        <p>fill</p>
        <img class="fill" src="images/dune.jpg" alt="Cover of Dune">
      </div>
      <div>
        <p>contain</p>
        <img class="contain" src="images/dune.jpg" alt="Cover of Dune">
      </div>
      <div>
        <p>cover</p>
        <img class="cover" src="images/dune.jpg" alt="Cover of Dune">
      </div>
    </div>
  </body>
</html>
```

**What the code does**

- **Lines 1-8**: The head, with one stylesheet.
- **Line 10**: A row that will hold three columns.
- **Lines 11-14**: A label and the cover image with the class fill.
- **Lines 15-22**: The same image twice more, with the classes contain and cover.

Every image is forced into a square of 180 pixels, which is the wrong shape for a tall cover. The three classes differ only in `object-fit`.

```css
/* fit.css */
body { font-family: monospace; margin: 16px; }
.row { display: flex; gap: 20px; }
p { margin: 0 0 4px; }
img {
  width: 180px;
  height: 180px;
  background: #ece9fb;
  border: 2px dashed #5b4bc4;
}
.fill    { object-fit: fill; }
.contain { object-fit: contain; }
.cover   { object-fit: cover; }
```

**What the code does**

- **Lines 1-3**: Label font, a flex row with a gap, and tight labels.
- **Lines 4-9**: Each image box is a 180 pixel square with a pale background and a dashed border.
- **Line 10**: Fill, the default: stretch the picture to the box.
- **Line 11**: Contain: show the whole picture inside the box.
- **Line 12**: Cover: fill the whole box and crop what does not fit.

`fill` squashes the cover to make it square. `contain` keeps its shape and leaves empty bands at the sides. `cover` keeps its shape and crops the top and bottom.

![The same image with three values of object-fit.](figures/fig-06.jpg)

*The same image with three values of object-fit.*

The banner uses that together with `aspect-ratio`, which sets the shape of a box as width to height. The phone gets a tall banner and wide windows get a flat one.

```css
/* banner.css */
.banner {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
@media (min-width: 720px) {
  .banner { aspect-ratio: 3 / 1; }
}
```

**What the code does**

- **Lines 1-2**: The banner always spans the full width of the window.
- **Line 3**: Its shape is sixteen to nine, the shape of a video frame, whatever the width is.
- **Line 4**: The photo covers that box and is cropped, never squashed.
- **Lines 6-8**: From 720 pixels up, the box is three times as wide as it is tall.

On the phone the banner is now a taller block that shows the middle of the photo. On the desktop it is a flatter strip across the full width. One image file serves both.

![The finished page in a phone window and a desktop window.](figures/fig-07.jpg)

*The finished page in a phone window and a desktop window.*

## Try it yourself

Add a second breakpoint to the page from this lesson. Between 480 and 719 pixels, show the books in two columns, and keep three columns from 720 pixels up. Write it mobile first: one new `min-width` query, placed before the existing one. Check it by dragging your browser window narrower and wider.

## Common mistakes

- Leaving out the viewport meta tag. The CSS is correct, yet the phone shows a tiny desktop page, because it never reports its real width to your media queries.
- Giving a container a fixed width such as `width: 960px`. It overflows every screen narrower than that. Use `max-width`, which sets a limit instead of a size.
- Putting a media query above the base rule it changes. With equal specificity the later rule wins, so the base rule overrides the query. Keep queries after the rules they adjust.

## What's next

- Write base styles for the smallest screen first, then add `min-width` media queries for wider ones.
- `img { max-width: 100%; height: auto; }` keeps every image inside its container.
- `aspect-ratio` sets the shape of a box, and `object-fit: cover` fills it without squashing the picture.

You now have every tool the portfolio needs: color, type, the box model, flexbox, grid, and media queries. The next lesson puts them together and turns the plain portfolio page from the HTML part into a designed, responsive one.

---

The code from this lesson is in this folder: [`banner.css`](banner.css), [`base.css`](base.css), [`fit.css`](fit.css), [`fit.html`](fit.html), [`index.html`](index.html), [`wide.css`](wide.css).

← [Grid in practice](../../3-css/40-grid-in-practice) · [Contents](../../README.md) · [Portfolio project: styled and responsive](../../3-css/42-portfolio-styled-and-responsive) →
