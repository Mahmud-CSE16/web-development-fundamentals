# Positioning

Lesson 36 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/36-positioning)

[![Watch the video: Positioning](figures/video.jpg)](https://www.youtube.com/watch?v=KiO8OyQJW58)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=KiO8OyQJW58)** · 14 min · available from 27 January 2027, 12:00 UTC

> In this lesson you'll take elements out of the flow with relative, absolute, fixed, and sticky positioning, and control what sits on top with z-index.

## What you'll learn

- Place an element at an exact spot inside its parent with `absolute` and `relative`
- Keep a header on screen while the page scrolls with `sticky`
- Pin an element to the browser window with `fixed`
- Decide which of two overlapping elements is on top with `z-index`
- Explain why a huge `z-index` sometimes changes nothing

## Concept

In normal flow every box gets its place from the boxes before it, and no two boxes overlap. The `position` property lets one element step out of that arrangement. It has five values, and the default, `static`, means plain normal flow.

| `position` | Keeps its place in the flow | Offsets are measured from       |
|------------|-----------------------------|---------------------------------|
| `static`   | Yes                         | Nothing; offsets are ignored    |
| `relative` | Yes                         | Its own normal place            |
| `absolute` | No                          | The nearest positioned ancestor |
| `fixed`    | No                          | The browser window              |
| `sticky`   | Yes                         | The edge of the scrolling area  |

A positioned element is moved with four offset properties: `top`, `right`, `bottom`, and `left`. Each one is a distance from that edge, measured inward. So `top: 12px` with `right: 12px` means twelve pixels in from the top right corner.

| Declaration   | Meaning                                    |
|---------------|--------------------------------------------|
| `top: 12px`   | 12 pixels down from the top edge           |
| `right: 12px` | 12 pixels in from the right edge           |
| `bottom: 0`   | Touching the bottom edge                   |
| `left: 50%`   | Starting halfway across                    |

An `absolute` element is taken out of the flow, and the other boxes close up as if it were gone. Its offsets are measured from the nearest ancestor that is itself positioned, which means any value except `static`. If no ancestor is positioned, they are measured from the page. This is why `position: relative` is so common on a parent: with no offsets it moves nothing, and it becomes the reference for its children.

```mermaid
flowchart LR
  A{Is the parent positioned?} -- yes --> B([Measure from the parent])
  A -- no --> C{Is any ancestor above it positioned?}
  C -- yes --> D([Measure from that ancestor])
  C -- no --> E([Measure from the page])
```

*Where an absolute element measures its offsets from.*

Two values deal with scrolling. A `fixed` element is pinned to the browser window and never moves when the page scrolls. A `sticky` element scrolls with the page like any other, until it reaches the offset you gave it, and then it stays there.

| Value    | While the page scrolls                      | Typical use              |
|----------|---------------------------------------------|--------------------------|
| `fixed`  | Stays at the same spot in the window        | A back to top button     |
| `sticky` | Scrolls normally, then stops at its offset  | A header, a table heading |

Once elements can overlap, something has to be on top. By default, positioned elements cover non-positioned ones, and among positioned elements the one that comes later in the HTML wins. `z-index` overrides that order: a higher number is closer to the viewer. It only works on positioned elements.

| `z-index` | Where the element sits                  |
|-----------|-----------------------------------------|
| `auto`    | In HTML order; the default              |
| `1`       | Above everything left at `auto`         |
| `10`      | Above the element with `1`              |
| `-1`      | Behind its non-positioned neighbors     |

A `z-index` is not compared across the whole page. A positioned element with a `z-index` forms a group called a stacking context, and its children are ordered only inside that group. A child with `z-index: 999` can never rise above a neighbor of its parent that has a higher number than the parent.

```mermaid
flowchart TD
  A[Page] --> B[Header, z-index 2]
  A --> C[Dialog, z-index 5]
  B --> D[Menu, z-index 999]
```

*The menu is inside the header's group, so the dialog still covers it.*

## Code

This is a short catalog page for Harbor Books: a header, four books that each carry a genre badge, and a link back to the top. It links two stylesheets, one for the look and one for the positioning.

```html
<!-- catalog.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Catalog - Harbor Books</title>
    <link rel="stylesheet" href="base.css">
    <link rel="stylesheet" href="layout.css">
  </head>
  <body>
    <header id="top">Harbor Books</header>
    <article class="book">
      <span class="badge">Science fiction</span>
      <h2>Dune</h2>
      <p>Frank Herbert</p>
    </article>
    <article class="book">
      <span class="badge">Classic</span>
      <h2>War and Peace</h2>
      <p>Leo Tolstoy</p>
    </article>
    <article class="book">
      <span class="badge">Classic</span>
      <h2>Pride and Prejudice</h2>
      <p>Jane Austen</p>
    </article>
    <article class="book" id="last">
      <span class="badge">Adventure</span>
      <h2>Moby-Dick</h2>
      <p>Herman Melville</p>
    </article>
    <a class="to-top" href="#top">Top</a>
  </body>
</html>
```

**What the code does**

- **Lines 1-7**: Two stylesheets. The second one, layout.css, is the only file that changes in this lesson.
- **Line 9**: The header, with the id top.
- **Lines 10-14**: One book: an article that holds a badge, a title, and an author. The badge is a span, so it is inline.
- **Lines 15-29**: Three more books with the same structure.
- **Line 30**: A link that jumps back to the header.

```css
/* base.css */
body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background-color: #f2f1f9;
}

header {
  padding: 14px 24px;
  background-color: #483d8b;
  color: white;
  font-size: 1.5rem;
}

.book {
  margin: 16px 24px;
  padding: 4px 20px;
  background-color: white;
  border-radius: 8px;
}

.badge, .to-top {
  padding: 4px 12px;
  background-color: #ffd866;
  color: black;
  border-radius: 999px;
}
```

**What the code does**

- **Lines 1-5**: The page loses its default margin and gets a font and a pale background.
- **Lines 7-12**: The header is a dark bar with large white text.
- **Lines 14-19**: Each book is a white card with rounded corners.
- **Lines 21-26**: The badges and the top link share one look: a yellow pill with black text.

With an empty `layout.css` everything is in normal flow. Each badge is an inline box at the start of its card, above the title.

![The catalog in normal flow, with each badge above its title.](figures/fig-03.jpg)

*The catalog in normal flow, with each badge above its title.*

The badge should sit in the top right corner of its card. The first attempt positions it absolutely, twelve pixels from the top and from the right.

```css
/* layout.css */
.badge {
  position: absolute;
  top: 12px;
  right: 12px;
}
```

**What the code does**

- **Line 2**: Absolute takes the badge out of the flow.
- **Lines 3-4**: The two offsets ask for a spot 12 pixels below a top edge and 12 pixels in from a right edge. The rule does not say whose edges.

All four badges left their cards and landed in the same spot, the top right corner of the page, one on top of another. No ancestor is positioned, so the offsets were measured from the page.

![Absolute badges with no positioned parent pile up in the page corner.](figures/fig-04.jpg)

*Absolute badges with no positioned parent pile up in the page corner.*

The fix is one rule on the cards. `position: relative` with no offsets leaves each card where it is and makes it the reference for its badge.

```css
/* layout.css */
.book {
  position: relative;
}

.badge {
  position: absolute;
  top: 12px;
  right: 12px;
}
```

**What the code does**

- **Lines 1-3**: Every card becomes a positioned element. It does not move, because it has no offsets.
- **Lines 5-9**: The badge rule is unchanged. Its nearest positioned ancestor is now the card.

Each badge is in the corner of its own card. The titles moved up, because the badges no longer take up a line in the flow.

![With a relative parent, each badge sits in its card's corner.](figures/fig-05.jpg)

*With a relative parent, each badge sits in its card's corner.*

Next the header is made sticky, with an offset of zero from the top. The screenshot is taken after scrolling down to the last book.

```css
/* layout.css */
header {
  position: sticky;
  top: 0;
}

.book {
  position: relative;
}

.badge {
  position: absolute;
  top: 12px;
  right: 12px;
}
```

**What the code does**

- **Lines 1-4**: The header scrolls with the page until its top edge is zero pixels from the top of the window, and then it stays.
- **Lines 6-14**: The cards and badges are as before.

The page has scrolled and the header is still at the top of the window, but a card is drawn over it and hides the shop name. Both are positioned, and the card comes later in the HTML, so it wins.

![The header sticks, and a card scrolls over it.](figures/fig-06.jpg)

*The header sticks, and a card scrolls over it.*

One declaration settles the order: a `z-index` on the header.

```css
/* layout.css */
header {
  position: sticky;
  top: 0;
  z-index: 1;
}

.book {
  position: relative;
}

.badge {
  position: absolute;
  top: 12px;
  right: 12px;
}
```

**What the code does**

- **Line 4**: The cards and badges have no z-index, so they sit at the default level. A value of 1 is enough to put the header above all of them.

The same scroll position, and the header now covers the card. Cards and badges pass underneath it.

![With a z-index, the header stays above the cards.](figures/fig-07.jpg)

*With a z-index, the header stays above the cards.*

Last, the link back to the top. In normal flow it sits after the last book, where nobody sees it until the end. `position: fixed` pins it to a corner of the window.

```css
/* layout.css */
header {
  position: sticky;
  top: 0;
  z-index: 1;
}

.book {
  position: relative;
}

.badge {
  position: absolute;
  top: 12px;
  right: 12px;
}

.to-top {
  position: fixed;
  right: 16px;
  bottom: 16px;
}
```

**What the code does**

- **Lines 17-21**: The link is taken out of the flow and placed 16 pixels from the right and bottom edges of the window. It stays there however far the page scrolls.

The yellow Top link sits in the bottom right corner of the window, over the content, and it is there at every scroll position.

![A fixed link in the corner of the window.](figures/fig-08.jpg)

*A fixed link in the corner of the window.*

## Try it yourself

Move the badge to the bottom right corner of its card by replacing one offset. Then change the header's `top` from `0` to `20px`, scroll the page, and describe where the header stops. Put it back to `0` when you are done.

## Common mistakes

- Positioning a child with `absolute` and forgetting `position: relative` on the parent. The child measures from the page and ends up far from where you wanted it.
- Raising `z-index` to 9999 when an element stays hidden. If it sits inside a stacking context with a low number, no value will lift it out. Look at its ancestors instead.
- Covering content with a `fixed` element. It takes no space in the flow, so the page continues underneath it. Leave padding where the fixed element sits.

## What's next

- `relative` keeps an element in the flow and makes it the reference for `absolute` children, which leave the flow and measure from it.
- `sticky` scrolls and then holds at its offset; `fixed` is pinned to the window from the start.
- `z-index` orders positioned elements that overlap, and only within the same stacking context.

Positioning places single elements. It does not arrange a row of cards or share space between columns, and for years people bent it to do that. The next lesson introduces the tool made for arranging items in a line: flexbox.

---

The code from this lesson is in this folder: [`base.css`](base.css), [`catalog.html`](catalog.html), [`layout.css`](layout.css).

← [Display and normal flow](../../3-css/35-display-and-normal-flow) · [Contents](../../README.md) · [Flexbox: the basics](../../3-css/37-flexbox-basics) →
