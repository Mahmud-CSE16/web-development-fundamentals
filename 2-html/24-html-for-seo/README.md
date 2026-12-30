# HTML for search engines

Lesson 24 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/24-html-for-seo)

[![Watch the video: HTML for search engines](figures/video.jpg)](https://www.youtube.com/watch?v=dK7RQ3dec30)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=dK7RQ3dec30)** · 14 min · available from 18 January 2027, 00:00 UTC

> In this lesson you'll write the titles, descriptions, headings, and structured data that help a search engine understand a page.

## What you'll learn

- Describe how a search engine finds, reads, and stores a page
- Write a title and a description for the search result
- Organize a page with one main heading and ordered subheadings
- Name the main address of a page with a canonical link
- Describe what a page is about with structured data

## Concept

A search engine cannot answer a question by reading the whole web at that moment. It sends out a program called a crawler that fetches pages ahead of time, follows their links, and stores what it read in an index. A search looks in the index. Helping that process understand your page is called search engine optimization, or SEO.

```mermaid
flowchart LR
  A[Crawler fetches page] --> B[Reads HTML]
  B --> C[Stores in index]
  C --> D[Someone searches]
  D --> E[Ranked results]
```

*A diagram of a search engine: read first, answer later.*

The crawler is a reader with no eyes, like the screen reader in the previous lesson. It does not see that some text is big. It sees which element the text is in, so the elements you choose are the signals it works with.

| Signal on the page | What it tells the engine         |
|--------------------|----------------------------------|
| `title`            | What this page is                |
| Headings           | How the content is organized     |
| Link text          | What the linked page is about    |
| `alt` text         | What an image shows              |

A search result has three parts, and you write two of them. The headline usually comes from your `title`, and the text under it often comes from your `meta` description. The engine may rewrite either one if it thinks other text on the page answers the search better.

```mermaid
flowchart LR
  A[title] --> D[Headline of the result]
  B[The page URL] --> E[Address line]
  C[meta description] --> F[Text under the headline]
```

*A diagram of one search result and where each part comes from.*

Both have limited room. A result that is cut off in the middle loses its ending, so put the important words first. The numbers here are rough guides, because engines measure width on screen, not characters.

| Tag         | Aim for                    | And make it          |
|-------------|----------------------------|----------------------|
| `title`     | About 50 to 60 characters  | Different on every page |
| Description | About 150 characters       | A sentence worth clicking |

Headings are the outline of the page. Use one `h1` that says what this page is about, `h2` for its sections, and `h3` for parts of a section. Never pick a level for its size, and do not skip levels, because the levels are the outline a crawler reads.

```mermaid
flowchart TD
  A[h1: Dune] --> B[h2: About the book]
  A --> C[h2: Reviews]
  C --> D[h3: From our staff]
  C --> E[h3: From readers]
```

*A diagram of a heading outline: one h1, sections under it.*

One page is often reachable at several addresses, for example with different query strings. An engine may treat them as copies competing with each other. A `link` with `rel="canonical"` in the head names the one address that counts.

```mermaid
flowchart LR
  A["/book.html"] --> D[One page in the index]
  B["/book.html?ref=home"] --> D
  C["/book.html?sort=new"] --> D
```

*A diagram: three addresses, one canonical page.*

Text tells an engine what a page says. `Structured data` tells it what the page is about, as a list of names and values. It is written in a format called JSON-LD, inside a `script` element in the head, with names taken from a shared vocabulary at schema.org.

| Name     | Value         | Meaning                 |
|----------|---------------|-------------------------|
| `@type`  | Book          | What kind of thing this is |
| `name`   | Dune          | Its title               |
| `author` | Frank Herbert | Who wrote it            |
| `price`  | 12.99         | What it costs           |

None of this buys a position. Ranking depends mostly on whether the content is useful and whether other sites link to it. What HTML does is make sure the engine understands the page correctly. Tricks that tried to do more stopped working long ago.

| Old trick                         | What happens now            |
|-----------------------------------|-----------------------------|
| A `keywords` meta tag             | Google ignores it           |
| The same word repeated many times | Treated as spam             |
| Text hidden from visitors         | Treated as spam             |

## Code

Here is a book page written without thinking about any of this. Every heading level was picked for how big it looks.

```html
<!-- before.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Book</title>
  </head>
  <body>
    <h1>Harbor Books</h1>
    <h1>Dune</h1>
    <h4>Frank Herbert</h4>
    <p>A desert planet, a great family, and the most valuable substance in the universe.</p>
    <h1>Reviews</h1>
    <p>To read more about this book, <a href="#reviews">click here</a>.</p>
  </body>
</html>
```

**What the code does**

- **Line 5**: The title is one word, Book, and every book page on the site would share it.
- **Lines 8-9**: Two h1 headings in a row: the shop name and the book. Which one is the page about?
- **Line 10**: The author is an h4, chosen because it looks smaller. It skips two levels.
- **Line 12**: A third h1 for the reviews.
- **Line 13**: The link text is click here, which tells an engine nothing about where the link goes.

In a browser the page looks reasonable. A visitor sees big text and small text and works out the rest, which is why these mistakes survive.

![The page before. It reads fine to a person looking at it.](figures/fig-05.jpg)

*The page before. It reads fine to a person looking at it.*

Now the same content with a head that describes it and headings that form an outline.

```html
<!-- book.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Dune by Frank Herbert - Harbor Books</title>
    <meta name="description" content="Dune by Frank Herbert: a desert planet, a great family, and the most valuable substance in the universe. In stock at Harbor Books for $12.99.">
    <link rel="canonical" href="https://harborbooks.example/book.html">
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "Book",
        "name": "Dune",
        "author": { "@type": "Person", "name": "Frank Herbert" },
        "offers": { "@type": "Offer", "price": "12.99", "priceCurrency": "USD" }
      }
    </script>
  </head>
  <body>
    <header>
      <p><a href="index.html">Harbor Books</a></p>
    </header>
    <main>
      <h1>Dune</h1>
      <p>By Frank Herbert. Science fiction. $12.99.</p>
      <h2>About the book</h2>
      <p>A desert planet, a great family, and the most valuable substance in the universe.</p>
      <h2 id="reviews">Reviews</h2>
      <h3>From our staff</h3>
      <p>The book we press into the most hands.</p>
      <h3>From readers</h3>
      <p>Slow to start, impossible to put down.</p>
      <p><a href="catalog.html">Browse all six books in the catalog</a></p>
    </main>
  </body>
</html>
```

**What the code does**

- **Line 6**: The title names the book, then the author, then the shop. The specific part comes first.
- **Line 7**: The description is a full sentence about this book, with the price a searcher wants to know.
- **Line 8**: The canonical link gives the one full address of this page.
- **Lines 9-17**: The structured data. The script element says its content is data in the JSON-LD format, not a program.
- **Lines 11-12**: The vocabulary is schema.org, and the thing described is a Book.
- **Lines 13-15**: Its name, its author, and an offer with a price and a currency.
- **Lines 20-22**: The shop name is now a link in the header, not a heading.
- **Line 24**: One h1, and it is the subject of the page.
- **Lines 26-32**: Two h2 sections, and two h3 parts inside Reviews. No level is skipped.
- **Line 33**: The link text says what is at the other end.

The page a visitor sees. It looks much the same as before, with clearer levels. Everything that was added to the head is invisible here.

![The page after. The outline is visible; the head is not.](figures/fig-06.jpg)

*The page after. The outline is visible; the head is not.*

To compare what a crawler gets from each page, this program reads both files the way a crawler does, as text. You are not expected to write it yet.

```javascript
// seo.js
const fs = require("node:fs");

function report(file) {
  const html = fs.readFileSync(file, "utf8");
  const pick = (pattern) => (html.match(pattern) || [])[1] || "";
  const title = pick(/<title>(.*?)<\/title>/);
  const description = pick(/name="description" content="(.*?)"/);

  console.log(file);
  console.log("  title:      ", title.length, "characters:", title);
  console.log("  description:", description.length, "characters");
  console.log("  canonical:  ", pick(/rel="canonical" href="(.*?)"/) || "none");
  for (const [, level, text] of html.matchAll(/<h([1-6]).*?>(.*?)<\/h\1>/g)) {
    console.log("  " + "  ".repeat(level) + "h" + level, text);
  }
  const data = html.match(/ld\+json">(.*?)<\/script>/s);
  if (data) {
    const book = JSON.parse(data[1]);
    console.log("  data:       ", book["@type"], "/", book.name, "/", book.author.name, "/", book.offers.price);
  }
}

report("before.html");
report("book.html");
```

**What the code does**

- **Lines 3-7**: For one file, read the text and pull out the title and the description.
- **Lines 10-12**: Print the length of each and the canonical address, or the word none.
- **Lines 13-15**: Find every heading and print it indented by its level, which draws the outline.
- **Lines 16-20**: If there is structured data, read it as JSON and print the type, the name, the author, and the price.
- **Lines 23-24**: Run the report on the page before and the page after.
- **Output**: Read the first report: a four-character title, no description, no canonical address, and an outline with three h1 headings and an h4 hanging far to the right. In the second report the title and description fit their limits, the headings step down one level at a time, and the last line shows that the structured data was read without an error.

**Output**

```text
before.html
  title:       4 characters: Book
  description: 0 characters
  canonical:   none
    h1 Harbor Books
    h1 Dune
          h4 Frank Herbert
    h1 Reviews
book.html
  title:       36 characters: Dune by Frank Herbert - Harbor Books
  description: 141 characters
  canonical:   https://harborbooks.example/book.html
    h1 Dune
      h2 About the book
      h2 Reviews
        h3 From our staff
        h3 From readers
  data:        Book / Dune / Frank Herbert / 12.99
```

## Try it yourself

Take a page you built in an earlier lesson and write its heading outline on paper, indenting each level. Check that there is one `h1` and that no level is skipped. Then write a title under 60 characters and a description of about 150 characters for it.

## Common mistakes

- Choosing a heading level for its size. An `h4` used because it looks small breaks the outline. Pick the level by structure, and change the size with CSS later.
- Using the same title and description on every page. The engine then cannot tell your pages apart, and neither can a person reading the results.
- Expecting tags to produce a ranking. Tags help an engine understand a page. They do not make the page worth visiting.

## What's next

- A crawler reads your HTML as text, so the elements you choose are the signals it gets.
- Every page needs its own title and description, one `h1`, and headings that step down in order.
- A canonical link names the main address of a page, and structured data states what the page is about.

Everything so far in HTML has been content and description. The next lesson covers three elements that do something when clicked, with no JavaScript: a section that opens and closes, a popover, and a dialog.

---

The code from this lesson is in this folder: [`before.html`](before.html), [`book.html`](book.html), [`seo.js`](seo.js).

← [Accessibility basics](../../2-html/23-accessibility-basics) · [Contents](../../README.md) · [Dialog, details, and popover](../../2-html/25-dialog-details-and-popover) →
