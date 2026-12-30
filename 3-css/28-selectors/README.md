# Selectors

Lesson 28 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/28-selectors)

[![Watch the video: Selectors](figures/video.jpg)](https://www.youtube.com/watch?v=nF7AUcUPP7k)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=nF7AUcUPP7k)** · 15 min · available from 23 January 2027, 12:00 UTC

> In this lesson you'll target exactly the elements you mean with type, class, id, and attribute selectors and combinators.

## What you'll learn

- Select elements by tag name, by class, and by id
- Combine selectors to say "this inside that" or "this right after that"
- Match elements by an attribute or by part of its value
- Read a selector aloud and predict what it will match
- Choose a class over a tag name or an id for most styling

## Concept

A selector is the aim of a rule. Aim too wide and you repaint things you never meant to touch; aim too narrow and you write the same rule ten times. Think of a teacher speaking to a classroom: "everyone", "everyone with a blue badge", or one student by name.

| Selector  | Written   | Matches                           |
|-----------|-----------|-----------------------------------|
| Type      | `p`       | Every element with that tag name  |
| Class     | `.price`  | Every element carrying that class |
| Id        | `#notice` | The one element with that id      |
| Universal | `*`       | Every element on the page         |

A class is a label you invent. You write it in the HTML with the `class` attribute and select it in CSS with a dot in front. Many elements can share one class, and one element can carry several, separated by spaces.

| In the HTML          | Selectors that match it             |
|----------------------|-------------------------------------|
| `class="book"`       | `.book`                             |
| `class="book sale"`  | `.book`, `.sale`, and `.book.sale`  |
| `class="price"`      | `.price`                            |

An id names one element, and a page may use each id only once. You already use ids as targets for in-page links and for form labels. For styling, a class is nearly always the better tool, because a style is something you will want to use again.

| Question              | Class             | Id                        |
|-----------------------|-------------------|---------------------------|
| Written in CSS with   | A dot             | A hash sign               |
| How many per page     | As many as you like | One element per name    |
| Best used for         | Styling           | Link targets and labels   |

Selectors can also describe where an element sits, and for that you need the family words. A page is a tree. An element directly inside another is its `child`, anything deeper is a `descendant`, and elements that share a parent are `siblings`.

```mermaid
flowchart TD
  M[main] --> H[h1]
  M --> N["p (the notice)"]
  M --> A[article]
  A --> T[h2]
  A --> P[p]
  P --> S[span]
```

*The span is a child of p, and a descendant of article and main.*

A `combinator` is the character between two selectors that says how they are related. A space means anywhere inside. The other three are stricter, and each of them reads from left to right, ending at the element that actually gets styled.

| Written    | Name         | Matches                                |
|------------|--------------|----------------------------------------|
| `nav a`    | Descendant   | An `a` anywhere inside a `nav`         |
| `main > p` | Child        | A `p` directly inside `main`           |
| `h2 + p`   | Next sibling | The `p` that comes right after an `h2` |
| `h2 ~ p`   | Later siblings | Every `p` after an `h2`, same parent |

Square brackets select by attribute. You can ask whether the attribute is present at all, whether its value is exactly something, or whether the value starts or ends a certain way. This is how you style all email fields or all links to PDF files without adding a class to each.

| Written             | Matches elements whose            |
|---------------------|-----------------------------------|
| `[required]`        | `required` attribute is present   |
| `[type="email"]`    | `type` is exactly `email`         |
| `[href^="https"]`   | `href` starts with `https`        |
| `[href$=".pdf"]`    | `href` ends with `.pdf`           |

Two more pieces of punctuation finish the set. A comma means "and also", so one rule serves several selectors. Writing two selectors with nothing between them means "both at once" on the same element. One space changes that meaning completely.

| Written    | Reads as                                 |
|------------|------------------------------------------|
| `h1, h2`   | Every `h1`, and also every `h2`          |
| `p.price`  | A `p` that has the class `price`         |
| `p .price` | Anything with class `price` inside a `p` |

In practice, most of your selectors will be a single class such as `.price`, sometimes with one combinator as in `nav a`. Short selectors are easier to read and easier to reuse. A selector five parts long works only on one exact page structure and breaks when the HTML changes.

## Code

This is the page for the whole lesson: a cut-down Harbor Books catalog. Look for the hooks a selector can use: tag names, two classes, one id, and three links with different addresses.

```html
<!-- catalog.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Catalog - Harbor Books</title>
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <nav><a href="index.html">Home</a> <a href="catalog.html">Catalog</a></nav>
    <main>
      <h1>Catalog</h1>
      <p id="notice">Free delivery this week.</p>
      <article class="book">
        <h2>Dune</h2>
        <p>Frank Herbert <span class="price">$12.99</span></p>
      </article>
      <article class="book sale">
        <h2>Frankenstein</h2>
        <p>Mary Shelley <span class="price">$8.75</span></p>
      </article>
    </main>
    <footer>
      <p><a href="https://maps.example/quay">Map</a> <a href="hours.pdf">Opening hours</a></p>
    </footer>
  </body>
</html>
```

**What the code does**

- **Line 9**: A nav with two links.
- **Lines 11-12**: Inside main, the page heading and a paragraph with the id notice. That paragraph sits directly inside main.
- **Lines 13-16**: The first book, an article with the class book. Its paragraph holds the author and a span with the class price.
- **Lines 17-20**: The second book carries two classes, book and sale, separated by a space.
- **Lines 22-24**: The footer holds one more paragraph and two more links: one to another site, one to a PDF file.

Each stylesheet in this lesson starts fresh, so every screenshot shows the effect of only the rules beside it. The first one is empty.

```css
/* styles.css */
/* No rules yet */
```

The page with the browser's defaults. Every paragraph looks the same and every link looks the same, whatever job it has.

![The catalog before any selector is used.](figures/fig-02.jpg)

*The catalog before any selector is used.*

Start with type selectors, the kind from the previous lesson. Two rules: one for every `h2`, one for every `p`.

```css
/* styles.css */
h2 {
  color: darkslateblue;
}

p {
  color: crimson;
}
```

**What the code does**

- **Lines 1-3**: Every second-level heading on the page, both book titles.
- **Lines 5-7**: Every paragraph, wherever it is and whatever it is for.

The `p` rule reached four paragraphs: the notice, both author lines with their prices, and the footer. The footer links stayed blue because the browser gives links a color of their own.

![A type selector matches every element with that tag.](figures/fig-03.jpg)

*A type selector matches every element with that tag.*

Classes aim better. One rule for everything labeled `price`, and one for anything labeled `sale`.

```css
/* styles.css */
.price {
  color: seagreen;
  font-weight: bold;
}

.sale {
  background-color: lemonchiffon;
}
```

**What the code does**

- **Lines 1-4**: The dot means class. Both spans with the class price turn green and bold, and nothing else does.
- **Lines 6-8**: Only one element has the class sale, the second article, so it alone gets the pale yellow background.

Both prices are green and bold, and the Frankenstein block has a yellow background. The notice and the footer were not touched, because they do not carry either class.

![Class selectors match only the elements you labeled.](figures/fig-04.jpg)

*Class selectors match only the elements you labeled.*

Next, an id selector and a group. The hash sign selects the one element whose id is `notice`, and the comma lets two headings share one rule.

```css
/* styles.css */
#notice {
  background-color: lavender;
  font-size: 22px;
}

h1, h2 {
  color: darkslateblue;
}
```

**What the code does**

- **Lines 1-4**: The hash sign means id. One element on the page can match, the delivery notice.
- **Lines 6-8**: A comma-separated list. The rule applies to every h1 and also to every h2, so the color is written once.

The notice is larger with a lavender background, and all three headings share one color from one rule.

![One id, and one rule shared by two selectors.](figures/fig-05.jpg)

*One id, and one rule shared by two selectors.*

Now the combinators, which select by position. Read each selector from left to right and style the last thing named.

```css
/* styles.css */
nav a {
  font-size: 24px;
}

main > p {
  background-color: lavender;
}

h2 + p {
  font-style: italic;
}

.sale h2 {
  color: crimson;
}
```

**What the code does**

- **Lines 1-3**: A space. Links anywhere inside the nav, and not the links in the footer.
- **Lines 5-7**: A greater-than sign. Paragraphs directly inside main. The author paragraphs are inside an article first, so they are grandchildren and do not match.
- **Lines 9-11**: A plus sign. The paragraph that comes immediately after an h2 and shares its parent, which is each author line.
- **Lines 13-15**: A class and a type with a space between them. An h2 anywhere inside something with the class sale.

Four rules, four different aims. The two nav links grew and the footer links did not, only the notice got the background, both author lines are italic, and only the sale title is red.

![Combinators select by where an element sits.](figures/fig-06.jpg)

*Combinators select by where an element sits.*

Last, attribute selectors, tried on the two footer links. Neither link has a class; the rules look at where each `href` points.

```css
/* styles.css */
a[href^="https"] {
  color: crimson;
}

a[href$=".pdf"] {
  font-weight: bold;
  background-color: lemonchiffon;
}
```

**What the code does**

- **Lines 1-3**: A caret and an equals sign mean starts with. Links whose address begins with https, which here means links that leave the site.
- **Lines 5-8**: A dollar sign and an equals sign mean ends with. Links to a file whose name ends in .pdf.

Only the footer is shown here, enlarged. The Map link is red because its address starts with `https`, and the opening hours link is bold on yellow because it ends in `.pdf`.

![Attribute selectors read the value of href.](figures/fig-07.jpg)

*Attribute selectors read the value of href.*

## Try it yourself

Take the catalog page from this lesson and add a third book with the classes `book` and `sale`. Write one rule that makes every price inside a sale book crimson, without changing the price of Dune. Then write a rule that styles the Catalog link in the `nav` by its `href`, and no other link.

## Common mistakes

- Putting a space where none belongs. `p.price` is a paragraph with that class; `p .price` is something with that class inside a paragraph. If a rule matches nothing, read the selector aloud with the space as "inside".
- Forgetting the dot, or writing it in the HTML. In CSS, `price` with no dot looks for a tag named price, which does not exist. In HTML the attribute is `class="price"`, with no dot.
- Reaching for an id to style something. It works until you need the same look twice, and then the id cannot be reused. Give the element a class and keep ids for link targets and labels.

## What's next

- A type selector matches every tag of that name, a class matches what you labeled, and an id matches one element.
- Combinators select by position: a space for anywhere inside, `>` for directly inside, `+` for right after.
- Most selectors should be one class; keep them short so the HTML can change without breaking the CSS.

In this lesson every stylesheet was kept free of disagreement. On a real page two rules often match the same element and set the same property to different values. The next lesson explains how the browser picks the winner.

---

The code from this lesson is in this folder: [`catalog.html`](catalog.html), [`styles.css`](styles.css).

← [How CSS works](../../3-css/27-how-css-works) · [Contents](../../README.md) · [The cascade, specificity, and inheritance](../../3-css/29-cascade-specificity-inheritance) →
