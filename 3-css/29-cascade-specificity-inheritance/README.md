# The cascade, specificity, and inheritance

Lesson 29 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/29-cascade-specificity-inheritance)

[![Watch the video: The cascade, specificity, and inheritance](figures/video.jpg)](https://www.youtube.com/watch?v=k_NEXX36s48)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=k_NEXX36s48)** · 15 min · available from 24 January 2027, 00:00 UTC

> In this lesson you'll learn why one rule beats another, how specificity is scored, and what children inherit, so a style that will not apply stops being a mystery.

## What you'll learn

- Explain how the browser picks one value when several rules disagree
- Score a selector's specificity and predict which of two rules wins
- Use source order to break a tie on purpose
- Tell which properties a child inherits from its parent and which it does not
- Work out why a style is not applying, without reaching for `!important`

## Concept

Two rules often match the same element and set the same property to different values. The browser cannot show both, so it runs a fixed tie-break called the `cascade`. It works like a league table: compare on the first measure, and look at the next one only when the first is a draw.

```mermaid
flowchart LR
  A[1. Where it comes from] --> B[2. Specificity]
  B --> C[3. Order in the file]
  C --> D([One winning value])
```

*The next step is consulted only when the one before it is a tie.*

The contest is held separately for every property of every element. A rule does not win or lose as a whole. One rule can win the color of a paragraph while another rule wins its size, and both results end up on the page together.

| Property    | Rule A says | Rule B says | The element gets |
|-------------|-------------|-------------|------------------|
| `color`     | green       | red         | One of them      |
| `font-size` | 32 pixels   | nothing     | 32 pixels        |

The first step is where a declaration comes from. The browser's built-in stylesheet is the weakest source, so anything you write beats it. That is why your rules could replace the default heading size and link color without any effort.

| Source                 | Example                 | Strength |
|------------------------|-------------------------|----------|
| Browser's stylesheet   | Links are blue          | Weakest  |
| Your stylesheet        | `a { color: crimson; }` | Beats it |

Most contests are between two of your own rules, and those are settled by `specificity`: a score for how precisely the selector aims. The score has three columns. Count the ids in the selector, then the classes, then the tag names. Attribute selectors count as classes.

| Selector        | Ids | Classes | Tags |
|-----------------|-----|---------|------|
| `p`             | 0   | 0       | 1    |
| `.price`        | 0   | 1       | 0    |
| `main p.price`  | 0   | 1       | 2    |
| `.sale .price`  | 0   | 2       | 0    |
| `#dune-price`   | 1   | 0       | 0    |

Compare two scores from the left, the way a medal table is read: golds first, and silvers only matter when the golds are level. One id beats any number of classes, and one class beats any number of tag names.

| Contest                           | Scores           | Winner         |
|-----------------------------------|------------------|----------------|
| `.price` against `p`              | 0-1-0 and 0-0-1  | `.price`       |
| `.sale .price` against `.price`   | 0-2-0 and 0-1-0  | `.sale .price` |
| `#dune-price` against `main p.price` | 1-0-0 and 0-1-2 | `#dune-price` |

When two declarations have the same score, order decides: the one written later wins. This is the only step where the position of a rule in the file matters, and it is how you are meant to override things, by writing the special case after the general one.

```mermaid
flowchart LR
  A["Line 1: .price is green"] --> B["Line 6: .price is red"]
  B --> C([Same score, so red wins])
```

*Equal specificity, later rule wins.*

Two things sit above normal selectors. A `style` attribute on the tag beats every selector in a stylesheet. Adding `!important` to a declaration beats even that. Both feel like a fix, and both make the next change harder, because the only thing that beats `!important` is another `!important`.

| Tool                | It beats                     | The cost                      |
|---------------------|------------------------------|-------------------------------|
| A `style` attribute | Any selector in a stylesheet | Cannot be reused or overridden from the file |
| `!important`        | Everything not marked with it | Starts a contest nobody wins |

`Inheritance` is a separate idea. When no rule at all sets a property on an element, some properties take their value from the parent, the way a child takes the family name. Properties about text are inherited. Properties about the box around the text are not.


| Inherited from the parent | Not inherited      |
|---------------------------|--------------------|
| `color`                   | `background-color` |
| `font-family`             | `border`           |
| `font-size`               | `width`            |
| `font-weight`             | `margin`           |

An inherited value is the weakest of all. Any declaration aimed straight at the element beats it, even one from the browser's stylesheet. That is why a link stays blue inside a gray paragraph. The keyword `inherit` asks for the parent's value on purpose.

```mermaid
flowchart TD
  B["body: color is gray"] --> P["p: no rule, inherits gray"]
  P --> S["strong: no rule, inherits gray"]
  P --> A["a: browser says blue, so blue"]
```

*Inheritance fills in only where no rule spoke.*

## Code

One small page serves the whole lesson: the Dune page from Harbor Books. The price paragraph has a class and an id, so selectors of different strength can all aim at it.

```html
<!-- book.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Dune - Harbor Books</title>
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <main>
      <h1>Dune</h1>
      <p>By Frank Herbert. <a href="catalog.html">Back to the catalog</a></p>
      <p class="price" id="dune-price">$12.99</p>
      <p class="note">In stock. <strong>Ships tomorrow.</strong></p>
    </main>
  </body>
</html>
```

**What the code does**

- **Lines 9-10**: Everything sits inside main: the title, then a paragraph with the author and a link.
- **Line 11**: The price. It can be selected as a p, by the class price, or by the id dune-price.
- **Line 12**: A note with a strong element inside it, which will matter for inheritance.

Start with a tie. Two rules use the same selector, `.price`, so their scores are equal and only order can separate them.

```css
/* styles.css */
.price {
  color: seagreen;
  font-size: 32px;
}

.price {
  color: crimson;
}
```

**What the code does**

- **Lines 1-4**: The first rule sets two properties on the price: a color and a size.
- **Lines 6-8**: The second rule has the same selector and sets the color again. It says nothing about size.

The price is red, from the later rule, and still 32 pixels, from the earlier one. The later rule won the color and never competed for the size.

![Equal specificity. The later declaration wins, one property at a time.](figures/fig-04.jpg)

*Equal specificity. The later declaration wins, one property at a time.*

Now make the later rule weaker. A type selector, `p`, is written after the class and tries to turn every paragraph gray.

```css
/* styles.css */
.price {
  color: seagreen;
  font-size: 32px;
}

p {
  color: gray;
}
```

**What the code does**

- **Lines 1-4**: A class selector. Its score is 0-1-0.
- **Lines 6-8**: A type selector, written later. Its score is 0-0-1, which is lower.

The other two paragraphs turned gray, but the price stayed green. Specificity is checked before order, so being last did not help the weaker selector.

![A class beats a tag name, wherever each is written.](figures/fig-05.jpg)

*A class beats a tag name, wherever each is written.*

Three rules now compete for the price, each with a different score. The strongest is written first and the weakest last.

```css
/* styles.css */
#dune-price {
  color: darkslateblue;
}

main p.price {
  color: crimson;
}

.price {
  color: seagreen;
  font-size: 32px;
}
```

**What the code does**

- **Lines 1-3**: An id selector. One id, so 1-0-0.
- **Lines 5-7**: A long selector with one class and two tag names, 0-1-2. Longer does not mean stronger.
- **Lines 9-12**: The single class, 0-1-0. It loses the color to both rules before it and still supplies the size.

The price is dark blue. One id outweighs a class and two tag names together, and the order of the three rules never came into it.

![One id beats any number of classes and tags.](figures/fig-06.jpg)

*One id beats any number of classes and tags.*

This is `!important`. It goes after the value, before the semicolon, and lifts that one declaration above every normal declaration.

```css
/* styles.css */
#dune-price {
  color: darkslateblue;
}

.price {
  color: seagreen !important;
  font-size: 32px;
}
```

**What the code does**

- **Lines 1-3**: The id rule that won a moment ago.
- **Lines 5-8**: The class rule again, with its color marked important. The size on the next line is an ordinary declaration.

Green wins over the id. It works, and that is the trouble: the next person who needs a different color here has to use `!important` too.

![An important declaration beats a stronger selector.](figures/fig-07.jpg)

*An important declaration beats a stronger selector.*

Now inheritance. Three properties are set on `body` and one on `main`. No rule mentions the paragraphs, the heading, or the `strong`. The `border` property draws a line around an element's box.

```css
/* styles.css */
body {
  font-family: Verdana, sans-serif;
  color: darkslategray;
  font-size: 20px;
}

main {
  border: 4px solid darkslateblue;
}
```

**What the code does**

- **Lines 1-5**: Font, text color, and text size, all on body. All three are inherited properties.
- **Lines 7-9**: A border on main. Border is not inherited.

Every piece of text took the font and the gray from `body`, down through `main` to the `strong`. The border appears once, around `main`, and no child drew one of its own. The link is still blue.

![Text properties are inherited. The border is not.](figures/fig-08.jpg)

*Text properties are inherited. The border is not.*

The link ignored the inherited gray because the browser's stylesheet colors links directly. One more rule asks the link to take its parent's color after all.

```css
/* styles.css */
body {
  font-family: Verdana, sans-serif;
  color: darkslategray;
  font-size: 20px;
}

main {
  border: 4px solid darkslateblue;
}

a {
  color: inherit;
}
```

**What the code does**

- **Lines 1-9**: The same two rules as before.
- **Lines 11-13**: The keyword inherit means use whatever my parent has for this property. It is your rule, so it beats the browser's blue.

The link is now the same gray as the sentence around it, and it keeps its underline, so it can still be recognized as a link.

![The inherit keyword asks for the parent's value.](figures/fig-09.jpg)

*The inherit keyword asks for the parent's value.*

## Try it yourself

Using the page from this lesson, write three rules that all set the `color` of the price: one with `p`, one with `.price`, one with `#dune-price`. Before you reload, write down the score of each and predict the color. Then reorder the three rules in the file and check that the result does not change.

## Common mistakes

- Fixing a style that will not apply by adding `!important`. It hides the real cause, which is a more specific selector somewhere else. Find that selector and either lower its score or match it.
- Making a selector longer to win. `main article p.price` beats `.price` today and then has to be beaten by something even longer tomorrow. Keep scores low and let order do the overriding.
- Expecting every property to pass down. A `border` or a `margin` set on a parent does not appear on its children. If a text property did not pass down, look for a rule on the child, including the browser's own.

## What's next

- The cascade checks the source first, then specificity, then order, separately for each property.
- Specificity is counted as ids, then classes, then tag names, and compared from the left.
- Text properties are inherited when no rule sets them; box properties are not.

The border in the last screenshots was drawn around a box you could not see until then. Every element on a page is such a box, with its own layers of spacing. The next lesson opens it up.

---

The code from this lesson is in this folder: [`book.html`](book.html), [`styles.css`](styles.css).

← [Selectors](../../3-css/28-selectors) · [Contents](../../README.md) · [The box model](../../3-css/30-box-model) →
