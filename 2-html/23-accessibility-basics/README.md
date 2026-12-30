# Accessibility basics

Lesson 23 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/23-accessibility-basics)

[![Watch the video: Accessibility basics](figures/video.jpg)](https://www.youtube.com/watch?v=4Upx5M-mS4A)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=4Upx5M-mS4A)** · 14 min · available from 17 January 2027, 12:00 UTC

> In this lesson you'll make a page usable with a keyboard and a screen reader using landmarks, labels, alt text, and skip links, and learn the first rule of ARIA.

## What you'll learn

- Explain what the accessibility tree is and who depends on it
- Give a page landmarks so a listener can jump straight to a region
- Give every image, link, and form field a name that makes sense when heard
- Operate a page with the keyboard and add a skip link
- Apply the first rule of ARIA

## Concept

Accessibility means a page works for everyone, including people who do not use it the way you do. Some never see the screen, some never touch a mouse, some enlarge everything. It is often shortened to a11y: an a, eleven letters, a y.

| Visitor                 | How they use a page                   |
|-------------------------|---------------------------------------|
| Blind or low vision     | A screen reader speaks the page aloud |
| Cannot use a mouse      | Keyboard only, mostly the Tab key     |
| Hands are busy or hurt  | Voice commands: "click Sign up"       |
| Reads small text poorly | Zooms the page to 200 percent         |

A screen reader does not look at the pixels. From your HTML the browser builds a second structure next to the visible page, the `accessibility tree`, and that is what assistive software reads. You write one file and the browser produces both.

```mermaid
flowchart LR
  A[Your HTML] --> B(Browser)
  B --> C[Pixels on the screen]
  B --> D[Accessibility tree]
  C --> E([Someone looking])
  D --> F([Someone listening])
```

*A diagram: one HTML file, two results, two kinds of visitor.*

Each item in that tree has a role and a name. The role says what kind of thing it is, and it comes from the element you chose. The name says which one it is, and it comes from text you wrote. A screen reader speaks both: "Sign up, button".

| You write                      | Role       | Name comes from     |
|--------------------------------|------------|---------------------|
| `<button>Sign up</button>`     | button     | The text inside     |
| `<a href="book.html">`         | link       | The text inside     |
| `<img alt="The cover of Dune">` | image      | The `alt` attribute |
| `<input id="email">`           | text field | Its `label`         |
| `<h1>`                         | heading 1  | The text inside     |

The structural elements become `landmarks`: named regions a listener can jump between with one key, the way you glance at the top or the bottom of a page. A page built only from `div` elements has none, so the only way through it is to listen from the first word.

| Element at the top level | Landmark     | Holds                     |
|--------------------------|--------------|---------------------------|
| `header`                 | banner       | Site name and navigation  |
| `nav`                    | navigation   | Links to other pages      |
| `main`                   | main         | The content of this page  |
| `footer`                 | content info | Address, small print      |

A keyboard user moves with a handful of keys. The element that will receive the next key press has `focus`, and the browser draws a ring around it. Only links, buttons, and form fields take focus, because those are the things you can act on.

| Key           | What it does                         |
|---------------|--------------------------------------|
| Tab           | Moves focus to the next control      |
| Shift and Tab | Moves focus to the previous one      |
| Enter         | Follows a link or presses a button   |
| Space         | Presses a button, ticks a checkbox   |

Focus moves in the order the elements appear in your HTML file, not in the order they appear on screen. So the order of the source is the order of the page for a keyboard user, and you should write it in the order it is meant to be read.

```mermaid
flowchart LR
  A[Skip link] --> B[Home]
  B --> C[Catalog]
  C --> D[Contact]
  D --> E[Dune link]
  E --> F[Email field]
  F --> G[Sign up]
```

*A diagram of the Tab order of this lesson's finished page.*

Every page of a site repeats the navigation, and a keyboard user has to Tab through all of it on every page. A `skip link` fixes that. It is an ordinary link, the first thing in the `body`, that points at the `id` of `main`.

```mermaid
flowchart LR
  A[Tab once: skip link] -- Enter --> E[main]
  A -- Tab --> B[Home]
  B --> C[Catalog]
  C --> D[Contact]
  D --> E
```

*A diagram: the skip link is a shortcut around the navigation.*

ARIA is a set of attributes, `role` and the ones starting with `aria-`, that change what the accessibility tree says. They change the tree only: they add no behavior. So the first rule of ARIA is this: if a native HTML element already does the job, use the element and add no ARIA.

| Markup                | Announced as button | Reached with Tab | Enter and Space work |
|-----------------------|---------------------|------------------|----------------------|
| `<div>`               | no                  | no               | no                   |
| `<div role="button">` | yes                 | no               | no                   |
| `<button>`            | yes                 | yes              | yes                  |

## Code

This page looks acceptable, and that is the problem. It is built from `div` elements, its image has no `alt`, its field has no `label`, and its Sign up control is a `div` waiting to be styled as a button.

```html
<!-- before.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Books</title>
  </head>
  <body>
    <div>
      <a href="index.html">Home</a>
      <a href="catalog.html">Catalog</a>
      <a href="contact.html">Contact</a>
    </div>
    <div>
      <b>Book of the week</b>
      <p><img src="images/dune.jpg" width="100" height="150"></p>
      <p>Dune by Frank Herbert. <a href="book.html">Click here</a></p>
      <p>Newsletter: <input type="email"></p>
      <div class="button">Sign up</div>
    </div>
  </body>
</html>
```

**What the code does**

- **Lines 7-11**: The navigation is three links in a plain div, so there is no navigation landmark.
- **Lines 12-13**: The content sits in another div, and its title is bold text, not a heading.
- **Line 14**: The image has no alt attribute, so it has no name.
- **Line 15**: The link text is Click here, which says nothing when heard alone in a list of links.
- **Line 16**: The field has the word Newsletter beside it, but no label element connects the two.
- **Line 17**: Sign up is a div. It is not a button to the browser, whatever it looks like later.

Here is that page after pressing Tab five times. Focus went through the four links and stopped in the field. A sixth press leaves the page: Sign up can never be reached.

![Five presses of Tab. The ring is on the field, the last stop on the page.](figures/fig-04.jpg)

*Five presses of Tab. The ring is on the field, the last stop on the page.*

The repaired page changes elements, not content. Every fix is something from an earlier lesson, used on purpose.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Books</title>
  </head>
  <body>
    <a href="#main">Skip to main content</a>
    <header>
      <nav>
        <a href="index.html">Home</a>
        <a href="catalog.html">Catalog</a>
        <a href="contact.html">Contact</a>
      </nav>
    </header>
    <main id="main">
      <h1>Book of the week</h1>
      <p><img src="images/dune.jpg" alt="The cover of Dune" width="100" height="150"></p>
      <p>Dune by Frank Herbert. <a href="book.html">Read more about Dune</a></p>
      <form>
        <label for="email">Email for our newsletter</label>
        <input type="email" id="email" name="email">
        <button>Sign up</button>
      </form>
    </main>
    <footer>
      <p>12 Quay Street. Open every day, 9 to 6.</p>
    </footer>
  </body>
</html>
```

**What the code does**

- **Line 7**: The skip link comes first in the body and points at the id of main.
- **Lines 8-14**: The same three links, now inside header and nav: two landmarks.
- **Lines 15-16**: The content is in main, with the id the skip link needs, and its title is a real heading.
- **Line 17**: The image has alt text, so it has a name.
- **Line 18**: The link text says where the link goes, even when heard alone.
- **Lines 19-23**: A label tied to the field with for and id, and a real button.
- **Lines 24-26**: The address goes in a footer, the fourth landmark.

One press of Tab on the repaired page. The first stop is the skip link, and the browser draws its focus ring around it.

![One press of Tab. The focus ring is on the skip link.](figures/fig-05.jpg)

*One press of Tab. The focus ring is on the skip link.*

Now Tab, Enter, Tab. Enter follows the skip link to `main`, and the next Tab lands on the first link inside it. The three navigation links were never visited.

![Tab, Enter, Tab. Focus jumped past the navigation into the main content.](figures/fig-06.jpg)

*Tab, Enter, Tab. Focus jumped past the navigation into the main content.*

A program can find some of these problems. This one counts four of them in both files. You are not expected to write it yet; real checkers, such as the Lighthouse tool built into Chrome, work on the same idea.

```javascript
// audit.js
const fs = require("node:fs");

function audit(file) {
  const html = fs.readFileSync(file, "utf8");
  const count = (pattern) => (html.match(pattern) || []).length;
  console.log(file);
  console.log("  landmarks:            ", count(/<(header|nav|main|footer)[ >]/g));
  console.log("  images without alt:   ", count(/<img(?![^>]*alt=)/g));
  console.log("  fields without label: ", count(/<input/g) - count(/<label/g));
  console.log("  click here links:     ", count(/>click here</gi));
}

audit("before.html");
audit("index.html");
```

**What the code does**

- **Lines 3-5**: For one file, read the text and make a small helper that counts how often a pattern appears.
- **Line 7**: Count the four landmark elements.
- **Line 8**: Count image tags that have no alt attribute.
- **Line 9**: Compare the number of fields with the number of labels.
- **Line 10**: Count links whose whole text is click here.
- **Lines 13-14**: Run the same four checks on the page before and the page after.
- **Output**: The first page has no landmarks and one problem of each kind. The repaired page has four landmarks and three zeros. A count like this cannot tell whether your alt text is any good, so it supports testing with the keyboard and does not replace it.

**Output**

```text
before.html
  landmarks:             0
  images without alt:    1
  fields without label:  1
  click here links:      1
index.html
  landmarks:             4
  images without alt:    0
  fields without label:  0
  click here links:      0
```

Last, the first rule of ARIA on a real page: a plain `div`, a `div` with `role="button"`, and a `button`, then one press of Tab.

```html
<!-- buttons.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Three kinds of button</title>
  </head>
  <body>
    <div>Sign up (a div)</div>
    <div role="button">Sign up (a div with a role)</div>
    <p><button>Sign up (a button)</button></p>
  </body>
</html>
```

**What the code does**

- **Line 8**: A plain div. To the browser it is a box of text.
- **Line 9**: The same div with role button. The accessibility tree now calls it a button, and nothing else changes.
- **Line 10**: A button element, which brings the role, the focus, and the keys with it.

Focus skipped both `div` elements and landed on the only real control. The role changed what a screen reader announces, and nothing about what the keyboard can do.

![One press of Tab. Only the button element can take focus.](figures/fig-07.jpg)

*One press of Tab. Only the button element can take focus.*

## Try it yourself

Open a page you built in an earlier lesson and put your mouse out of reach. Using only Tab, Shift and Tab, Enter, and Space, try to reach and use every link and every form field. Write down the first place you get stuck or lose sight of the focus ring.

## Common mistakes

- Building a button from a `div`. It cannot take focus and does not answer to Enter or Space, so a keyboard user cannot press it. Use `button`.
- Writing link text like Click here or Read more. Screen reader users often pull up a list of all links on a page, and a list of ten Click here entries tells them nothing.
- Adding ARIA to fix a page built from the wrong elements. A role changes the announcement and nothing else. Change the element first.

## What's next

- The browser builds an accessibility tree from your HTML, and every item in it needs a role and a name.
- Landmarks, labels, alt text, and clear link text all come from choosing the right element and writing real text.
- Test with the Tab key, put a skip link first, and reach for ARIA only when no HTML element does the job.

A page that makes sense to a screen reader makes sense to another kind of program too. The next lesson looks at search engines, which read a page in much the same way: structure first, with no eyes at all.

---

The code from this lesson is in this folder: [`audit.js`](audit.js), [`before.html`](before.html), [`buttons.html`](buttons.html), [`index.html`](index.html).

← [The head and meta tags](../../2-html/22-the-head-and-meta-tags) · [Contents](../../README.md) · [HTML for search engines](../../2-html/24-html-for-seo) →
