# Container queries and fluid layout

Lesson 43 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/43-container-queries-and-fluid-layout)

[![Watch the video: Container queries and fluid layout](figures/video.jpg)](https://www.youtube.com/watch?v=kpUQ9WUCHWE)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=kpUQ9WUCHWE)** · 14 min · available from 31 January 2027, 00:00 UTC

> In this lesson you'll write components that adapt to the space they are given, and type and spacing that scale smoothly.

## What you'll learn

- Explain why a media query cannot tell a component how much room it has
- Turn an element into a container and write a container query against it
- Size text from its container with container units
- Make type and spacing scale smoothly between a minimum and a maximum with `clamp`

## Concept

A media query asks one question: how wide is the window? That is the right question for the layout of a whole page. It is the wrong question for a component such as a card, because the same card can sit in a wide column and in a narrow sidebar of the same window at the same time.

```mermaid
flowchart TD
  W[Window: 800 px wide] --> M[Main column: 520 px]
  W --> S[Sidebar: 224 px]
  M --> A([Card has room for a row])
  S --> B([Card must stack])
```

*One window width, two very different amounts of room.*

A `container query` asks a different question: how wide is the box I am inside? It works like a piece of furniture that checks the size of the room it was carried into, not the size of the whole house. The card then picks its own layout wherever you put it.

| Kind of query | The question it asks | Best for |
|---------------|----------------------|----------|
| Media query | How wide is the window? | The layout of the page |
| Container query | How wide is my container? | The layout inside a component |

It takes two steps. First you mark an ancestor as a container with `container-type: inline-size`, which means "you may be asked about your width." Then you write an `@container` rule, which looks like a media query but measures that ancestor.

| Step | You write | Meaning |
|------|-----------|---------|
| 1. Mark a container | `container-type: inline-size` | This box can be measured |
| 2. Ask about it | `@container (min-width: 400px)` | Apply these rules when it is that wide |
| Optional: name it | `container-name: slot` | So a rule can ask for it by name |

A query looks upward from an element to the nearest ancestor that is a container. The rules inside it can style anything in the container, but never the container itself, because a box that changed its own size based on its own size would chase its tail.

```mermaid
flowchart LR
  A[".book (the card)"] -- looks up to --> B["aside (a container)"]
  B -- reports --> C[224 px wide]
  C --> D{At least 400 px?}
  D -- no --> E([Keep the stacked layout])
  D -- yes --> F([Use the row layout])
```

*The card asks its nearest container, then decides.*

Containers also bring their own units. One `cqi` is one percent of the container's width, the way one `vw` is one percent of the window's width. A title sized in `cqi` is larger in a wide container and smaller in a narrow one.

| Unit | One unit is | Measured from |
|------|-------------|---------------|
| `vw` | 1% of the width | The window |
| `cqi` | 1% of the width | The nearest container |

The second idea in this lesson is `fluid` sizing. A breakpoint makes a value jump: 28 pixels, then suddenly 40. A fluid value grows smoothly with the screen, like a dimmer in place of a light switch. You already have the tool for it, `clamp`, with a middle value that depends on the width.

| Part of `clamp(1.75rem, 1rem + 4vw, 3.5rem)` | Value | Job |
|----------------------------------------------|-------|-----|
| Minimum | `1.75rem` | Never smaller than this |
| Preferred | `1rem + 4vw` | Grows with the window |
| Maximum | `3.5rem` | Never larger than this |

The chart compares the two for one heading, with widths in pixels along the bottom. The stepped design changes size twice. The fluid one is a little different at every width, and it stops growing at its maximum.

![Calculated with 1rem equal to 16 pixels.](figures/fig-03.jpg)

*Calculated with 1rem equal to 16 pixels.*

## Code

This page puts the same book card in two places: once in the main column and once in a narrow sidebar. The two `article` elements are identical, down to the last character.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Harbor Books</title>
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <div class="page">
      <main>
        <h2>Book of the week</h2>
        <article class="book">
          <img src="images/dune.jpg" alt="Cover of Dune" width="400" height="600">
          <div>
            <h3>Dune</h3>
            <p>Frank Herbert</p>
            <p>Science fiction, in stock</p>
            <p class="price">$12.99</p>
          </div>
        </article>
      </main>
      <aside>
        <h2>Staff pick</h2>
        <article class="book">
          <img src="images/dune.jpg" alt="Cover of Dune" width="400" height="600">
          <div>
            <h3>Dune</h3>
            <p>Frank Herbert</p>
            <p>Science fiction, in stock</p>
            <p class="price">$12.99</p>
          </div>
        </article>
      </aside>
    </div>
  </body>
</html>
```

**What the code does**

- **Line 9**: One wrapper with the class page holds both columns.
- **Lines 10-21**: The main column: a heading and one card. The card is an article with the class book, holding a cover image and a div with the title, author, a short line, and the price.
- **Lines 22-33**: The sidebar, an aside element, with its own heading and exactly the same card again.

First, the approach you already know: a media query. From 700 pixels the page gets two columns, and the card switches from stacked to a row with the cover on the left.

```css
/* styles.css */
body {
  margin: 0;
  padding: 1rem;
  font-family: system-ui, sans-serif;
  color: #1d1b2f;
  background-color: #f1f0f7;
}

.page {
  display: grid;
  gap: 1.5rem;
}

.book {
  padding: 1rem;
  background-color: #ffffff;
  border-radius: 0.75rem;
}

.book img {
  display: block;
  width: 100%;
  max-width: 12rem;
  height: auto;
  border-radius: 0.5rem;
}

.book h3,
.book p {
  margin: 0.5rem 0 0;
}

.price {
  font-weight: 700;
  color: #483d8b;
}

@media (min-width: 700px) {
  .page {
    grid-template-columns: 1fr 14rem;
  }

  .book {
    display: flex;
    gap: 1rem;
  }

  .book img {
    width: 8rem;
  }
}
```

**What the code does**

- **Lines 1-7**: Page basics: a little padding, the system font, dark text on a pale background.
- **Lines 9-12**: The page wrapper is a grid. With no columns defined it is one column, the phone layout.
- **Lines 14-36**: The card as it looks when stacked: a white rounded box, the cover on top at no more than twelve rem wide, then the text, with the price bold in the shop's dark blue.
- **Lines 38-41**: From seven hundred pixels the page has two columns: a flexible main column and a sidebar fourteen rem wide.
- **Lines 43-50**: In the same media query, every card becomes a flex row with a smaller cover on the left. Every card, including the one in the sidebar.

At 800 pixels the main card looks right. The sidebar card got the same row layout, because the window is wide, and its text is squeezed into a strip beside the cover.

![The media query version: the sidebar card is told the window is wide.](figures/fig-04.jpg)

*The media query version: the sidebar card is told the window is wide.*

Now the container version. The media query keeps the one job that belongs to the page, the two columns. The card's row layout moves into an `@container` rule, and the two columns become containers.

```css
/* styles.css */
body {
  margin: 0;
  padding: 1rem;
  font-family: system-ui, sans-serif;
  color: #1d1b2f;
  background-color: #f1f0f7;
}

.page {
  display: grid;
  gap: 1.5rem;
}

.book {
  padding: 1rem;
  background-color: #ffffff;
  border-radius: 0.75rem;
}

.book img {
  display: block;
  width: 100%;
  max-width: 12rem;
  height: auto;
  border-radius: 0.5rem;
}

.book h3,
.book p {
  margin: 0.5rem 0 0;
}

.price {
  font-weight: 700;
  color: #483d8b;
}

@media (min-width: 700px) {
  .page {
    grid-template-columns: 1fr 14rem;
  }
}

main,
aside {
  container-type: inline-size;
}

@container (min-width: 400px) {
  .book {
    display: flex;
    gap: 1rem;
  }

  .book img {
    width: 8rem;
  }
}

.book h3 {
  font-size: clamp(1.125rem, 6cqi, 2rem);
}
```

**What the code does**

- **Lines 1-36**: Unchanged: the page basics and the stacked card.
- **Lines 38-42**: The media query now does only the page's job, the two columns.
- **Lines 44-47**: The main column and the sidebar become containers. Inline-size means their width can be asked about.
- **Lines 49-58**: The same two card rules as before, but inside a container query. They apply to a card only when its own container is at least four hundred pixels wide.
- **Lines 60-62**: The title is sized in container units, six percent of the container's width, held between a minimum and a maximum by clamp.

Same window, same HTML. The main column is wider than 400 pixels, so its card is a row with a large title. The sidebar is narrower, so its card stays stacked and readable.

![The container version: each card answers to its own column.](figures/fig-05.jpg)

*The container version: each card answers to its own column.*

The card also behaves at any window size. On a phone the page is one column of 358 pixels, under the 400 the card asks for, so the card stacks. At 1024 the main card is a row and the sidebar card is still stacked.

![The same page on a phone and on a laptop.](figures/fig-06.jpg)

*The same page on a phone and on a laptop.*

Now fluid sizing, on a small page of its own. There is no media query and no container here. Every size is a `clamp` whose middle value depends on the width of the window.

```html
<!-- fluid.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Harbor Books</title>
    <link rel="stylesheet" href="fluid.css">
  </head>
  <body>
    <section class="hero">
      <h1>Independent bookshop by the water.</h1>
      <p>Open every day, 9 to 6, at 12 Quay Street.</p>
    </section>
  </body>
</html>
```

**What the code does**

- **Lines 9-12**: One section with the class hero: a heading with the shop's tagline, and a paragraph with the opening hours and address.

```css
/* fluid.css */
body {
  margin: 0;
  font-family: system-ui, sans-serif;
  color: #ffffff;
  background-color: #483d8b;
}

.hero {
  padding: clamp(1.5rem, 8vw, 5rem);
}

h1 {
  margin: 0;
  font-size: clamp(1.75rem, 1rem + 4vw, 3.5rem);
  line-height: 1.15;
}

p {
  font-size: clamp(1rem, 0.875rem + 0.5vw, 1.25rem);
}
```

**What the code does**

- **Lines 1-6**: White text on the shop's dark blue.
- **Lines 8-10**: The padding around the content is eight percent of the window's width, but never less than one and a half rem and never more than five.
- **Lines 12-16**: The heading is the clamp from the chart. One rem plus four percent of the window's width, between one and three quarter rem and three and a half rem.
- **Lines 18-20**: The paragraph grows too, but far less: from one rem to one and a quarter.

One stylesheet, two widths, no breakpoint. On the phone the heading is about 32 pixels with tight padding; on the laptop it has reached its 56 pixel maximum and the padding has opened up.

![Fluid type and spacing at two window widths.](figures/fig-07.jpg)

*Fluid type and spacing at two window widths.*

## Try it yourself

Take the two-card page and add a third column to the grid, so that at 1024 pixels there are three places for a card: one wide and two narrow. Put the same card in each. Then change the `400px` in the container query to `300px` and predict which cards will switch to the row layout before you reload.

## Common mistakes

- Writing an `@container` rule without marking any ancestor as a container. Nothing is measured, so the rules inside never apply, and there is no error message. Check that some ancestor has `container-type: inline-size`.
- Trying to restyle the container itself from its own query. A query styles what is inside the container. Wrap the component in an extra element and make that the container.
- Using a bare viewport unit for text, such as `font-size: 4vw`. It becomes unreadably small on a phone, huge on a monitor, and ignores the reader's zoom. Wrap it in `clamp` and add a `rem` part to the middle value.

## What's next

- A media query measures the window; a container query measures the nearest ancestor marked with `container-type`.
- Use media queries for the page's layout and container queries for what happens inside a component.
- `clamp` with a width-based middle value makes type and spacing grow smoothly between two limits.

Every style so far has described an element as it sits on the page. The next lesson styles elements in a particular state or position: the link under the pointer, the field being typed in, the first item of a list, and small decorations that CSS adds by itself.

---

The code from this lesson is in this folder: [`fluid.css`](fluid.css), [`fluid.html`](fluid.html), [`index.html`](index.html), [`styles.css`](styles.css).

← [Portfolio project: styled and responsive](../../3-css/42-portfolio-styled-and-responsive) · [Contents](../../README.md) · [Pseudo-classes and pseudo-elements](../../3-css/44-pseudo-classes-and-elements) →
