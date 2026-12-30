# The head and meta tags

Lesson 22 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/22-the-head-and-meta-tags)

[![Watch the video: The head and meta tags](figures/video.jpg)](https://www.youtube.com/watch?v=FNmGdMoxgwQ)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=FNmGdMoxgwQ)** · 13 min · available from 17 January 2027, 00:00 UTC

> In this lesson you'll fill in the part of the page nobody sees: title, character set, viewport, icon, and the tags that control how a link looks when shared.

## What you'll learn

- Explain what belongs in the head and who reads it
- Write a title that works on a tab, a bookmark, and a search result
- Set the character set and the viewport on every page
- Add a description and an icon
- Control the card a link shows when it is shared, with Open Graph tags

## Concept

Every HTML document has two parts. The `body` is the page: everything a visitor sees. The `head` is information about the page, and none of it is drawn. Think of a parcel: the body is what is inside the box, and the head is the label stuck on the outside.

```mermaid
flowchart TD
  A[html] --> B[head]
  A --> C[body]
  B --> D(About the page, not drawn)
  C --> E(The page, drawn in the window)
```

*A diagram of the two halves of every document.*

Nobody sees the label, but several programs read it before they touch the box. The browser reads it to name the tab. A search engine reads it to write its result. A chat app reads it to build the card that appears when someone pastes your link.

```mermaid
flowchart LR
  A[The head] --> B(Browser tab)
  A --> C(Search engine)
  A --> D(Chat or social app)
  A --> E(Phone browser)
```

*Four readers of the head. None of them is a person.*

The `title` element is the name of the page. It is the only tag in the head that is required, and it shows up in more places than any other. Put the specific part first and the site name last, because a narrow tab cuts the end off.

| Where the title shows | What the visitor is doing  |
|-----------------------|----------------------------|
| The browser tab       | Finding the page among tabs |
| A bookmark            | Coming back next week      |
| The history list      | Looking for it again       |
| A search result       | Deciding whether to click  |

A file is stored as numbers, and a character set is the table that turns those numbers back into letters. `<meta charset="utf-8">` tells the browser to use UTF-8, the table that covers every language. Without it the browser guesses, and a wrong guess turns each accented letter or symbol into two or three wrong ones.

| Character | Stored as | Read with the wrong table |
|-----------|-----------|---------------------------|
| A         | 1 number  | A                         |
| é         | 2 numbers | Ã©                        |
| —         | 3 numbers | â€”                       |

A phone screen is narrow, about 390 CSS pixels. Without instructions, a phone browser pretends to be about 980 pixels wide and shrinks the result to fit, so the text becomes tiny. The `viewport` meta tag tells it to use the real width of the device instead.

```mermaid
flowchart TD
  A[A phone opens the page] --> B{Viewport tag?}
  B -- no --> C[Pretends to be 980 wide]
  C --> D[Shrinks it: tiny text]
  B -- yes --> E[Uses its real width]
  E --> F[Readable text]
```

*A diagram of what the viewport tag changes on a phone.*

Most `meta` tags are a pair: a `name` that says what kind of information this is, and `content` that holds the value. The one to write on every page is `description`, a one- or two-sentence summary that a search engine may show under your title.

| Name          | Content holds              | Read by              |
|---------------|----------------------------|----------------------|
| `description` | A summary of the page      | Search engines       |
| `viewport`    | How wide to draw the page  | Phone browsers       |
| `theme-color` | A color for the browser bar | Some phone browsers  |

The `link` element connects the page to another file, and its `rel` attribute says what that file is for. With `rel="icon"` it names the small picture shown on the tab, called a favicon. You will meet the other two values later in the course.

| `rel` value  | The file it points at        |
|--------------|------------------------------|
| `icon`       | The small picture on the tab |
| `stylesheet` | A CSS file                   |
| `canonical`  | The main address of the page |

When a link is pasted into a chat or a social app, the app fetches the page and reads a family of tags called Open Graph. They are `meta` tags too, but they use `property` instead of `name`, and each one starts with `og:`.

| Property         | What it sets on the card        |
|------------------|---------------------------------|
| `og:title`       | The headline                    |
| `og:description` | The line under the headline     |
| `og:image`       | The picture, best at 1200 by 630 |
| `og:url`         | The address the card links to   |

The app arranges those four values into a card. The image and the address must be full URLs starting with `https`, because the app reads them from far away and has no folder to be relative to.

```mermaid
flowchart TD
  A["og:image"] --> E[Picture on top]
  B["og:title"] --> F[Bold headline]
  C["og:description"] --> G[Smaller line of text]
  D["og:url"] --> H[Where a click goes]
```

*A diagram of a link card. Each tag fills one part of it.*

## Code

Start with a page whose head holds a title and nothing else. The text in its body has an accented letter and a long dash.

```html
<!-- before.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Home</title>
  </head>
  <body>
    <h1>Harbor Books</h1>
    <p>Independent bookshop by the water.</p>
    <p>Our café is open every day — 9 to 6.</p>
  </body>
</html>
```

**What the code does**

- **Lines 1-2**: The document type and the language, as on every page.
- **Lines 3-5**: The whole head: one title, and it says Home, which describes nothing.
- **Lines 6-10**: The body. Look at the last paragraph: the word café and a long dash.

Here is that file in a real browser. Nothing told the browser which character set to use, so it guessed, and the two special characters came out wrong.

![Without a character set, the accent and the dash turn into nonsense.](figures/fig-05.jpg)

*Without a character set, the accent and the dash turn into nonsense.*

Now the same body under a complete head. Nothing in the body changed.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Harbor Books: independent bookshop by the water</title>
    <meta name="description" content="New and classic books, a café, and a view of the harbor. Open every day, 9 to 6.">
    <link rel="icon" href="images/favicon.png">
    <meta property="og:title" content="Harbor Books">
    <meta property="og:description" content="Independent bookshop by the water.">
    <meta property="og:image" content="https://harborbooks.example/images/social-card.jpg">
    <meta property="og:url" content="https://harborbooks.example/">
  </head>
  <body>
    <h1>Harbor Books</h1>
    <p>Independent bookshop by the water.</p>
    <p>Our café is open every day — 9 to 6.</p>
  </body>
</html>
```

**What the code does**

- **Line 4**: The character set comes first, so the browser knows how to read everything after it.
- **Line 5**: The viewport: use the width of the device, and start at normal zoom.
- **Line 6**: A title that says what the page is, with the specific part first.
- **Line 7**: The description, written as a sentence a person would want to read in a search result.
- **Line 8**: The icon for the tab, a small image file in the images folder.
- **Lines 9-12**: The four Open Graph tags. The image and the address are full URLs.

One line in the head fixed the text. The other lines changed nothing you can see here, because their readers are the tab, the search engine, and the app that builds the card.

![The same body with a character set. The accent and the dash are right.](figures/fig-06.jpg)

*The same body with a character set. The accent and the dash are right.*

To see what those other readers get, here is a small program that does what they do: it opens the file as text and picks out the tags. You are not expected to write this yet.

```javascript
// reader.js
const fs = require("node:fs");
const html = fs.readFileSync("index.html", "utf8");

function find(pattern) {
  const match = html.match(pattern);
  return match ? match[1] : "(missing)";
}

console.log("Tab:        ", find(/<title>(.*?)<\/title>/));
console.log("Search:     ", find(/name="description" content="(.*?)"/));
console.log("Card title: ", find(/property="og:title" content="(.*?)"/));
console.log("Card text:  ", find(/property="og:description" content="(.*?)"/));
console.log("Card image: ", find(/property="og:image" content="(.*?)"/));
console.log("Icon:       ", find(/rel="icon" href="(.*?)"/));
```

**What the code does**

- **Lines 1-2**: Read index.html as plain text, the way a program on another computer receives it.
- **Lines 4-7**: A helper that searches the text for one tag and returns its value, or the word missing.
- **Lines 9-10**: What the tab and the search engine look for: the title and the description.
- **Lines 11-13**: What a chat app looks for: the three Open Graph values that fill the card.
- **Line 14**: And the icon the browser asks for.
- **Output**: Six lines, and every one came from the head. This is all a search engine or a chat app knows about the page before it reads the body.

**Output**

```text
Tab:         Harbor Books: independent bookshop by the water
Search:      New and classic books, a café, and a view of the harbor. Open every day, 9 to 6.
Card title:  Harbor Books
Card text:   Independent bookshop by the water.
Card image:  https://harborbooks.example/images/social-card.jpg
Icon:        images/favicon.png
```

## Try it yourself

Open a website you like, right-click the page, and choose View Page Source. Find the `title`, the `description`, and the `og:image` tag. Then paste the same address into a chat with yourself and compare the card with what you found.

## Common mistakes

- Leaving the title as Home or Untitled on every page. Ten open tabs that all say Home are useless, and a search result with that headline gets no clicks.
- Putting the character set below the title. The browser must know the table before it reads any text, so `<meta charset="utf-8">` goes first in the head.
- Writing a relative path in `og:image`. The app that builds the card is not on your site, so it needs the full address starting with `https`.

## What's next

- The head describes the page to programs: the browser tab, search engines, chat apps, and phone browsers.
- Every page starts its head with the character set, the viewport, and a specific title, then a description.
- Open Graph tags decide the headline, text, and picture of the card shown when a link is shared.

The head serves readers that are programs. The next lesson is about readers who are people but do not use the page the way you might expect: with a keyboard instead of a mouse, or by listening instead of looking.

---

The code from this lesson is in this folder: [`before.html`](before.html), [`index.html`](index.html), [`reader.js`](reader.js).

← [Form controls and validation](../../2-html/21-form-controls-and-validation) · [Contents](../../README.md) · [Accessibility basics](../../2-html/23-accessibility-basics) →
