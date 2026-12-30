# Text: headings, paragraphs, and lists

Lesson 13 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/13-text-headings-and-lists)

[![Watch the video: Text: headings, paragraphs, and lists](figures/video.jpg)](https://www.youtube.com/watch?v=VCkm2Eqv6ZY)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=VCkm2Eqv6ZY)** · 14 min · available from 12 January 2027, 12:00 UTC

> In this lesson you'll structure text with headings, paragraphs, lists, emphasis, and quotations, and learn why heading order matters to people and to search engines.

## What you'll learn

- Organize a page with headings in the right order
- Build bulleted, numbered, and description lists, including a list inside a list
- Mark emphasis and importance with the element that fits the meaning
- Mark up quotations, code, and text whose spacing must be kept

## Concept

A tag says what a piece of text is, not how it should look. That matters because a browser is not the only reader of your page. The same tag is used by a screen reader, the program that reads pages aloud to people who cannot see them, and by a search engine.

```mermaid
flowchart LR
  A[One h2 tag] --> B[Browser: draws it large and bold]
  A --> C[Screen reader: announces a heading]
  A --> D[Search engine: reads it as a topic]
```

*One tag, three readers. Only one of them cares about looks.*

Headings come in six levels, `h1` to `h6`. The number is a rank, not a size. Together the headings form an outline of the page, like the table of contents of a book: one title, chapters under it, sections under each chapter.

```mermaid
flowchart TD
  A[h1: Harbor Books] --> B[h2: Staff picks]
  A --> C[h2: Visit us]
  B --> D[h3: Dune]
  B --> E[h3: Frankenstein]
```

*The headings of a page, drawn as the outline they form.*

People who use a screen reader jump from heading to heading to find their place, the way you skim a page with your eyes. Search engines read headings to learn what a page is about. Both depend on the outline being honest, so three rules keep it that way.

| Rule                          | Why                                       |
|-------------------------------|-------------------------------------------|
| One `h1` per page             | It names the whole page                   |
| Go down one level at a time   | A skipped level looks like a missing part |
| Choose by rank, never by size | Size is changed later with CSS            |

Ordinary text goes in `p` elements, one per paragraph. When the text is a set of items, use a list instead. There are three kinds, and every one is a wrapper element with the items inside it. An item can hold another list.

| List        | Tags             | Use it for                    |
|-------------|------------------|-------------------------------|
| Unordered   | `ul`, `li`       | Items in no particular order  |
| Ordered     | `ol`, `li`       | Steps, or a ranking           |
| Description | `dl`, `dt`, `dd` | Names paired with their facts |

Inside a sentence, four small elements mark words that stand out. Two of them carry meaning that a screen reader can use. The other two only set words apart. Ask what you mean before you pick one.

| Tag      | It means                              | Looks  |
|----------|---------------------------------------|--------|
| `em`     | Stress this word when reading         | Italic |
| `strong` | This is important, do not miss it     | Bold   |
| `i`      | A different voice, like a foreign word | Italic |
| `b`      | Catch the eye, no extra meaning       | Bold   |

Words that belong to someone else get their own elements, so a reader can tell your words from theirs.

| Tag          | Use it for                                      |
|--------------|-------------------------------------------------|
| `blockquote` | A quotation that stands as its own block        |
| `q`          | A short quotation inside a sentence             |
| `cite`       | The title of a book, film, or other work        |

The last group is for text a computer cares about. One of them, `pre`, is the exception to a rule from the previous lesson: inside it, spaces and line breaks are kept as typed.

| Tag    | Use it for                               |
|--------|------------------------------------------|
| `code` | A piece of code or a file name           |
| `kbd`  | A key the reader should press            |
| `pre`  | Text whose spaces and line breaks matter |

## Code

Start with headings and paragraphs. This is the bookshop's home page with three levels of heading: the shop, two sections, and two books inside the first section.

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
    <h2>Staff picks</h2>
    <h3>Dune</h3>
    <p>A desert planet and a very long game.</p>
    <h3>Frankenstein</h3>
    <p>Often called the first science fiction novel.</p>
    <h2>Visit us</h2>
    <p>12 Quay Street. Open every day, 9 to 6.</p>
  </body>
</html>
```

**What the code does**

- **Lines 8-9**: The one h1 names the page, and a paragraph sits under it.
- **Line 10**: The first h2 opens a section called Staff picks.
- **Lines 11-14**: Two h3 headings, one per book, each followed by its own paragraph. They belong to the h2 before them.
- **Lines 15-16**: A second h2 starts a new section, back at the same rank as Staff picks.

Each level is drawn a little smaller than the one before, so the outline is visible at a glance. The sizes are the browser's defaults; the ranks are yours.

![Three levels of heading, with a paragraph under each.](figures/fig-03.jpg)

*Three levels of heading, with a paragraph under each.*

Now lists. This page has an unordered list with a second list nested inside its first item, then an ordered list of steps.

```html
<!-- visit.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Visit Harbor Books</title>
  </head>
  <body>
    <h1>Visit Harbor Books</h1>
    <h2>What we stock</h2>
    <ul>
      <li>Fiction
        <ul>
          <li>Science fiction</li>
          <li>Classics</li>
        </ul>
      </li>
      <li>Poetry</li>
    </ul>
    <h2>How to order a book</h2>
    <ol>
      <li>Tell us the title.</li>
      <li>We call you when it arrives.</li>
      <li>Pick it up at the shop.</li>
    </ol>
  </body>
</html>
```

**What the code does**

- **Lines 10-18**: The unordered list. It has two items, Fiction and Poetry.
- **Lines 11-16**: The Fiction item stays open while a whole second list sits inside it, and only then closes.
- **Lines 20-24**: The ordered list. There are no numbers typed anywhere in the file.

The browser added the bullets, indented the inner list and gave it a different bullet, and counted the steps. Add a step in the middle and the numbers after it update.

![A nested bulleted list and a numbered list.](figures/fig-04.jpg)

*A nested bulleted list and a numbered list.*

A page for one book uses the rest: a description list for its facts, the emphasis elements, and the three quotation elements.

```html
<!-- frankenstein.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Frankenstein</title>
  </head>
  <body>
    <h1>Frankenstein</h1>
    <dl>
      <dt>Author</dt>
      <dd>Mary Shelley</dd>
      <dt>Price</dt>
      <dd>$8.75</dd>
    </dl>
    <p><strong>Only two copies left.</strong>
      You <em>will</em> stay up late with this one.</p>
    <blockquote>
      <p>Beware; for I am fearless, and therefore powerful.</p>
    </blockquote>
    <p>One customer called it <q>the saddest monster story</q>.
      If you like it, try <cite>Dune</cite> next.</p>
  </body>
</html>
```

**What the code does**

- **Lines 9-14**: A description list. Each dt is a name and the dd after it is the fact that goes with it.
- **Line 15**: Strong marks the sentence a shopper must not miss.
- **Line 16**: Em stresses one word, the way you would say it aloud.
- **Lines 17-19**: A quotation from the book, standing as its own block, with a paragraph inside it.
- **Line 20**: A short quotation inside a sentence. There are no quote marks in the file.
- **Line 21**: Cite marks the title of another book.

Every element has a default look. The facts are indented under their names, the block quotation is indented on both sides, and the browser put quote marks around the short quotation.

![A description list, emphasis, and three kinds of quotation.](figures/fig-05.jpg)

*A description list, emphasis, and three kinds of quotation.*

Last, the elements for keys, code, and text with fixed spacing. The three lines inside `pre` are indented by different amounts on purpose.

```html
<!-- help.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Finding a book</title>
  </head>
  <body>
    <h1>Finding a book</h1>
    <p>Press <kbd>Ctrl</kbd> + <kbd>F</kbd> to search this page.</p>
    <p>Every book has a page, such as <code>frankenstein.html</code>.</p>
    <pre>
Harbor Books
    12 Quay Street
        Open 9 to 6
</pre>
  </body>
</html>
```

**What the code does**

- **Line 9**: Two keys, each in its own kbd element.
- **Line 10**: A file name marked as code.
- **Lines 11-15**: A pre element. The three lines inside it start at different columns, and the closing tag sits at the left edge so no extra spaces are added.

The keys and the file name are drawn in a typewriter-style font. Inside `pre`, the line breaks and the staircase of spaces are exactly as typed.

![Keys, code, and preformatted text.](figures/fig-06.jpg)

*Keys, code, and preformatted text.*

## Try it yourself

Write a page for a recipe you know. Use one `h1` for its name, an `h2` for the ingredients with a `ul` under it, and an `h2` for the method with an `ol` under it. Mark one warning with `strong`. Then read only your headings aloud and check that they make sense as a table of contents.

## Common mistakes

- Choosing a heading for its size. An `h4` picked because it looks small leaves a hole in the outline. Choose the rank the content has and change the size later with CSS.
- Putting text straight inside `ul` or `ol`. Those two may only contain `li` elements; the text goes inside the `li`.
- Using `blockquote` to indent text that is not a quotation, or `br` several times to make a gap. Both describe the content wrongly to a screen reader. Spacing is a job for CSS.

## What's next

- Tags describe meaning; headings form an outline that people and search engines rely on, so use one `h1` and never skip a level.
- Use `ul` for loose items, `ol` for steps, and `dl` for names with facts, always with the items wrapped in their own elements.
- Pick `strong`, `em`, `blockquote`, `q`, `cite`, `code`, `kbd`, and `pre` by what the text is, not by how it looks.

Every page so far stands alone. The next lesson connects them with links, and explains how to write the path from one file to another so it works everywhere.

---

The code from this lesson is in this folder: [`frankenstein.html`](frankenstein.html), [`help.html`](help.html), [`index.html`](index.html), [`visit.html`](visit.html).

← [Your first HTML page](../../2-html/12-first-html-page) · [Contents](../../README.md) · [Links and file paths](../../2-html/14-links-and-paths) →
