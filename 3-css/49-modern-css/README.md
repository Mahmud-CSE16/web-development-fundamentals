# Modern CSS

Lesson 49 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/49-modern-css)

[![Watch the video: Modern CSS](figures/video.jpg)](https://www.youtube.com/watch?v=EuAkOFkJxTc)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=EuAkOFkJxTc)** · 15 min · available from 3 February 2027, 00:00 UTC

> In this lesson you'll use nesting, cascade layers, logical properties, and feature queries, and learn to check whether a feature is safe to use.

## What you'll learn

- Check whether a CSS feature is safe to use by reading its Baseline status
- Write child rules inside their parent with nesting
- Decide which group of rules wins with cascade layers
- Use logical properties so a layout follows the direction of the text
- Apply styles only where a feature exists, with `@supports`

## Concept

CSS keeps growing, and each browser adds a new feature on its own schedule. A feature that works in your browser today may not work in the one your visitor uses. `Baseline` is a shared label that answers the question for you. It looks at the major browsers, Chrome, Edge, Firefox, and Safari, on computers and on phones, and puts every feature in one of three groups.

| Baseline status      | What it means                                      | What you do              |
|----------------------|----------------------------------------------------|--------------------------|
| Limited availability | At least one major browser does not have it        | Wait, or treat as a bonus |
| Newly available      | The latest version of every major browser has it   | Use it with a fallback   |
| Widely available     | Every major browser has had it for two and a half years | Use it freely       |

You do not work this out yourself. The MDN reference page for a feature shows its Baseline status at the top, and the sites webstatus.dev and caniuse.com list every feature with dates. Checking takes less than a minute, and it is a habit worth building before a new feature goes into a real site.

```mermaid
flowchart LR
  A[A feature you want] --> B{Baseline status?}
  B -- widely --> C[Use it]
  B -- newly --> D[Use it, keep a fallback]
  B -- limited --> E[Wait, or add it as a bonus]
```

*One lookup decides how careful you need to be.*

Here is the status of this lesson's features, checked on webstatus.dev on 1 December 2026. Four of them are Widely available, so this course uses them without a fallback. The last two rows are there for contrast, and their status will change, which is the reason to look it up instead of memorizing a table.

| Feature                 | Baseline status      | Since          |
|-------------------------|----------------------|----------------|
| `@supports`             | Widely available     | 2018           |
| Logical properties      | Widely available     | March 2024     |
| Cascade layers, `@layer` | Widely available    | September 2024 |
| Nesting                 | Widely available     | June 2026      |
| `@scope`                | Newly available      | March 2026     |
| Anchor positioning      | Limited availability | Not yet        |

`Nesting` lets you write a rule inside another rule. The inner selector is read as "inside the outer one", so the styles for one component sit together in one block instead of being repeated down the file. The `&` sign stands for the outer selector itself, for the cases where you mean the same element and not something inside it.

| Written inside `.book` | The browser reads it as |
|------------------------|-------------------------|
| `h3 { }`               | `.book h3`              |
| `.price { }`           | `.book .price`          |
| `&:hover { }`          | `.book:hover`           |
| `&.featured { }`       | `.book.featured`        |

`Cascade layers` change who wins a conflict. You name your layers once, in order, with `@layer`, and put rules inside them. When two rules from different layers disagree, the later layer wins, and specificity is not even looked at. It works like sheets of tracing paper in a stack: whatever is drawn on a higher sheet covers the sheets under it.

```mermaid
flowchart LR
  A[reset] --> B[base]
  B --> C[components]
  C --> D[utilities]
  D --> E([Later layer wins])
```

*Layer order is decided once, at the top of the stylesheet.*

`Logical properties` name sides by the flow of the text instead of by the screen. `inline` is the direction a line of text runs, and `block` is the direction paragraphs stack. In English, inline start is the left. In Arabic or Hebrew, which run right to left, inline start is the right, and a layout written with logical properties mirrors itself with no extra CSS.

| Physical property              | Logical property        |
|--------------------------------|-------------------------|
| `margin-left`                  | `margin-inline-start`   |
| `padding-left`, `padding-right` | `padding-inline`       |
| `margin-top`, `margin-bottom`  | `margin-block`          |
| `width`                        | `inline-size`           |

A feature query, `@supports`, asks the browser a question before applying a block of rules: do you understand this property and value? If the answer is no, the whole block is skipped. That is how you use a newer feature safely: write styles that work everywhere first, then add the improvement inside the query.

```mermaid
flowchart LR
  A[Fallback rules: always apply] --> B{"@supports: feature known?"}
  B -- yes --> C[Improved rules apply on top]
  B -- no --> D[Block is skipped]
```

*The fallback comes first. The query only adds to it.*

## Code

One page carries all four demonstrations, each in its own part of the body, and links one small stylesheet per feature. The stylesheets are written one at a time; until a file exists, the browser skips its link.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Modern CSS</title>
    <link rel="stylesheet" href="nesting.css">
    <link rel="stylesheet" href="layers.css">
    <link rel="stylesheet" href="logical.css">
    <link rel="stylesheet" href="supports.css">
  </head>
  <body>
    <section id="nesting">
      <article class="book"><h3>Dune</h3><p class="price">$12.99</p></article>
      <article class="book featured"><h3>Frankenstein</h3><p class="price">$8.75</p></article>
    </section>
    <nav id="menu">
      <a href="catalog.html">Catalog</a>
      <a href="contact.html" class="button">Contact us</a>
    </nav>
    <section id="logical">
      <p class="physical">Welcome to the bookshop</p>
      <p class="physical" dir="rtl" lang="ar">مرحبا بكم في متجر الكتب</p>
      <p class="logical">Welcome to the bookshop</p>
      <p class="logical" dir="rtl" lang="ar">مرحبا بكم في متجر الكتب</p>
    </section>
    <ul id="supports">
      <li class="grid">Grid layout: </li>
      <li class="has">The has selector: </li>
      <li class="anchor">Anchor positioning: </li>
      <li class="teleport">A made-up value: </li>
    </ul>
  </body>
</html>
```

**What the code does**

- **Lines 1-10**: The page shell, with four stylesheet links, one per feature.
- **Lines 12-15**: For nesting: two book cards, the second with the extra class featured.
- **Lines 16-19**: For layers: a menu with the id menu, holding a plain link and a link with the class button.
- **Lines 20-25**: For logical properties: the same welcome in English and in Arabic, twice. The Arabic paragraphs set the direction to right to left with the dir attribute.
- **Lines 26-31**: For feature queries: four list items, each ending in a colon. CSS will add the answer.

First, nesting. Everything about a book card is written inside one `.book` block.

```css
/* nesting.css */
body { font-family: system-ui, sans-serif; margin: 24px; }
#nesting { display: flex; gap: 16px; margin-bottom: 24px; }
.book {
  padding: 16px;
  border: 2px solid #d8d5ee;
  border-radius: 10px;
  h3 { margin: 0; color: darkslateblue; }
  .price { margin: 4px 0 0; font-weight: 600; }
  &.featured { background: #efedfa; border-color: darkslateblue; }
}
```

**What the code does**

- **Lines 1-2**: Page font, and the two cards in a row.
- **Lines 3-6**: The card's own declarations, as usual.
- **Lines 7-8**: Two nested rules. They style the heading and the price, but only inside a book.
- **Line 9**: The ampersand joins the class to the card itself: a book that also has the class featured gets a tinted background and a darker border.
- **Line 10**: One closing brace ends the whole component.

Both headings are dark slate blue and both prices are bold, so the nested rules applied. The second card has the tint, so the `&` rule applied too.

![Two cards styled from one nested block.](figures/fig-04.jpg)

*Two cards styled from one nested block.*

Next, a conflict for layers to solve. The button rule sets white text, but the menu rule has an id in its selector, so its higher specificity wins.

```css
/* layers.css */
#menu { display: flex; gap: 20px; align-items: center; margin-block: 20px; }
#menu a { color: darkslateblue; }
.button {
  padding: 8px 14px;
  border-radius: 6px;
  background: darkslateblue;
  color: white;
  text-decoration: none;
}
```

**What the code does**

- **Line 1**: The menu is a flex row.
- **Line 2**: Every link in the menu is dark slate blue. This selector contains an id.
- **Lines 3-9**: The button: padding, rounded corners, a dark slate blue background, white text, and no underline. Its selector is one class, which loses to the id.

The button's text has disappeared. It is dark slate blue on a dark slate blue background, because the menu rule won the color.

![Without layers, the id selector wins and the button label is unreadable.](figures/fig-05.jpg)

*Without layers, the id selector wins and the button label is unreadable.*

The same rules again, now sorted into two layers. Only the first line and the two wrappers are new.

```css
/* layers.css */
@layer base, components;

@layer base {
  #menu { display: flex; gap: 20px; align-items: center; margin-block: 20px; }
  #menu a { color: darkslateblue; }
}

@layer components {
  .button {
    padding: 8px 14px;
    border-radius: 6px;
    background: darkslateblue;
    color: white;
    text-decoration: none;
  }
}
```

**What the code does**

- **Line 1**: The order of the layers: base first, components second. The later one wins.
- **Lines 3-6**: The menu rules go into the base layer, unchanged.
- **Lines 8-16**: The button rule goes into the components layer, unchanged. Its one class now beats the id, because its layer comes later.

The label reads "Contact us" in white. No selector was made stronger; the layer order decided it.

![With layers, the components layer wins over the base layer.](figures/fig-06.jpg)

*With layers, the components layer wins over the base layer.*

Now logical properties. Both classes draw an accent bar with some padding next to it. One names the left side, the other names the start of the line.

```css
/* logical.css */
#logical p { max-width: 300px; margin-block: 8px; padding-block: 8px; background: #efedfa; }
.physical { border-left: 6px solid darkslateblue; padding-left: 14px; }
.logical { border-inline-start: 6px solid darkslateblue; padding-inline-start: 14px; }
```

In the first pair the bar is on the left both times, so in Arabic it ends up at the end of the sentence. In the second pair the bar moves to the right for Arabic, where that sentence begins.

![Physical properties stay on the left. Logical properties follow the text.](figures/fig-07.jpg)

*Physical properties stay on the left. Logical properties follow the text.*

Last, feature queries. Every list item ends with a red "no" by default, and each `@supports` block replaces it with a green "yes" if the browser passes the test.

```css
/* supports.css */
#supports li::after { content: "no"; color: #b3261e; font-weight: 600; }

@supports (display: grid) {
  #supports .grid::after { content: "yes"; color: #1a7f37; }
}
@supports selector(:has(a)) {
  #supports .has::after { content: "yes"; color: #1a7f37; }
}
@supports (anchor-name: --shelf) {
  #supports .anchor::after { content: "yes"; color: #1a7f37; }
}
@supports (display: teleport) {
  #supports .teleport::after { content: "yes"; color: #1a7f37; }
}
```

**What the code does**

- **Line 1**: The fallback, written first: every item ends with the word no, in red.
- **Lines 3-5**: A query with a property and a value in parentheses. If the browser understands display grid, the first item is changed to yes.
- **Lines 6-8**: A query for a selector instead of a property, written with the word selector.
- **Lines 9-11**: A query for anchor positioning, a feature that Baseline lists as Limited availability.
- **Lines 12-14**: A query for a value that does not exist in any browser.

This is the answer of the one browser that takes these screenshots, a recent Chromium. It knows anchor positioning, yet Baseline still calls that feature limited, because Baseline counts every major browser and not only this one.

![Three features this browser knows, and one value that no browser knows.](figures/fig-08.jpg)

*Three features this browser knows, and one value that no browser knows.*

## Try it yourself

Look up `text-wrap: balance` on MDN and find its Baseline status at the top of the page. Then write a heading rule that uses it inside an `@supports` block, with ordinary styles outside the block as the fallback. Finally, rewrite one component from your portfolio stylesheet as a single nested block.

## Common mistakes

- Trusting your own browser. A feature working on your machine tells you about one browser. Baseline tells you about all of them, so check it before the feature goes into a real site.
- Nesting four or five levels deep because it is easy. Every level adds to the selector the browser builds, and long selectors are hard to override. Two levels is a good limit.
- Leaving some rules outside every layer and expecting the layers to beat them. Rules that are in no layer win over all layered rules. Once you use layers, put everything in one.

## What's next

- Check a feature's Baseline status before you rely on it: Widely available is safe, Newly available needs a fallback, Limited should wait.
- Nesting groups a component's rules, layers decide which group wins, and logical properties follow the direction of the text.
- `@supports` applies a block only where a feature exists, so write the fallback first.

You now have a lot of CSS to work with, and a growing stylesheet brings its own problems. The next lesson is about keeping styles organized as they grow, and about finding the cause when a style does not do what you expected.

---

The code from this lesson is in this folder: [`index.html`](index.html), [`layers.css`](layers.css), [`logical.css`](logical.css), [`nesting.css`](nesting.css), [`supports.css`](supports.css).

← [Animations](../../3-css/48-animations) · [Contents](../../README.md) · [Organizing and debugging CSS](../../3-css/50-css-architecture-and-debugging) →
