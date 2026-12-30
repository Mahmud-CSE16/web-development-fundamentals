# How CSS works

Lesson 27 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/27-how-css-works)

[![Watch the video: How CSS works](figures/video.jpg)](https://www.youtube.com/watch?v=RxxcnplKCKY)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=RxxcnplKCKY)** · 15 min · available from 23 January 2027, 00:00 UTC

> In this lesson you'll attach a stylesheet to a page, write your first rules, and understand how a selector, a property, and a value fit together.

## What you'll learn

- Explain what CSS is for and why it lives apart from the HTML
- Read a CSS rule and name its selector, property, and value
- Attach a stylesheet to a page with a `link` element
- Tell apart the three places CSS can be written and pick the right one
- Find a rule that silently failed because of a typing mistake

## Concept

`CSS` stands for Cascading Style Sheets. It is the language that tells the browser how a page should look: colors, fonts, sizes, spacing, and where things sit. HTML says what each piece of content is, and CSS says how it is presented.

| HTML says                   | CSS says                          |
|-----------------------------|-----------------------------------|
| This is the main heading    | Make it large and dark blue       |
| This is a paragraph         | Set it in a serif font            |
| This is a list of books     | Give each item more room          |

A page with none of your CSS is still styled. Every browser carries a small built-in stylesheet, which is why a heading is already big and bold and a link is already blue. It is like a new apartment painted white: usable from day one, and you repaint it to make it yours.

| Element | What the browser does by default     |
|---------|--------------------------------------|
| `h1`    | Large, bold text                     |
| `p`     | Normal text with a gap above and below |
| `a`     | Blue and underlined                  |
| `body`  | A small gap around the whole page    |

CSS is written as rules. A rule starts with a `selector`, which picks the elements to style, followed by curly braces. Inside the braces are `declarations`. Each declaration is a `property`, a colon, a `value`, and a semicolon.

| Part        | In `h1 { color: darkslateblue; }` | Its job                     |
|-------------|-----------------------------------|-----------------------------|
| Selector    | `h1`                              | Which elements              |
| Property    | `color`                           | Which feature of them       |
| Value       | `darkslateblue`                   | What to set it to           |
| Declaration | `color: darkslateblue;`           | One property with its value |

The browser works through a stylesheet one rule at a time. For each rule it finds every element on the page that the selector matches, and gives all of them the declarations inside. One rule can restyle a hundred elements, which is the whole point of writing a selector instead of styling tags one by one.

```mermaid
flowchart TD
  A[Read one rule] --> B[Find every element the selector matches]
  B --> C[Give each one the declarations]
  C --> D[Move to the next rule]
```

*What the browser does with each rule in a stylesheet.*

There are three places to write CSS. They all use the same properties and values, and they differ in how much of the site one piece of CSS can reach.

| Way      | Where it is written                 | Reaches               |
|----------|-------------------------------------|-----------------------|
| External | A `.css` file, attached with `link` | Every page that links it |
| Internal | A `style` element in the `head`     | That one page         |
| Inline   | A `style` attribute on one tag      | That one element      |

The external file is the one you will use almost always. One stylesheet dresses every page of a site, so a color changed in one place changes everywhere, the way one dress code covers a whole team. The browser also downloads the file once and reuses it for every page.

```mermaid
flowchart LR
  S(["styles.css"]) --> A["index.html"]
  S --> B["catalog.html"]
  S --> C["book.html"]
  S --> D["contact.html"]
```

*One stylesheet, four pages, one look.*

CSS never stops on a mistake. If the browser meets a declaration it does not understand, it skips that one declaration and carries on with the next. There is no error message on the page, so a misspelled property looks exactly like a rule that was never written.

```mermaid
flowchart LR
  A[Next declaration] --> B{Does the browser understand it?}
  B -- yes --> C[Apply it]
  B -- no --> D[Skip it, say nothing]
  C --> A
  D --> A
```

*A bad declaration is dropped. Everything around it still works.*

You can leave notes in a stylesheet. Anything between `/*` and `*/` is a comment, and the browser ignores it. CSS has only this one comment style, and it works on one line or across many.

## Code

Start with a page that has no CSS of its own. This is the Harbor Books home page, cut down to two headings, two paragraphs, and a short list.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Books</title>
  </head>
  <body>
    <h1>Harbor Books</h1>
    <p>Independent bookshop by the water.</p>
    <h2>Featured this week</h2>
    <ul>
      <li>Dune</li>
      <li>Frankenstein</li>
    </ul>
    <p>Open every day, 9 to 6.</p>
  </body>
</html>
```

**What the code does**

- **Lines 1-6**: The usual opening and a head with two things in it, the character set and the title. Nothing here mentions style.
- **Lines 7-16**: The body: a main heading, the tagline, a smaller heading, a list of two books, and the opening hours.

This is the page with only the browser's built-in styles. Black text, a white background, a serif font, and headings that are already larger than the paragraphs.

![The page before any CSS of ours.](figures/fig-04.jpg)

*The page before any CSS of ours.*

Now attach a stylesheet. The page gets one new line in its `head`: a `link` element whose `rel` says the file is a stylesheet and whose `href` says where it is.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Books</title>
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <h1>Harbor Books</h1>
    <p>Independent bookshop by the water.</p>
    <h2>Featured this week</h2>
    <ul>
      <li>Dune</li>
      <li>Frankenstein</li>
    </ul>
    <p>Open every day, 9 to 6.</p>
  </body>
</html>
```

**What the code does**

- **Line 6**: The only new line. The rel attribute names the relationship, this file is my stylesheet, and href is a path to it, written the same way as the path in a link or an image.
- **Lines 8-17**: The body is untouched. Not one tag in the content changes when the look changes.

The stylesheet is a plain text file that ends in `.css`. It begins with a single rule.

```css
/* styles.css */
h1 {
  color: darkslateblue;
}
```

One rule, one declaration, and the main heading changes color. Everything the selector does not match is left alone.

![One rule in styles.css colors the h1.](figures/fig-05.jpg)

*One rule in styles.css colors the h1.*

A real stylesheet has many rules, and a rule can hold many declarations. This version sets the look of the whole page on `body`, then adjusts the headings and the list items.

```css
/* styles.css */
/* The whole page */
body {
  font-family: Verdana, sans-serif;
  color: darkslategray;
  background-color: lavender;
}

h1 {
  color: darkslateblue;
  font-size: 48px;
}

h2 {
  color: darkslateblue;
}

li {
  font-size: 22px;
}
```

**What the code does**

- **Line 1**: A comment. The browser skips it; it is there for the next person who opens the file.
- **Lines 2-6**: Three declarations for body. The font family lists a font and a fallback kind, color is the color of text, and background-color fills the area behind it.
- **Lines 8-11**: The main heading gets its own color and a size of 48 pixels. Its own color beats the one it would have taken from body.
- **Lines 13-15**: The smaller heading matches the main one in color and keeps the browser's size.
- **Lines 17-19**: Every list item, however many the page has, is set to 22 pixels.

Same HTML, new look. The paragraphs have no rule of their own, yet they changed font and color, because text settings on `body` are passed down to what is inside it.

![The full stylesheet applied to the same HTML.](figures/fig-06.jpg)

*The full stylesheet applied to the same HTML.*

Here is the reason to keep CSS in its own file. A second page, the catalog, links the same `styles.css` and adds no style of its own.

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
    <h1>Catalog</h1>
    <h2>Classics</h2>
    <ul>
      <li>War and Peace</li>
      <li>Pride and Prejudice</li>
      <li>Moby-Dick</li>
    </ul>
  </body>
</html>
```

**What the code does**

- **Line 6**: The same link line as the home page. That is all this page needs to do to get the look.
- **Lines 8-16**: Different content: another heading, another list, three other books.

The catalog comes out in the same font, colors, and sizes as the home page, and nobody wrote a line of CSS for it.

![A second page dressed by the same file.](figures/fig-07.jpg)

*A second page dressed by the same file.*

The other two ways look like this. A `style` element in the `head` holds rules for this page only, and a `style` attribute holds declarations for one element, with no selector and no braces.

```html
<!-- sale.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Sale - Harbor Books</title>
    <style>
      h1 { color: crimson; }
    </style>
  </head>
  <body>
    <h1>Summer sale</h1>
    <p style="color: seagreen; font-size: 28px;">Every classic is 20% off.</p>
    <p>Ends Sunday.</p>
  </body>
</html>
```

**What the code does**

- **Lines 6-8**: Internal CSS. A complete rule, selector and braces included, written inside a style element. It works on this page and nowhere else.
- **Line 12**: Inline CSS. Only declarations, in an attribute, and they style this one paragraph.
- **Line 13**: The next paragraph gets none of it. To match, it would need the same attribute copied onto it.

Both work. The heading is red from the internal rule and the first paragraph is large and green from its attribute, while the second paragraph stays plain.

![Internal and inline CSS on one page.](figures/fig-08.jpg)

*Internal and inline CSS on one page.*

Last, a stylesheet with three typing mistakes in it. Read it before looking at the result and guess which declarations survive.

```css
/* styles.css */
h1 {
  colour: crimson;
  font-size: 48px;
}

h2 {
  color: darkslatebleu;
}

li {
  font-size: 22px
  color: seagreen;
}
```

**What the code does**

- **Line 2**: The property is spelled the British way. CSS only knows color, so this declaration is dropped.
- **Line 3**: This one is fine, and it still applies. A bad neighbor does not take it down.
- **Line 7**: The property is right and the value is misspelled. No such color exists, so the declaration is dropped.
- **Lines 11-12**: The semicolon is missing after 22px. The browser reads both lines as one long, meaningless value for font-size and drops the lot.

The home page again, with the broken stylesheet. The main heading is large but black, the smaller heading is untouched, and the list items are neither bigger nor green. The browser reported nothing.

![Three mistakes, no error message.](figures/fig-09.jpg)

*Three mistakes, no error message.*

## Try it yourself

Make a folder with `index.html` and `styles.css` from this lesson and open the page in your browser. Add a rule for `p` that changes its color and its `font-size`, save, and reload. Then misspell one property on purpose and reload again, so you know what a silent failure looks like.

## Common mistakes

- Leaving out a semicolon. The browser glues that declaration to the next one and drops both, so two things stop working and neither line looks wrong on its own.
- Getting the `link` line slightly wrong. Without `rel="stylesheet"`, or with an `href` that points at the wrong folder, the page loads with no styles and no warning. Check the path the way you would check an image path.
- Styling everything with `style` attributes. It works on one element, then has to be copied to every other element and every other page, and one color change becomes fifty edits.

## What's next

- A rule is a selector plus declarations, and a declaration is a property, a colon, a value, and a semicolon.
- Keep CSS in an external file attached with `link`, so one stylesheet styles every page.
- The browser skips what it cannot read and says nothing, so check spelling and semicolons first.

Every rule in this lesson picked elements by tag name, which styles all of them at once. The next lesson is about selectors: how to pick one element, a group you named, or elements in a certain place.

---

The code from this lesson is in this folder: [`catalog.html`](catalog.html), [`index.html`](index.html), [`sale.html`](sale.html), [`styles.css`](styles.css).

← [Project: a multi-page website](../../2-html/26-project-html-site) · [Contents](../../README.md) · [Selectors](../../3-css/28-selectors) →
