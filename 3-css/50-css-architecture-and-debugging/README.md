# Organizing and debugging CSS

Lesson 50 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/50-css-architecture-and-debugging)

[![Watch the video: Organizing and debugging CSS](figures/video.jpg)](https://www.youtube.com/watch?v=oV1XxQYZ6aw)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=oV1XxQYZ6aw)** · 15 min · available from 3 February 2027, 12:00 UTC

> In this lesson you'll name and organize styles so they stay manageable, find problems with the developer tools, and see where Tailwind and Sass fit.

## What you'll learn

- Name classes so that a rule styles one component and nothing else
- Order a stylesheet from general rules to specific ones
- Find why a style does not apply, using the browser's developer tools
- Reveal layout problems by outlining every box
- Explain what Sass and Tailwind are and where they fit

## Concept

CSS is global. Any rule can reach any element on any page that loads the stylesheet. In a small file that is convenient. In a large one it is the main source of trouble: you change a rule to fix one thing, and something on another page changes with it.

```mermaid
flowchart LR
  A[".title { color: gray }"] --> B[Page title]
  A --> C[Card title]
  A --> D[Footer title]
```

*One loose class name reaches three unrelated things.*

The cure is to name classes after the component they belong to. A widely used convention has three kinds of name. The `block` is the component. An `element` is a part of it, written with two underscores. A `modifier` is a variation, written with two hyphens. It works like labeling moving boxes with the room they belong to: the label alone tells you where a thing goes.

| Kind     | Class name        | Meaning                       |
|----------|-------------------|-------------------------------|
| Block    | `.book`           | The component itself          |
| Element  | `.book__title`    | A part that lives inside it   |
| Modifier | `.book--featured` | A variation of the component  |

Names like these keep selectors short. Every rule is one class, so every rule has the same low specificity, and the only thing that decides a conflict is order. Ids and `!important` break that balance, which is why they are kept out of component styles.

| Selector            | Specificity | Verdict                         |
|---------------------|-------------|---------------------------------|
| `.book__price`      | 0, 1, 0     | Good: easy to override          |
| `.shelf .book p`    | 0, 2, 1     | Fragile: tied to the HTML shape |
| `#catalog p`        | 1, 0, 1     | Avoid: beats every class        |

Order is the second tool. Arrange a stylesheet from the most general rules to the most specific. Then a later, more specific rule can adjust an earlier one, and you always know where a new rule belongs. In a small project these are commented sections of one file. In a larger one each becomes its own file, and the main stylesheet pulls them in at its top with `@import url("base.css")`.

```mermaid
flowchart LR
  A[Tokens] --> B[Base]
  B --> C[Layout]
  C --> D[Components]
  D --> E[Utilities]
```

*General first, specific last. The same order as the cascade layers.*

When a style does not show up, do not guess. Right-click the element and choose Inspect. The developer tools open on the Elements panel, and its Styles pane lists every rule that matched that element, with the winning rules at the top. The tools cannot be screenshotted by this course's pipeline, so this figure is a diagram of what you will find there.

```mermaid
flowchart TD
  A[Right-click the element, Inspect] --> B[Elements panel]
  B --> C[Styles: every rule that matched]
  B --> D[Computed: the final value of each property]
  B --> E[Box model: content, padding, border, margin]
```

*A diagram of the Elements panel. Three views of one element.*

What the Styles pane shows for your declaration tells you which kind of bug you have. There are only four cases.

| In the Styles pane              | What it means                          |
|---------------------------------|----------------------------------------|
| Your rule is not listed         | The selector does not match the element |
| Crossed out                     | Another rule won the cascade           |
| Crossed out, with a warning icon | The property or value is not valid CSS |
| Grayed out, with an info icon   | Valid, but it has no effect here       |

Those four cases make a short routine. Ask the questions in this order and each answer tells you what to fix.

```mermaid
flowchart TD
  A{Is my rule listed?} -- no --> B[Fix the selector or the class name]
  A -- yes --> C{Is it crossed out?}
  C -- "yes, with a warning" --> D[Fix the typo in the value]
  C -- "yes, plain" --> E[Lower the winner's specificity]
  C -- no --> F[Check the box model for spacing]
```

*The debugging routine for a style that does not apply.*

Two tools come up whenever people talk about organizing CSS. Neither replaces CSS: both produce an ordinary stylesheet in the end, and when something breaks you debug that stylesheet with everything in this lesson. That is why this course teaches CSS itself first.

| Tool      | What it is                                     | What you write                 |
|-----------|------------------------------------------------|--------------------------------|
| Plain CSS | What the browser reads                         | Rules in `.css` files          |
| Sass      | A language that is compiled into CSS           | `.scss` files with extras such as mixins |
| Tailwind  | A large set of ready-made single-purpose classes | Class names in your HTML     |

## Code

Here is a small catalog page. The class names already follow the block, element, modifier pattern.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Catalog | Harbor Books</title>
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="debug.css">
  </head>
  <body>
    <h1 class="text-center">Catalog</h1>
    <ul id="catalog" class="shelf">
      <li class="book">
        <h2 class="book__title">Dune</h2>
        <p class="book__author">Frank Herbert</p>
        <p class="book__price">$12.99</p>
      </li>
      <li class="book book--featured">
        <h2 class="book__title">Frankenstein</h2>
        <p class="book__author">Mary Shelley</p>
        <p class="book__price">$8.75</p>
      </li>
      <li class="book">
        <h2 class="book__title">The Odyssey</h2>
        <p class="book__author">Homer</p>
        <p class="book__price">$10.00</p>
      </li>
    </ul>
  </body>
</html>
```

**What the code does**

- **Lines 1-9**: The page shell. It links styles dot css and a second file, debug dot css, which is created only when it is needed.
- **Line 11**: The page heading, with a utility class that should center it.
- **Line 12**: The list is the shelf. It has a class and also an id.
- **Lines 13-17**: One book: the block class on the list item, and element classes on the title, the author, and the price.
- **Lines 18-22**: The second book also carries the modifier, book featured.
- **Lines 23-27**: A third book, same shape as the first.

This first stylesheet was written in a hurry. It is supposed to give small blue titles with no extra space above them, blue bold prices, a dark border on the featured book, a centered heading, and cards that line up with the page edge. It has five bugs.

```css
/* styles.css */
body { font-family: system-ui, sans-serif; margin: 24px; color: #1d1b2f; }
#catalog p { margin: 4px 0; color: #555; }
.shelf {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
  list-style: none;
}
.book { padding: 16px; border: 2px solid #d8d5ee; border-radius: 10px; }
.book__tittle { margin: 0; font-size: 1.2rem; color: darkslateblue; }
.book__price { color: darkslateblue; font-weight: 600; }
.book--featured { background: #efedfa; border-color: darkslateblu; }
```

**What the code does**

- **Line 1**: Page font, margin, and text color.
- **Line 2**: Paragraphs inside the catalog are gray. The selector uses the id.
- **Lines 3-8**: The shelf is a grid that fits as many columns as it can, with no list bullets.
- **Line 9**: Each book is a padded card with a pale border.
- **Line 10**: The title rule. Read the class name letter by letter.
- **Line 11**: The price should be dark slate blue and bold.
- **Line 12**: The featured book gets a tint and a border color. Read that color name letter by letter too.

The page loads without any error message, because CSS never reports one. The titles are large and black with a gap above them, the prices are bold but gray, the featured border is pale, the heading is on the left, and the cards start further right than the heading.

![The broken page. Five things are wrong and nothing reports an error.](figures/fig-05.jpg)

*The broken page. Five things are wrong and nothing reports an error.*

Four of those can be found with the Styles pane routine. The gap on the left is a layout question, and for those there is a quick trick: give every element an outline. An outline draws around a box without taking up space, so nothing moves.

```css
/* debug.css */
* { outline: 2px solid tomato; }
```

Every box now has a line around it. The outer box of the list starts at the page edge, level with the heading, but the first card starts well inside it. So the list has padding on its left, the space a browser reserves for bullets.

![The same page with every box outlined. The list is wider than its cards.](figures/fig-06.jpg)

*The same page with every box outlined. The list is wider than its cards.*

The outline rule has done its job, so the debug file is emptied before anything else. Debug styles never stay in a finished site.

```css
/* debug.css */
/* The outline rule is gone. */
```

Now the repaired stylesheet, reorganized at the same time into five commented sections, from general to specific.

```css
/* styles.css */
/* 1. Tokens */
:root {
  --brand: darkslateblue;
  --ink: #1d1b2f;
  --muted: #555;
  --line: #d8d5ee;
  --tint: #efedfa;
}

/* 2. Base */
body { font-family: system-ui, sans-serif; margin: 24px; color: var(--ink); }

/* 3. Layout */
.shelf {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
  padding: 0;
  list-style: none;
}

/* 4. Components */
.book { padding: 16px; border: 2px solid var(--line); border-radius: 10px; }
.book__title { margin: 0; font-size: 1.2rem; color: var(--brand); }
.book__author { margin: 4px 0; color: var(--muted); }
.book__price { margin: 4px 0; color: var(--brand); font-weight: 600; }
.book--featured { background: var(--tint); border-color: var(--brand); }

/* 5. Utilities */
.text-center { text-align: center; }
```

**What the code does**

- **Lines 1-8**: Tokens. Every color is a custom property with a name, so a misspelled color can only happen in one place.
- **Lines 10-11**: Base. The page defaults.
- **Lines 13-20**: Layout. The shelf grid, now with padding zero. That removes the gap the outlines revealed.
- **Lines 22-27**: Components. One class per rule. The title class is spelled correctly, so the rule matches. The id selector is gone, so the gray moved to an author rule and no longer beats the price. The featured border uses the brand token instead of a mistyped color name.
- **Lines 29-30**: Utilities. The text center class was used in the HTML but never defined. A utility is a class that does one thing, and Tailwind is thousands of these, ready-made.

All five are fixed. The heading is centered, the titles are small, blue, and at the top of their cards, the prices are blue and bold, the featured card has its dark border, and the cards line up with the page edge.

![The repaired page.](figures/fig-07.jpg)

*The repaired page.*

The layout section still does its job at any width. On a phone the grid fits two columns and wraps the third card; on a wide screen all three sit in one row.

![The repaired page at phone width and at desktop width.](figures/fig-08.jpg)

*The repaired page at phone width and at desktop width.*

## Try it yourself

Open your portfolio page, right-click a project card's title, and choose Inspect. In the Styles pane, find one declaration that is crossed out and work out which rule beat it. Then add the outline rule to your stylesheet for a minute, look for a box that is larger than you expected, and remove the rule again.

## Common mistakes

- Fixing a style that will not apply by adding `!important` or an id. It works today and makes the next conflict harder, because the next fix has to be stronger still. Find out which rule is winning and lower that one.
- Naming classes after how something looks, such as `.blue-box` or `.left-column`. The name becomes wrong the day the design changes. Name the thing, not its appearance: `.book`, `.site-nav`.
- Guessing instead of inspecting. Changing values at random can take an hour. The Styles pane shows in seconds whether the rule matched, lost, or was not understood.

## What's next

- Name classes by component: a block, its elements, its modifiers, one class per selector.
- Order styles from general to specific: tokens, base, layout, components, utilities.
- When a style does not apply, inspect the element: not listed, crossed out, invalid, or without effect.

You now have every piece of CSS this course teaches, and a way to keep it tidy. The next lesson puts all of it to work on the bookshop site, taking four plain HTML pages to a finished responsive design.

---

The code from this lesson is in this folder: [`debug.css`](debug.css), [`index.html`](index.html), [`styles.css`](styles.css).

← [Modern CSS](../../3-css/49-modern-css) · [Contents](../../README.md) · [Project: a responsive website](../../3-css/51-project-responsive-site) →
