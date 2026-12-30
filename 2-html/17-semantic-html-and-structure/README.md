# Semantic HTML and page structure

Lesson 17 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/17-semantic-html-and-structure)

[![Watch the video: Semantic HTML and page structure](figures/video.jpg)](https://www.youtube.com/watch?v=Z0iqdBt0mgI)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=Z0iqdBt0mgI)** · 14 min · available from 14 January 2027, 12:00 UTC

> In this lesson you'll lay out a page with header, nav, main, and footer, learn block and inline elements, and know when a plain div or span is the right choice.

## What you'll learn

- Lay out a page with `header`, `nav`, `main`, and `footer`
- Group content inside the page with `section`, `article`, and `aside`
- Tell a block element from an inline element by how it behaves
- Decide when a plain `div` or `span` is the right choice
- Name elements with `class` and `id`

## Concept

Semantic means "carrying meaning". A semantic element tells the browser what its content is, not only where it starts and ends. Think of moving house: a box labeled "kitchen" and an unlabeled box hold the same plates, but only one of them tells the movers where it goes.

| Element    | What it says about its content      |
|------------|-------------------------------------|
| `<nav>`    | These links move you around the site |
| `<footer>` | This is closing information         |
| `<div>`    | Nothing. It is an unlabeled box     |

Four elements mark the big regions of almost every page. The `header` is the introduction at the top, usually the site name and the menu. The `nav` wraps the main links. The `main` element holds the content that is unique to this page, and a page has only one. The `footer` closes the page.

```mermaid
flowchart TD
  B[body] --> H[header]
  B --> M[main]
  B --> F[footer]
  H --> N[nav]
  M --> S1[section]
  M --> S2[section]
```

*The regions of a page, drawn as a family tree.*

Inside `main`, three more elements group the content. They are easy to confuse, so each one comes with a question you can ask yourself.

| Element   | Use it for                         | Ask yourself                         |
|-----------|------------------------------------|--------------------------------------|
| `section` | One themed part of the page        | Could I give it a heading?           |
| `article` | A piece that stands on its own     | Would it make sense on another page? |
| `aside`   | A side note next to the content    | Could the page do without it?        |

A visitor looking at the page sees no difference, so who are these names for? Programs. A screen reader, the tool that reads pages aloud to people who cannot see them, lets its user jump straight to `main` or `nav`. A search engine learns which part is the real content. And a developer opening the file can find the footer in a second.

```mermaid
flowchart LR
  A[Semantic elements] --> B[Screen readers]
  A --> C[Search engines]
  A --> D[Other developers]
  B --> E([Jump to a region])
  C --> F([Find the real content])
  D --> G([Read the file faster])
```

*Three readers that never look at the page the way you do.*

Every element is also one of two kinds. A `block` element starts on a new line and takes the full width available, like a paragraph in a book. An `inline` element sits inside a line of text and is only as wide as its content, like one word in bold.

| Kind   | How it behaves                         | Examples                              |
|--------|----------------------------------------|---------------------------------------|
| Block  | New line, full width                   | `h1`, `p`, `ul`, `section`, `div`     |
| Inline | Stays in the line, as wide as its text | `a`, `strong`, `em`, `img`, `span`    |

Sometimes you need a box and no semantic element describes it. HTML has two elements with no meaning at all for that case: `div` is the block one and `span` is the inline one. They are the right choice when the only purpose is grouping, usually so that styling or a script can reach the group later.

```mermaid
flowchart TD
  A[You need to wrap some content] --> B{Does a semantic element describe it?}
  B -- yes --> C([Use that element])
  B -- no --> D{A whole block, or part of a line?}
  D -- block --> E([div])
  D -- part of a line --> F([span])
```

*div and span come last, not first.*

A meaningless box still needs a name, and two attributes provide one. A `class` is a label many elements can share. An `id` is a label only one element on the page may carry. You have used an `id` already as the target of an in-page link.

| Attribute | How many elements can share it | Typical use                         |
|-----------|--------------------------------|-------------------------------------|
| `class`   | As many as you like            | Every book card: `class="book"`     |
| `id`      | One per page                   | A link target: `id="hours"`         |

## Code

Here is the Harbor Books home page the way many beginners first write it: every group is a `div`. It works, and nothing in it says which part is the menu and which part is the content.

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
      <h1>Harbor Books</h1>
      <div>
        <a href="index.html">Home</a>
        <a href="catalog.html">Catalog</a>
        <a href="#hours">Hours</a>
      </div>
    </div>
    <div>
      <h2>Featured this week</h2>
      <p>Dune by Frank Herbert. $12.99</p>
      <h2>Opening hours</h2>
      <p>Open every day, 9 to 6.</p>
    </div>
    <div>
      <p>12 Quay Street</p>
    </div>
  </body>
</html>
```

**What the code does**

- **Lines 1-6**: The document skeleton from your first page: doctype, the html element, and a head with the character set and the title.
- **Lines 8-15**: The first div holds the site name, and a second div inside it holds three links.
- **Lines 16-21**: Another div holds two headings and two paragraphs. This is the real content of the page.
- **Lines 22-24**: A last div holds the address.

This is that file in a browser. Keep the picture in mind, because the next version has to be compared with it.

![The page built only from div elements.](figures/fig-04.jpg)

*The page built only from div elements.*

Now the same page with every `div` replaced by the element that describes it. The content has not changed by a single word.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Books</title>
  </head>
  <body>
    <header>
      <h1>Harbor Books</h1>
      <nav>
        <a href="index.html">Home</a>
        <a href="catalog.html">Catalog</a>
        <a href="#hours">Hours</a>
      </nav>
    </header>
    <main>
      <section>
        <h2>Featured this week</h2>
        <p>Dune by Frank Herbert. $12.99</p>
      </section>
      <section id="hours">
        <h2>Opening hours</h2>
        <p>Open every day, 9 to 6.</p>
      </section>
    </main>
    <footer>
      <p>12 Quay Street</p>
    </footer>
  </body>
</html>
```

**What the code does**

- **Lines 8-15**: The top div became a header, and the div around the links became a nav.
- **Line 16**: The content div became main. There is one main per page.
- **Lines 17-20**: Each heading and its paragraph now sit in their own section, so each topic is a unit.
- **Lines 21-24**: The second section carries an id, which is what the Hours link in the nav points to.
- **Lines 26-28**: The address is closing information, so it goes in a footer.

The semantic page looks exactly like the first one. Browsers give these elements no appearance of their own; the gain is in what programs can now understand.

![The semantic version. On screen, nothing moved.](figures/fig-05.jpg)

*The semantic version. On screen, nothing moved.*

To see block and inline, the next page draws a line around each element. The `style` part is CSS, which starts later in the course; here it is only a highlighter pen. Block elements get a blue outline and inline elements an orange one.

```html
<!-- boxes.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Block and inline</title>
    <style>
      h2, p { outline: 3px solid royalblue; }
      a, strong, em { outline: 3px solid darkorange; }
    </style>
  </head>
  <body>
    <h2>Opening hours</h2>
    <p>Open <strong>every day</strong>, 9 to 6.</p>
    <p>See the <a href="catalog.html">catalog</a> or <em>ask us</em> for a title.</p>
  </body>
</html>
```

**What the code does**

- **Lines 6-9**: Two CSS rules that only draw outlines: blue around the heading and paragraphs, orange around the link, the strong text, and the emphasized text.
- **Line 12**: A heading, which is a block element.
- **Line 13**: A paragraph, also a block, with a strong element inside the line.
- **Line 14**: A second paragraph with a link and an emphasized phrase inside it.

Each blue box runs the full width of the page and sits on its own line, even though the heading is two words long. Each orange box hugs its words and stays inside the sentence.

![Blue outlines are block elements, orange outlines are inline elements.](figures/fig-06.jpg)

*Blue outlines are block elements, orange outlines are inline elements.*

The last version adds the remaining pieces to the featured section: two `article` elements, a `div` that groups them, a `span` around each price, and a `class` on each.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Books</title>
  </head>
  <body>
    <header>
      <h1>Harbor Books</h1>
      <nav>
        <a href="index.html">Home</a>
        <a href="catalog.html">Catalog</a>
        <a href="#hours">Hours</a>
      </nav>
    </header>
    <main>
      <section>
        <h2>Featured this week</h2>
        <div class="books">
          <article class="book">
            <h3>Dune</h3>
            <p>Frank Herbert. <span class="price">$12.99</span></p>
          </article>
          <article class="book">
            <h3>Frankenstein</h3>
            <p>Mary Shelley. <span class="price">$8.75</span></p>
          </article>
        </div>
      </section>
      <section id="hours">
        <h2>Opening hours</h2>
        <p>Open every day, 9 to 6.</p>
      </section>
      <aside>
        <p>New here? Ask at the desk for a reading list.</p>
      </aside>
    </main>
    <footer>
      <p>12 Quay Street</p>
    </footer>
  </body>
</html>
```

**What the code does**

- **Line 19**: A div with the class books wraps both books. It has no meaning; it exists so the pair can be laid out side by side once you know CSS.
- **Lines 20-23**: Each book is an article, because a book entry would make sense on the catalog page too. Both share the class book.
- **Line 22**: The price sits in a span, an inline box inside the paragraph, so the price alone can be styled or read by a script later.
- **Lines 24-27**: The second book has the same shape and the same class names.
- **Lines 34-36**: An aside holds a tip the page could do without.

Two books with their own headings, and the tip under the opening hours. The `div`, the `span`, and the class names changed nothing you can see; they are handles for later.

![Articles, a div, spans, and classes added. Only the new content is visible.](figures/fig-07.jpg)

*Articles, a div, spans, and classes added. Only the new content is visible.*

## Try it yourself

Take any page you wrote in an earlier lesson and give it a `header`, one `main`, and a `footer`. Inside `main`, wrap each heading and the content under it in a `section`. Open it in the browser before and after, and check that nothing moved.

## Common mistakes

- Wrapping everything in `div` out of habit. Ask first whether `header`, `nav`, `main`, `section`, `article`, `aside`, or `footer` describes the content; reach for `div` only when none does.
- Giving two elements the same `id`. The browser shows no error, but a link to that `id` only ever reaches the first one. Use `class` for anything that repeats.
- Choosing an element for how it looks. A `section` and a `div` look the same by default, and looks are the job of CSS. Choose by meaning.

## What's next

- Semantic elements describe their content: `header`, `nav`, `main`, and `footer` for the page, and `section`, `article`, and `aside` inside it.
- Block elements take a full line; inline elements stay inside one.
- `div` and `span` mean nothing, so use them last, and name them with `class` (shared) or `id` (unique).

You now have every piece a real page needs: structure, text, lists, links, and images. The next lesson puts them together in the first project, a personal portfolio page.

---

The code from this lesson is in this folder: [`before.html`](before.html), [`boxes.html`](boxes.html), [`index.html`](index.html).

← [Audio, video, and iframes](../../2-html/16-audio-video-and-iframes) · [Contents](../../README.md) · [Portfolio project: your own page](../../2-html/18-portfolio-html-page) →
