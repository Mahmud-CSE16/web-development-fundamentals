# Links and file paths

Lesson 14 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/14-links-and-paths)

[![Watch the video: Links and file paths](figures/video.jpg)](https://www.youtube.com/watch?v=GsRS54Wh_WQ)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=GsRS54Wh_WQ)** · 14 min · available from 13 January 2027, 00:00 UTC

> In this lesson you'll connect pages with links, and learn relative and absolute paths so a link works on your machine and on the live site.

## What you'll learn

- Write a link with the `a` element and its `href` attribute
- Choose between an absolute URL and a relative path
- Write a relative path that goes into a folder or up out of one
- Jump to a spot inside a page, and start an email from a link
- Open a link in a new tab and know when that is worth doing

## Concept

A link is an `a` element, short for anchor. Its `href` attribute holds the destination, and its content is the text a visitor clicks. Links are the hypertext in HTML: they are what turns separate documents into a web.

| Piece     | In the example        | Job                         |
|-----------|-----------------------|-----------------------------|
| Element   | `a`                   | Marks the text as a link    |
| Attribute | `href="catalog.html"` | Says where the link goes    |
| Content   | Browse the catalog    | What the visitor clicks     |

The destination can be written two ways. An absolute URL is the complete address, starting with the scheme, and it means the same thing wherever it is used. A relative path leaves out everything the current page already knows. It is the difference between a full postal address and "two doors down".

| Kind     | Looks like                  | Use it for                |
|----------|-----------------------------|---------------------------|
| Absolute | `https://example.com/books` | Pages on other sites      |
| Relative | `catalog.html`              | Pages on your own site    |

A relative path is read from the folder of the page that contains the link, so you need to know how your files are arranged. This is the small site used in this lesson: two pages at the top, and one page inside a folder called `books`.

```mermaid
flowchart TD
  A[The site folder] --> B[index.html]
  A --> C[catalog.html]
  A --> D[books]
  D --> E[dune.html]
```

*Two pages at the top level, one page inside a folder.*

Four spellings cover almost every path you will write. A name with nothing in front means the same folder. A folder name and a slash goes down. Two dots and a slash goes up one folder. A leading slash starts from the top of the site, wherever the current page is.

| You write          | It means                              |
|--------------------|---------------------------------------|
| `catalog.html`     | A file in the same folder             |
| `books/dune.html`  | Go down into `books` first            |
| `../catalog.html`  | Go up one folder first                |
| `/catalog.html`    | Start from the top of the site        |

Relative paths are what let a site move. The same link works on your machine while you build and on the live site after you publish, because the browser fills in the missing front part from wherever the page was loaded.

```mermaid
flowchart LR
  A["href: catalog.html"] --> B["Your machine: localhost:8000/catalog.html"]
  A --> C["Live site: harborbooks.example/catalog.html"]
```

*One relative link, two homes. Nothing in the file has to change.*

A link can also point at a spot inside a page. Give the target element an `id` attribute, a name that is used only once on that page. A link whose `href` is a hash sign and that name scrolls to it. This is the fragment from the lesson on URLs.

| You write               | The link goes to                          |
|-------------------------|-------------------------------------------|
| `href="#visit"`         | The element with `id="visit"` on this page |
| `href="index.html#visit"` | The same spot, from another page        |

The destination does not have to be a page, and a link does not have to open in the same tab. A different scheme starts an email or a phone call. The `target` attribute opens a new tab; use it sparingly, because it takes the Back button away from the visitor.

| You write                    | What happens                             |
|------------------------------|------------------------------------------|
| `href="mailto:hello@harborbooks.example"` | A new email opens, already addressed |
| `href="tel:+15550100"`       | A phone offers to call the number        |
| `target="_blank"`            | The link opens in a new tab              |
| `rel="noopener"`             | The new tab cannot control the old one   |

## Code

You are not expected to write this one. It asks the URL tool from the lesson on URLs to resolve six links as if they sat on the Dune page, which is the same work the browser does on every click.

```javascript
// resolve.js
const page = "https://harborbooks.example/books/dune.html";
const links = [
  "frankenstein.html",
  "../catalog.html",
  "../images/dune.jpg",
  "/index.html",
  "#reviews",
  "https://example.com/",
];

for (const href of links) {
  console.log(href.padEnd(21), new URL(href, page).href);
}
```

**What the code does**

- **Line 1**: The address of the page that holds the links. It sits inside the books folder.
- **Lines 2-9**: Six values a link could have: same folder, up one folder, up and into another folder, from the top of the site, a fragment, and an absolute URL.
- **Lines 11-13**: For each one, print the link as written, then the full address it resolves to from that page.
- **Output**: The first link stays inside books. The two that start with two dots climb out of it. The leading slash ignores the folder completely, the fragment keeps the whole address and adds a hash, and the absolute URL is untouched.

**Output**

```text
frankenstein.html     https://harborbooks.example/books/frankenstein.html
../catalog.html       https://harborbooks.example/catalog.html
../images/dune.jpg    https://harborbooks.example/images/dune.jpg
/index.html           https://harborbooks.example/index.html
#reviews              https://harborbooks.example/books/dune.html#reviews
https://example.com/  https://example.com/
```

Now the real pages. The home page has three links in a list, a few paragraphs to make it tall enough to scroll, and a heading with an `id` near the bottom.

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
    <ul>
      <li><a href="catalog.html">Browse the catalog</a></li>
      <li><a href="books/dune.html">Book of the week: Dune</a></li>
      <li><a href="#visit">Find the shop</a></li>
    </ul>
    <h2>About us</h2>
    <p>We are an independent bookshop by the water.</p>
    <p>Every book on our shelves was chosen by someone who read it.</p>
    <p>Ask us for a recommendation. It is the best part of the job.</p>
    <h2 id="visit">Visit us</h2>
    <p>12 Quay Street. Open every day, 9 to 6.</p>
    <p><a href="mailto:hello@harborbooks.example">Email the shop</a></p>
  </body>
</html>
```

**What the code does**

- **Line 10**: A link to a file in the same folder as this page.
- **Line 11**: A link that goes down into the books folder.
- **Line 12**: A link to a spot on this same page. The hash sign is followed by an id.
- **Line 18**: The target of that link: a heading whose id is visit.
- **Line 20**: A mailto link. Clicking it opens the visitor's email program instead of a page.

The browser draws links blue and underlined without being asked. Nothing else marks them, which is why the text of a link has to say where it leads.

![The home page. Three links at the top, and more page below the edge.](figures/fig-03.jpg)

*The home page. Three links at the top, and more page below the edge.*

This is the same page after one click on Find the shop. No new page was loaded. The browser scrolled down to the heading with that `id`, as far as this short page allows.

![After clicking the in-page link, the page has scrolled to Visit us.](figures/fig-04.jpg)

*After clicking the in-page link, the page has scrolled to Visit us.*

The catalog page lists the book and links back home. Its link to Dune has a mistake in it, left there on purpose.

```html
<!-- catalog.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Catalog</title>
  </head>
  <body>
    <h1>Catalog</h1>
    <ul>
      <li><a href="dune.html">Dune</a></li>
    </ul>
    <p><a href="index.html">Back to the home page</a></p>
  </body>
</html>
```

**What the code does**

- **Line 10**: The link to the Dune page. It names the file but not the folder the file is in.
- **Line 12**: A link back to the home page, which is in the same folder as the catalog.

Clicking Browse the catalog on the home page loads this file. The address bar changed, because this time the browser requested a different page.

![The catalog page, reached by clicking a link on the home page.](figures/fig-05.jpg)

*The catalog page, reached by clicking a link on the home page.*

The Dune page lives inside the `books` folder, so its link back to the catalog has to climb out first. Its last link leaves the site and opens in a new tab.

```html
<!-- books/dune.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Dune</title>
  </head>
  <body>
    <h1>Dune</h1>
    <p>Frank Herbert. $12.99.</p>
    <p><a href="../catalog.html">Back to the catalog</a></p>
    <p><a href="https://example.com/" target="_blank"
      rel="noopener">Read about the author (opens in a new tab)</a></p>
  </body>
</html>
```

**What the code does**

- **Line 10**: Two dots and a slash: go up out of books, then find catalog.html there.
- **Lines 11-12**: An absolute URL to another site, with target set to open a new tab and rel set to noopener. The link text warns the visitor that a new tab is coming.

The file exists, but clicking Dune in the catalog gives this. The link asked for `dune.html` next to the catalog, and nothing is there, so the server answered with a 404.

![A real 404 from the server. The path in the link was wrong.](figures/fig-06.jpg)

*A real 404 from the server. The path in the link was wrong.*

The fix is one word in the path. Line 10 now names the folder before the file.

```html
<!-- catalog.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Catalog</title>
  </head>
  <body>
    <h1>Catalog</h1>
    <ul>
      <li><a href="books/dune.html">Dune</a></li>
    </ul>
    <p><a href="index.html">Back to the home page</a></p>
  </body>
</html>
```

**What the code does**

- **Line 10**: The corrected link: into the books folder, then the file.

The same click now lands on the Dune page, and the address bar shows the folder in the path.

![After the fix, the link reaches the page inside the folder.](figures/fig-07.jpg)

*After the fix, the link reaches the page inside the folder.*

## Try it yourself

Make a folder with `index.html` and `about.html`, and a folder inside it called `notes` holding `first.html`. Link every page to the other two, using relative paths only. Then add an `id` to a heading on the home page and link to it from `first.html`.

## Common mistakes

- Copying a path from your computer, such as one that starts with a drive letter or your user folder. It works on your machine and nowhere else. Paths in links are written from the page, not from the disk.
- Mismatching capital letters. A link to `Catalog.html` may find `catalog.html` on your laptop and fail on the live site, because most web servers treat those as two different names. Keep file names lowercase.
- Writing "click here" as link text. People using a screen reader often move from link to link, hearing only the link text. Say where the link goes.

## What's next

- A link is an `a` element; `href` holds the destination and the content is what people click.
- Use relative paths inside your own site and absolute URLs for other sites; `../` climbs one folder up.
- A hash sign and an `id` jumps within a page, and a wrong path gives a 404, not an error in your file.

The path rules from this lesson are not only for links. The next lesson uses them again to put images on a page, and looks at how to keep those images fast and meaningful.

---

The code from this lesson is in this folder: [`catalog.html`](catalog.html), [`index.html`](index.html), [`resolve.js`](resolve.js).

← [Text: headings, paragraphs, and lists](../../2-html/13-text-headings-and-lists) · [Contents](../../README.md) · [Images](../../2-html/15-images) →
