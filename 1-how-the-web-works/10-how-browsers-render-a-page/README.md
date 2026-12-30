# How browsers render a page

Lesson 10 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/10-how-browsers-render-a-page)

[![Watch the video: How browsers render a page](figures/video.jpg)](https://www.youtube.com/watch?v=0NsbMoneLBY)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=0NsbMoneLBY)** · 14 min · available from 7 January 2027, 12:00 UTC

> In this lesson you'll follow the browser as it turns HTML and CSS text into pixels, because that pipeline explains most of what you'll do in the rest of the course.

## What you'll learn

- Name the steps a browser takes from HTML text to pixels
- Describe the DOM as a tree built from your HTML
- Explain why an element can be in the DOM and not on the screen
- Tell apart layout and paint, and say which changes repeat which step
- Explain why stylesheets go at the top of a page and scripts at the bottom

## Concept

The response has arrived, and it is text. A screen shows colored dots. Everything between the two is the browser's job, and it does that job in the same fixed order every time. This order is called the `rendering pipeline`, and nearly every rule in the HTML and CSS parts of this course is easier once you can picture it.

```mermaid
flowchart LR
  A[HTML text] --> B[DOM]
  C[CSS text] --> D[CSSOM]
  B --> E[Render tree]
  D --> E
  E --> F[Layout]
  F --> G[Paint]
  G --> H([Pixels])
```

*The rendering pipeline. Two kinds of text go in, one picture comes out.*

The browser reads the HTML from top to bottom and builds a tree from it. Every tag becomes a box in the tree, called a `node`, and a tag written inside another tag becomes its child. The finished tree is the `DOM`, the Document Object Model. From this moment the browser works with the tree and never looks at your text again.

```mermaid
flowchart TD
  A[html] --> B[head]
  A --> C[body]
  B --> D[title]
  C --> E[h1]
  C --> F[p]
  C --> G[p.note]
```

*The DOM is a family tree. Tags inside a tag become its children.*

CSS gets the same treatment. The browser reads every stylesheet into a structure of its own, the `CSSOM`, and then works out the final value of every property for every node. Where you said nothing, the browser's built-in defaults apply, which is why a heading is large and bold before you write any CSS.

| Element  | Rule that applies              | Final value        |
|----------|--------------------------------|--------------------|
| `h1`     | `h1 { color: darkslateblue; }` | A dark blue        |
| `p`      | None of yours                  | The default, black |
| `p.note` | `.note { display: none; }`     | Not shown at all   |

The two trees are then combined into a third, the `render tree`, which holds only what will be drawn. The DOM is the guest list and the render tree is the seating plan: guests who are not coming get no chair. The `head` is never drawn, and neither is anything styled with `display: none`.

| In the DOM | Styled as         | In the render tree |
|------------|-------------------|--------------------|
| `title`    | Inside the `head` | No                 |
| `h1`       | Visible           | Yes                |
| `p`        | Visible           | Yes                |
| `p.note`   | `display: none`   | No                 |

Next comes `layout`. The browser knows what to draw and in which colors, but not where. Starting from the width of the window, it calculates the size and position of every box, and each box depends on the ones around it. This is why a page rearranges itself when you resize the window: layout runs again with a new width.

```mermaid
flowchart TD
  A[Window is 640 wide] --> B[body: 24 margin each side, 592 wide]
  B --> C[h1: 592 wide, as tall as its text]
  C --> D[p: 592 wide, starts under the h1]
```

*Layout flows from the window inward and from the top down.*

Then `paint`. With every box placed, the browser fills in the actual pixels: backgrounds first, then borders, text, and images. Parts of the page may be painted as separate layers and stacked at the end, which is how a browser can scroll or animate one part without repainting all of it.

```mermaid
flowchart LR
  A[Placed boxes] --> B[Backgrounds]
  B --> C[Borders, text, images]
  C --> D[Stack the layers]
  D --> E([Screen])
```

*Paint fills the boxes in, back to front.*

The pipeline does not run once. Whenever something changes, the browser repeats the steps that the change affects and skips the rest. A new color needs only a repaint. A new size moves other boxes, so it needs layout and paint. This is the reason some changes feel smooth and others stutter.

| Change              | Steps repeated            | Cost    |
|---------------------|---------------------------|---------|
| Text color          | Paint                     | Low     |
| Width or font size  | Layout, then paint        | Higher  |
| An element is added | Tree, layout, then paint  | Highest |

The order of your files matters too. The browser will not paint until the stylesheets it knows about have loaded, so it never shows a flash of unstyled content. A plain `script` tag stops the parser completely until the script has downloaded and run, because the script may change the document.

| File       | What waits for it       | Usual place         |
|------------|-------------------------|---------------------|
| Stylesheet | The first paint         | In the `head`       |
| Script     | The rest of the HTML    | End of the `body`   |
| Image      | Nothing                 | Anywhere, fills in later |

## Code

You will write pages like this yourself in the next part. For now, read it as the input to the pipeline: a head that names a stylesheet, and a body with a heading, two paragraphs, and a script.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <h1>Harbor Books</h1>
    <p>Independent bookshop by the water.</p>
    <p class="note">Closed for stocktaking today.</p>
    <script src="inspect.js"></script>
  </body>
</html>
```

**What the code does**

- **Lines 1-2**: The opening lines say this is an HTML document in English.
- **Lines 3-6**: The head. It holds the title for the browser tab and a link that tells the browser to fetch a stylesheet.
- **Lines 7-10**: The body: a heading and two paragraphs. The second paragraph carries a class named note, a label CSS can aim at.
- **Line 11**: A script, placed last so the parser reaches it after everything else.

Before any parsing happens, the page is a row of numbers. This program reads the file the way it comes off the network and prints the first five bytes, then the same five as characters.

```javascript
// bytes.js
const fs = require("node:fs");

const bytes = fs.readFileSync("index.html");
console.log("bytes received:", bytes.length);
console.log("first five bytes:", [...bytes.subarray(0, 5)].join(" "));
console.log("as characters:", bytes.subarray(0, 5).toString());
```

**What the code does**

- **Line 1**: Borrow Node's tools for reading files.
- **Lines 3-4**: Read the page as raw bytes and print how many there are.
- **Line 5**: Print the first five bytes as plain numbers.
- **Line 6**: Print the same five bytes decoded into characters.
- **Output**: A few hundred bytes. The first five are 60, 33, 100, 111, 99, and decoded they read as the start of the doctype line. The browser's first step is this decoding, and the tree is built from the characters.

**Output**

```text
bytes received: 322
first five bytes: 60 33 100 111 99
as characters: <!doc
```

Here is that file in a real browser, at a moment when the stylesheet does not exist yet. The DOM is complete, and the only styles are the browser's defaults.

![The DOM with default styles only. All three lines are drawn.](figures/fig-05.jpg)

*The DOM with default styles only. All three lines are drawn.*

Now the stylesheet the page asked for. It has three rules: one for the whole body, one for the heading, and one that hides anything with the class `note`.

```css
/* styles.css */
body {
  font-family: system-ui, sans-serif;
  margin: 24px;
}
h1 {
  color: darkslateblue;
}
.note {
  display: none;
}
```

**What the code does**

- **Lines 1-4**: Everything in the body uses the system's standard font and sits 24 pixels in from the edges of the window.
- **Lines 5-7**: The heading turns dark slate blue.
- **Lines 8-10**: Any element with the class note is not displayed.

The same HTML again, now with its CSS. The font and the color changed, and the third line is gone from the picture although it is still in the file.

![The same DOM, a different render tree. The note is no longer drawn.](figures/fig-06.jpg)

*The same DOM, a different render tree. The note is no longer drawn.*

You can ask the browser what it built. This script runs inside the page and prints one fact from each stage: the DOM, the final styles, and the layout.

```javascript
// inspect.js
const heading = document.querySelector("h1");
const note = document.querySelector(".note");
const box = heading.getBoundingClientRect();

console.log("elements in body:", document.body.children.length);
console.log("note is in the DOM:", note !== null);
console.log("heading color:", getComputedStyle(heading).color);
console.log("heading box:", box.width, "wide, starts at", box.x, box.y);
```

**What the code does**

- **Lines 1-2**: Find two nodes in the DOM: the heading, and the element with the class note.
- **Line 3**: Ask the layout step for the heading's box.
- **Lines 5-6**: Count the elements inside the body, and check that the hidden note exists as a node.
- **Line 7**: Ask for the heading's final color after all the CSS was applied.
- **Line 8**: Print how wide the heading's box is and where its top left corner sits.

The panel under the page is the browser's console, where a page's script can print messages. These four lines come from the real DOM, the real styles, and the real layout of this screenshot.

![One fact from each stage, printed by the browser itself.](figures/fig-07.jpg)

*One fact from each stage, printed by the browser itself.*

## Try it yourself

Open any website, press F12, or Cmd+Option+I on a Mac, and choose the Elements tab. You are looking at the DOM as a tree. Click the small triangles to open the `body` and count how many levels deep you can go before you reach a piece of text.

## Common mistakes

- Thinking the browser shows your HTML file. It shows the tree it built from the file. When the two disagree, for example after a script has changed something, the tree is what you see.
- Assuming a hidden element is gone. `display: none` removes it from the render tree, but it stays in the DOM, and anyone can read it with View Source.
- Loading a large script at the top of the page. The parser stops there, and the visitor looks at a blank window until the script has arrived and run.

## What's next

- The browser turns HTML into the DOM and CSS into the CSSOM, combines them into a render tree, then runs layout and paint.
- The DOM holds every element. The render tree holds only the ones that will be drawn.
- A change repeats only the steps it affects, and a size change costs more than a color change.

You now know the whole path, from a typed address to pixels. One thing is left before writing pages: the tools. The next lesson installs an editor and Node, opens the browser's developer tools, and serves a page from your own machine.

---

The code from this lesson is in this folder: [`bytes.js`](bytes.js), [`index.html`](index.html), [`inspect.js`](inspect.js), [`styles.css`](styles.css).

← [HTTP/1.1, HTTP/2, and HTTP/3](../../1-how-the-web-works/09-http-versions) · [Contents](../../README.md) · [Setup and your first request](../../1-how-the-web-works/11-setup-and-first-request) →
