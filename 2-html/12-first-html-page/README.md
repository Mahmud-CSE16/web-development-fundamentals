# Your first HTML page

Lesson 12 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/12-first-html-page)

[![Watch the video: Your first HTML page](figures/video.jpg)](https://www.youtube.com/watch?v=Q81l8_fVUdM)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=Q81l8_fVUdM)** · 14 min · available from 12 January 2027, 00:00 UTC

> In this lesson you'll write a complete HTML document by hand and learn what every required line does, including elements, attributes, comments, and entities.

## What you'll learn

- Explain what HTML is and what a tag does
- Write the skeleton that every HTML document needs
- Tell apart an element, a tag, and an attribute
- Add comments, and write characters like the less-than sign with entities

## Concept

HTML stands for HyperText Markup Language. It is not a programming language: it makes no decisions and does no math. It is a way of labeling text so a browser knows what each piece is. Think of the labels on moving boxes. The label says what is inside, so the mover knows where it goes.

```mermaid
flowchart LR
  A[Your text] --> B(Add labels)
  B --> C[HTML file]
  C --> D(Browser reads the labels)
  D --> E([The page])
```

*HTML is text plus labels. The browser turns the labels into a page.*

A label is called a `tag`, and it is written between angle brackets. Most tags come in pairs: an opening tag before the content and a closing tag after it. The two tags and everything between them make one `element`.

| Piece       | Looks like         | Job                           |
|-------------|--------------------|-------------------------------|
| Opening tag | `<p>`              | Starts a paragraph            |
| Content     | `Open every day.`  | The text being labeled        |
| Closing tag | `</p>`             | Ends it. Note the slash       |
| Element     | All three together | One labeled piece of the page |

Elements go inside other elements, like boxes inside boxes. This is called nesting, and it gives the page the shape of a tree. An inner element must close before the outer one does. This is the same tree the browser builds when it reads a page.

```mermaid
flowchart TD
  A[html] --> B[head]
  A --> C[body]
  B --> D[title]
  C --> E[h1]
  C --> F[p]
```

*A small page as a tree. Every element sits inside its parent.*

Every HTML document has the same skeleton, four parts in a fixed order. You will type these in every page you ever make, so it is worth knowing what each one is for.

| Line              | What it does                                |
|-------------------|---------------------------------------------|
| `<!doctype html>` | Tells the browser this is modern HTML       |
| `<html>`          | Wraps the whole document                    |
| `<head>`          | Holds information about the page, not shown |
| `<body>`          | Holds everything a visitor sees             |

An opening tag can carry extra settings called `attributes`. An attribute is a name, an equals sign, and a value in quotes, written after the element's name. It never goes in the closing tag.

| Attribute         | On       | What it says                          |
|-------------------|----------|---------------------------------------|
| `lang="en"`       | `<html>` | The page is written in English        |
| `charset="utf-8"` | `<meta>` | How the characters in the file are stored |

A few elements have nothing to wrap, so they have no content and no closing tag. They are called void elements. You write the opening tag and stop.

| Void element | What it puts on the page                    |
|--------------|---------------------------------------------|
| `<meta>`     | Nothing visible. It describes the page      |
| `<br>`       | A line break inside a paragraph             |
| `<hr>`       | A horizontal line between two topics        |

The browser does not care how your file is laid out. Any run of spaces and line breaks in the text counts as one space. The tags decide where lines break, not the Enter key. This lets you indent your file so it is easy to read.

| You type                         | The browser shows   |
|----------------------------------|---------------------|
| Ten spaces between two words     | One space           |
| A new line in the middle of text | One space           |
| `<br>`                           | A real line break   |

Some characters are part of HTML itself, so you cannot type them as plain text. You write an `entity` instead: an ampersand, a short name, and a semicolon. A comment, written as `<!-- like this -->`, is the opposite: text in the file that the browser never shows.

| You type | You get | Why you need it                    |
|----------|---------|------------------------------------|
| `&lt;`   | <       | A bare one would start a tag       |
| `&gt;`   | >       | It pairs with the one before       |
| `&amp;`  | &       | A bare one would start an entity   |
| `&copy;` | ©       | It is not on most keyboards        |

## Code

Start with what happens without HTML. This file holds three lines of plain text and no tags at all. Save it as `index.html` in a new folder and open it in your browser.

```html
<!-- index.html -->
Harbor Books
Independent bookshop by the water.
Open every day, 9 to 6.
```

Three lines in the file, one line on the page. With no tags, the browser has nothing to tell it where one piece ends and the next begins.

![Plain text with no tags. The line breaks are gone.](figures/fig-03.jpg)

*Plain text with no tags. The line breaks are gone.*

Now the same text as a complete HTML document. Replace the contents of the file with this, save, and reload the page.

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
    <p>Open every day, 9 to 6.</p>
  </body>
</html>
```

**What the code does**

- **Line 1**: The doctype. It is always the first line, and it tells the browser to use today's rules.
- **Line 2**: The html element wraps everything else. Its lang attribute says the page is in English.
- **Lines 3-6**: The head holds information about the page. The meta line names the character set, and the title is the text on the browser tab.
- **Lines 7-11**: The body holds what a visitor sees: one heading, marked h1, and two paragraphs, each marked p.
- **Line 12**: The closing html tag ends the document.

The labels did their work. The browser now knows the first line is a heading and the other two are separate paragraphs.

![The same three lines, labeled as a heading and two paragraphs.](figures/fig-04.jpg)

*The same three lines, labeled as a heading and two paragraphs.*

Next, the body grows to try the rest of this lesson: a comment, extra spaces, a line break, a horizontal line, and three entities. The first six lines of the file stay as they were.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Books</title>
  </head>
  <body>
    <!-- The shop name is the main heading -->
    <h1>Harbor Books</h1>
    <p>Independent bookshop
       by the        water.</p>
    <hr>
    <p>Fiction &amp; poetry, every book &lt; $15.</p>
    <p>12 Quay Street<br>Open every day, 9 to 6.</p>
    <p>&copy; Harbor Books</p>
  </body>
</html>
```

**What the code does**

- **Line 8**: A comment. It stays in the file as a note for people and never reaches the page.
- **Lines 10-11**: One paragraph typed across two lines, with a wide gap before the last word.
- **Line 12**: A horizontal line, written as a void element with no closing tag.
- **Line 13**: Two entities, one for the ampersand and one for the less-than sign.
- **Line 14**: A line break inside a paragraph, so the address and the hours sit on separate lines.
- **Line 15**: The copyright sign, written as an entity.

Compare the page with the file. The comment is missing, the wide gap is one space, and each entity shows as the character it stands for.

![Comment hidden, spaces collapsed, entities shown as characters.](figures/fig-05.jpg)

*Comment hidden, spaces collapsed, entities shown as characters.*

One last experiment. This is the short page again with a single mistake: the closing tag of the heading is missing.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Books</title>
  </head>
  <body>
    <h1>Harbor Books
    <p>Independent bookshop by the water.</p>
    <p>Open every day, 9 to 6.</p>
  </body>
</html>
```

**What the code does**

- **Line 8**: The heading opens and never closes. There is no slash h1 anywhere in the file.
- **Lines 9-10**: These two paragraphs were meant to come after the heading, not inside it.

The browser shows no error. It guesses, and here it guesses that the heading runs to the end of the body, so the paragraphs are drawn as heading text.

![One missing closing tag, and the whole page is a heading.](figures/fig-06.jpg)

*One missing closing tag, and the whole page is a heading.*

## Try it yourself

Make a new file called `about.html` with the full skeleton. Give it a title, one `h1` with your name, and two paragraphs about yourself. Add a comment and at least one entity. Then delete one closing tag, reload, and see what the browser does with it.

## Common mistakes

- Forgetting a closing tag. The browser does not report it; it guesses where the element ends, and the guess is often wrong. When a page looks strange, check the closing tags first.
- Pressing Enter in the file and expecting a new line on the page. Line breaks in the source count as a space. A new paragraph needs a new `p` element.
- Typing a bare less-than sign or ampersand in text. The browser may read it as the start of a tag or an entity. Write `&lt;` and `&amp;`.

## What's next

- HTML labels content with tags; an opening tag, the content, and a closing tag make one element.
- Every document has the same skeleton: the doctype, then `html` holding a `head` and a `body`.
- Attributes go in the opening tag, spacing in the file does not reach the page, and special characters are written as entities.

You can now write a page that a browser reads the way you meant it. The next lesson fills the body with more kinds of text: headings at several levels, lists, emphasis, and quotations.

---

The code from this lesson is in this folder: [`index.html`](index.html).

← [Setup and your first request](../../1-how-the-web-works/11-setup-and-first-request) · [Contents](../../README.md) · [Text: headings, paragraphs, and lists](../../2-html/13-text-headings-and-lists) →
