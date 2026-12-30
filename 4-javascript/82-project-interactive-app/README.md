# Project: an interactive web app

Lesson 82 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/82-project-interactive-app)

[![Watch the video: Project: an interactive web app](figures/video.jpg)](https://www.youtube.com/watch?v=2KPlzDDl1g8)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=2KPlzDDl1g8)** · 17 min · available from 23 February 2027, 00:00 UTC

> In this lesson you'll add search, a saved reading list, and a catalog loaded with fetch to the bookshop site.

## What you'll learn

- Load a catalog from a JSON file with `fetch` and build designed book cards from it
- Filter the cards as the visitor types, and by a genre chosen from a list
- Keep a reading list in `localStorage` so it survives a reload
- Redraw the page from its data with one function
- Split a working script into modules without changing what it does

## Concept

Harbor Books has a new request. The six books are typed into the catalog page by hand, and the owner wants to change the stock without touching a page. Visitors want to find a book quickly and keep a list of the ones they mean to read. Each wish maps onto something you already know.

| The shop wants                     | You build it with              |
|------------------------------------|--------------------------------|
| Books kept in one data file        | `fetch` and JSON               |
| Search that reacts while typing    | The `input` event and `filter` |
| A genre filter                     | A `select` and the `change` event |
| A reading list that is remembered  | `localStorage`                 |
| Code that stays readable           | Modules                        |

The books move out of the HTML and into `books.json`, which now holds everything a card shows: a short blurb, a rating, and the path to the cover. When the page loads, the script fetches that file, parses it into an array, and builds one card per book with the same classes the CSS project styled.

```mermaid
flowchart LR
  A["books.json"] --> B[fetch]
  B --> C[An array of books]
  C --> D[One card per book]
```

*The data lives in one file. The page is built from it.*

The page has to remember four things, and together they are called its `state`: the books that were loaded, the text in the search box, the chosen genre, and the ids on the reading list. The whole design rests on one rule. Every event changes the state and then calls a single function, `update`, which redraws the page from the state.

```mermaid
flowchart LR
  A[Catalog loaded] --> D(update)
  B[Visitor types or picks a genre] --> D
  C[Visitor clicks a button] --> D
  D --> E[Cards and count]
  D --> F[Reading list]
```

*Three kinds of events, one function that draws.*

You will build it in four steps and look at the page after each one. That is how a project of any size stays under control: when something breaks, it broke in the last small step.

```mermaid
flowchart LR
  A[Starter page] --> B[1. Load and show]
  B --> C[2. Search and filter]
  C --> D[3. Reading list]
  D --> E[4. Modules]
```

*Four steps, with a working page after every one.*

In the last step the script is cut into three files, each with one job. Nothing about the page changes in that step. What changes is how easy it is to find a piece of code a month from now.

| File                 | Its one job                                  |
|----------------------|----------------------------------------------|
| `js/books.js`        | Load the catalog and decide what matches     |
| `js/reading-list.js` | Read and save the reading list               |
| `catalog.js`         | Connect the page to the other two            |

## Code

The starter is the finished site from the CSS project. Only the catalog page changes: its six hand-written cards are gone, and in their place are a toolbar with a search box and a genre list, a status line, an empty grid, and a reading list panel.

```html
<!-- catalog.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Catalog | Harbor Books</title>
    <meta name="description" content="All six books in stock at Harbor Books. Search by title or author, filter by genre, and keep a reading list.">
    <link rel="icon" href="images/favicon.png">
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="catalog.css">
    <script src="catalog.js" defer></script>
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to main content</a>
    <header class="site-header">
      <a class="logo" href="index.html">
        <img src="images/harbor-logo.svg" alt="" width="36" height="36">
        Harbor Books
      </a>
      <nav class="site-nav" aria-label="Main">
        <a href="index.html">Home</a>
        <a href="catalog.html" aria-current="page">Catalog</a>
        <a href="index.html#book-club">Book club</a>
        <a href="contact.html">Contact</a>
      </nav>
    </header>
    <main id="main">
      <div class="page-intro">
        <p class="eyebrow">The shelves</p>
        <h1>Catalog</h1>
        <p class="lead">Find a book by its title or its author, and keep a list of the ones you mean to read.</p>
      </div>
      <div class="section catalog-layout">
        <div>
          <form class="card toolbar" role="search">
            <p class="field">
              <label for="search">Search</label>
              <input type="search" id="search" placeholder="Title or author">
            </p>
            <p class="field">
              <label for="genre">Genre</label>
              <select id="genre">
                <option value="">All genres</option>
              </select>
            </p>
          </form>
          <p class="status" id="status" aria-live="polite">Loading the catalog...</p>
          <section class="book-grid" id="catalog" aria-label="Books"></section>
        </div>
        <aside class="card reading-list">
          <h2>Your reading list</h2>
          <ul id="reading-list"></ul>
          <p class="list-total" id="list-total">Nothing saved yet. Add a book and it waits here, even after you close the page.</p>
        </aside>
      </div>
    </main>
    <footer class="site-footer">
      <p class="footer-name">Harbor Books</p>
      <p>Independent bookshop by the water. 12 Quay Street, open every day, 9 to 6.</p>
      <nav class="footer-nav" aria-label="Footer">
        <a href="catalog.html">Catalog</a>
        <a href="index.html#book-club">Book club</a>
        <a href="contact.html">Contact</a>
        <a href="mailto:hello@harborbooks.example">hello@harborbooks.example</a>
      </nav>
      <p class="fine-print">&copy; 2026 Harbor Books. Prices in US dollars.</p>
    </footer>
  </body>
</html>
```

**What the code does**

- **Lines 9-11**: Two stylesheets, the site's own and a small one for the catalog's new parts, and one script with defer, so it runs after the page is parsed.
- **Lines 28-32**: The introduction, as in the CSS project.
- **Lines 35-46**: The toolbar is a form card with two fields: a search box and a select whose only option so far is All genres.
- **Line 47**: A status paragraph. aria-live makes a screen reader announce its text when the script changes it.
- **Line 48**: The empty section the cards will go into. It has the class book-grid, so the cards get the grid from the CSS project.
- **Lines 50-54**: The reading list panel: a heading, an empty list, and a line for the total.

The new stylesheet styles only what the catalog adds. Everything else, including the book cards themselves, comes from the existing `styles.css`.

```css
/* catalog.css */
.catalog-layout { display: grid; gap: var(--space-6); align-items: start; }
.toolbar { display: flex; flex-wrap: wrap; gap: var(--space-4); margin-bottom: var(--space-4); padding: var(--space-4) var(--space-5); }
.toolbar .field { flex: 1 1 12rem; margin: 0; }
.toolbar input, .toolbar select { height: 3rem; }
.status { margin-bottom: var(--space-5); font-size: 0.95rem; color: var(--muted); }
.book-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  width: 100%;
  margin-top: auto;
  padding-top: var(--space-3);
}
.book-foot .price { margin: 0; padding: 0; }
.button-small { flex: 1 0 100%; justify-content: center; padding: var(--space-2) var(--space-4); font-size: 0.9rem; }
.button[aria-pressed="true"] { border-color: var(--accent); background: var(--accent-soft); color: var(--accent-text); }
.reading-list h2 { font-size: var(--step-2); }
.reading-list ul { margin: 0 0 var(--space-4); padding: 0; list-style: none; }
.reading-list li { display: flex; justify-content: space-between; gap: var(--space-3); padding: var(--space-3) 0; border-bottom: 1px solid var(--line); }
.reading-list li span { color: var(--muted); }
.list-total { margin: 0; color: var(--muted); }

@media (min-width: 1024px) {
  .catalog-layout { grid-template-columns: 1fr 18rem; }
  .reading-list { position: sticky; top: 96px; }
}
```

**What the code does**

- **Lines 1-5**: The catalog layout is a grid. The toolbar's two fields share a row and wrap on a phone, both 48 pixels tall, and the status line is small and muted.
- **Lines 6-17**: The foot of each card holds the price and a button, which takes a full row of its own so every card's button lines up.
- **Line 18**: A button whose aria-pressed is true, meaning the book is on the list, turns pale brass instead of slate.
- **Lines 19-23**: The reading list: a heading, an unstyled list with a line under each book, and the total.
- **Lines 25-28**: From 1024 pixels the reading list moves to a column on the right and stays in view while the cards scroll.

The catalog itself is data now. Each book is one object with eight properties; the ids and prices are the ones the shop has always used.

```json
// books.json
[
  {
    "id": "dune",
    "title": "Dune",
    "author": "Frank Herbert",
    "price": 12.99,
    "genre": "Science fiction",
    "rating": 4.8,
    "cover": "images/dune.jpg",
    "blurb": "A young heir, a desert planet, and the spice everyone wants. The science fiction epic that started it all."
  },
  {
    "id": "war-and-peace",
    "title": "War and Peace",
    "author": "Leo Tolstoy",
    "price": 14.50,
    "genre": "Classic",
    "rating": 4.5,
    "cover": "images/war-and-peace.jpg",
    "blurb": "Five families, Napoleon's march on Moscow, and the question of how to live a good life."
  },
  {
    "id": "pride-and-prejudice",
    "title": "Pride and Prejudice",
    "author": "Jane Austen",
    "price": 9.99,
    "genre": "Classic",
    "rating": 4.7,
    "cover": "images/pride-and-prejudice.jpg",
    "blurb": "Elizabeth Bennet meets the proud Mr. Darcy, and both learn that first impressions can be wrong."
  },
  {
    "id": "moby-dick",
    "title": "Moby-Dick",
    "author": "Herman Melville",
    "price": 11.25,
    "genre": "Adventure",
    "rating": 4.1,
    "cover": "images/moby-dick.jpg",
    "blurb": "Captain Ahab chases the white whale across every ocean, and takes his whole crew with him."
  },
  {
    "id": "frankenstein",
    "title": "Frankenstein",
    "author": "Mary Shelley",
    "price": 8.75,
    "genre": "Horror",
    "rating": 4.4,
    "cover": "images/frankenstein.jpg",
    "blurb": "A young scientist builds a living creature, then runs from what he has made."
  },
  {
    "id": "the-odyssey",
    "title": "The Odyssey",
    "author": "Homer",
    "price": 10.00,
    "genre": "Poetry",
    "rating": 4.3,
    "cover": "images/the-odyssey.jpg",
    "blurb": "Ten years after the Trojan War, Odysseus is still trying to sail home to his family."
  }
]
```

**What the code does**

- **Lines 2-11**: Dune: an id, the title, the author, a price as a number, the genre, a rating with one decimal, the path to its cover image, and a one-sentence blurb.
- **Lines 12-61**: The other five books in the shop's usual order, with the same eight properties.

The rest of the site comes along unchanged from the CSS project: the home page, the book page, and the contact page.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Harbor Books | Independent bookshop by the water</title>
    <meta name="description" content="Harbor Books is an independent bookshop at 12 Quay Street. New and classic books, a monthly book club, open every day, 9 to 6.">
    <link rel="icon" href="images/favicon.png">
    <link rel="stylesheet" href="styles.css">
    <meta property="og:title" content="Harbor Books">
    <meta property="og:description" content="Independent bookshop by the water.">
    <meta property="og:image" content="https://harborbooks.example/images/social-card.jpg">
    <meta property="og:url" content="https://harborbooks.example/">
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to main content</a>
    <header class="site-header">
      <a class="logo" href="index.html">
        <img src="images/harbor-logo.svg" alt="" width="36" height="36">
        Harbor Books
      </a>
      <nav class="site-nav" aria-label="Main">
        <a href="index.html" aria-current="page">Home</a>
        <a href="catalog.html">Catalog</a>
        <a href="index.html#book-club">Book club</a>
        <a href="contact.html">Contact</a>
      </nav>
    </header>
    <main id="main">
      <section class="hero">
        <img class="hero-image" src="images/shop-front-small.jpg" srcset="images/shop-front-small.jpg 800w, images/shop-front.jpg 1600w" sizes="100vw" alt="The Harbor Books shop front at sunset: a slate blue window full of books, two bicycles outside, and boats in the harbor behind" width="640" height="240">
        <div class="hero-text">
          <p class="eyebrow">12 Quay Street, open every day 9 to 6</p>
          <h1>Independent bookshop by the water</h1>
          <p class="lead">New and classic books, chosen by people who read them, in an old harbor shop with a reading corner by the window.</p>
          <p class="actions">
            <a class="button" href="catalog.html">Browse the shelves</a>
            <a class="button button-ghost" href="contact.html">Plan a visit</a>
          </p>
        </div>
      </section>
      <section class="section">
        <h2>Staff picks</h2>
        <p class="section-intro">Three books we keep pressing into people's hands this month.</p>
        <div class="book-grid">
          <article class="book-card">
            <img class="book-cover" src="images/dune.jpg" alt="Cover of Dune: a cloaked figure on a desert dune under two moons" width="120" height="180" loading="lazy">
            <div class="book-body">
              <p class="pill">Science fiction</p>
              <h3 class="book-title"><a href="book.html">Dune</a></h3>
              <p class="book-author">Frank Herbert</p>
              <p class="rating"><span aria-hidden="true">★★★★★</span> 4.8 out of 5</p>
              <p class="price">$12.99</p>
            </div>
          </article>
          <article class="book-card">
            <img class="book-cover" src="images/pride-and-prejudice.jpg" alt="Cover of Pride and Prejudice: a woman in a white dress walking a garden path toward a country house" width="120" height="180" loading="lazy">
            <div class="book-body">
              <p class="pill">Classic</p>
              <h3 class="book-title">Pride and Prejudice</h3>
              <p class="book-author">Jane Austen</p>
              <p class="rating"><span aria-hidden="true">★★★★★</span> 4.7 out of 5</p>
              <p class="price">$9.99</p>
            </div>
          </article>
          <article class="book-card">
            <img class="book-cover" src="images/the-odyssey.jpg" alt="Cover of The Odyssey: a Greek ship under sail on a red sea at sunset" width="120" height="180" loading="lazy">
            <div class="book-body">
              <p class="pill">Poetry</p>
              <h3 class="book-title">The Odyssey</h3>
              <p class="book-author">Homer</p>
              <p class="rating"><span aria-hidden="true">★★★★☆</span> 4.3 out of 5</p>
              <p class="price">$10.00</p>
            </div>
          </article>
        </div>
        <p><a class="more-link" href="catalog.html">See all six books in the catalog</a></p>
      </section>
      <section class="section feature">
        <img src="images/shop-interior.jpg" alt="Inside the shop: tall wooden shelves with a rolling ladder, a round table of new books, and a leather armchair by a window over the harbor" width="640" height="360" loading="lazy">
        <div class="feature-text">
          <p class="eyebrow">Our story</p>
          <h2>A bookshop with a view of the boats</h2>
          <p>Harbor Books opened in 1998 in an old sail loft on Quay Street. The ceilings are high, the floor creaks, and the big window looks straight out over the harbor.</p>
          <p>Every book on our shelves was chosen by one of the four of us. Ask for a recommendation and you will get a real one, with a reason.</p>
        </div>
      </section>
      <section class="section feature feature-flip" id="book-club">
        <img src="images/book-club.jpg" alt="Seven readers laughing together in armchairs around a small table with tea and a candle, books open on their laps" width="640" height="360" loading="lazy">
        <div class="feature-text">
          <p class="eyebrow">Book club</p>
          <h2>First Thursday of every month</h2>
          <p>One book, a pot of tea, and a room full of opinions. We meet at 7 pm among the shelves, and everyone is welcome, whether you finished the book or not.</p>
          <p><strong>Next month:</strong> Frankenstein by Mary Shelley.</p>
          <p><a class="button" href="contact.html">Save me a seat</a></p>
        </div>
      </section>
      <section class="section visit">
        <h2>Visit us</h2>
        <div class="card">
          <table class="hours">
            <caption>Opening hours</caption>
            <tr>
              <th scope="col">Day</th>
              <th scope="col">Opens</th>
              <th scope="col">Closes</th>
            </tr>
            <tr>
              <th scope="row">Monday to Friday</th>
              <td>9 am</td>
              <td>6 pm</td>
            </tr>
            <tr>
              <th scope="row">Saturday and Sunday</th>
              <td>9 am</td>
              <td>6 pm</td>
            </tr>
          </table>
        </div>
        <address class="card visit-address">
          <strong>Harbor Books</strong><br>
          12 Quay Street, by the ferry steps<br>
          <a href="mailto:hello@harborbooks.example">hello@harborbooks.example</a>
        </address>
      </section>
    </main>
    <footer class="site-footer">
      <p class="footer-name">Harbor Books</p>
      <p>Independent bookshop by the water. 12 Quay Street, open every day, 9 to 6.</p>
      <nav class="footer-nav" aria-label="Footer">
        <a href="catalog.html">Catalog</a>
        <a href="index.html#book-club">Book club</a>
        <a href="contact.html">Contact</a>
        <a href="mailto:hello@harborbooks.example">hello@harborbooks.example</a>
      </nav>
      <p class="fine-print">&copy; 2026 Harbor Books. Prices in US dollars.</p>
    </footer>
  </body>
</html>
```

**What the code does**

- **Line 9**: The home page links styles.css, the same as before.
- **Lines 42-78**: Its staff picks stay written in HTML. They are a choice by the staff, not a list from the data.

```html
<!-- book.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Dune by Frank Herbert | Harbor Books</title>
    <meta name="description" content="Dune by Frank Herbert: a desert planet, a great family, and the most valuable substance in the universe. In stock at Harbor Books for $12.99.">
    <link rel="icon" href="images/favicon.png">
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to main content</a>
    <header class="site-header">
      <a class="logo" href="index.html">
        <img src="images/harbor-logo.svg" alt="" width="36" height="36">
        Harbor Books
      </a>
      <nav class="site-nav" aria-label="Main">
        <a href="index.html">Home</a>
        <a href="catalog.html">Catalog</a>
        <a href="index.html#book-club">Book club</a>
        <a href="contact.html">Contact</a>
      </nav>
    </header>
    <main id="main">
      <p class="breadcrumbs"><a href="index.html">Home</a> / <a href="catalog.html">Catalog</a> / Dune</p>
      <article class="book-detail">
        <img class="detail-cover" src="images/dune.jpg" srcset="images/dune.jpg 400w, images/dune-large.jpg 800w" sizes="(min-width: 720px) 320px, 80vw" alt="Cover of Dune: a cloaked figure on a desert dune under two moons" width="200" height="300">
        <div class="detail-text">
          <p class="pill">Science fiction</p>
          <h1>Dune</h1>
          <p class="book-author">by Frank Herbert</p>
          <p class="rating"><span aria-hidden="true">★★★★★</span> 4.8 out of 5, from 126 ratings</p>
          <p class="detail-price">$12.99</p>
          <p>On the desert planet Arrakis, water is worth more than gold, and the spice that grows in the sand is worth more than anything. When his family is given the planet to rule, young Paul Atreides walks into a trap that was set years before he was born.</p>
          <p>Frank Herbert spent six years building this world: its politics, its religion, its ecology. Sixty years later it still feels like the most complete invented world in science fiction, and it is the book our staff recommend most.</p>
          <dl class="details">
            <dt>Pages</dt>
            <dd>688</dd>
            <dt>First published</dt>
            <dd>1965</dd>
            <dt>Genre</dt>
            <dd>Science fiction</dd>
            <dt>Format</dt>
            <dd>Paperback</dd>
          </dl>
          <p class="actions">
            <a class="button" href="contact.html">Reserve a copy</a>
            <a class="button button-ghost" href="#reviews">Read the reviews</a>
          </p>
          <details>
            <summary>How does reserving work?</summary>
            <p>Send us a message and we keep a copy at the counter for three days. You pay when you collect it.</p>
          </details>
        </div>
      </article>
      <section class="section reviews" id="reviews">
        <h2>What readers say</h2>
        <div class="review-grid">
          <figure class="card review">
            <p class="rating"><span aria-hidden="true">★★★★★</span> 5 out of 5</p>
            <blockquote>
              <p>I read it in one weekend and missed my stop on the ferry twice.</p>
            </blockquote>
            <figcaption>Maya, bookseller</figcaption>
          </figure>
          <figure class="card review">
            <p class="rating"><span aria-hidden="true">★★★★☆</span> 4 out of 5</p>
            <blockquote>
              <p>The first hundred pages are slow. Keep going. The rest is worth it.</p>
            </blockquote>
            <figcaption>Arjun, book club member</figcaption>
          </figure>
          <figure class="card review">
            <p class="rating"><span aria-hidden="true">★★★★★</span> 5 out of 5</p>
            <blockquote>
              <p>I bought it for my son and then read it first. Now we argue about it at dinner.</p>
            </blockquote>
            <figcaption>Helen, regular customer</figcaption>
          </figure>
        </div>
      </section>
    </main>
    <footer class="site-footer">
      <p class="footer-name">Harbor Books</p>
      <p>Independent bookshop by the water. 12 Quay Street, open every day, 9 to 6.</p>
      <nav class="footer-nav" aria-label="Footer">
        <a href="catalog.html">Catalog</a>
        <a href="index.html#book-club">Book club</a>
        <a href="contact.html">Contact</a>
        <a href="mailto:hello@harborbooks.example">hello@harborbooks.example</a>
      </nav>
      <p class="fine-print">&copy; 2026 Harbor Books. Prices in US dollars.</p>
    </footer>
  </body>
</html>
```

**What the code does**

- **Lines 27-56**: The book page for Dune, unchanged.
- **Lines 57-81**: Its reviews, unchanged.

```html
<!-- contact.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Contact | Harbor Books</title>
    <meta name="description" content="Send Harbor Books a message about a book, an order, or the book club, or visit us at 12 Quay Street, open every day, 9 to 6.">
    <link rel="icon" href="images/favicon.png">
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to main content</a>
    <header class="site-header">
      <a class="logo" href="index.html">
        <img src="images/harbor-logo.svg" alt="" width="36" height="36">
        Harbor Books
      </a>
      <nav class="site-nav" aria-label="Main">
        <a href="index.html">Home</a>
        <a href="catalog.html">Catalog</a>
        <a href="index.html#book-club">Book club</a>
        <a href="contact.html" aria-current="page">Contact</a>
      </nav>
    </header>
    <main id="main">
      <div class="page-intro">
        <p class="eyebrow">Visit and contact</p>
        <h1>Come and see us</h1>
        <p class="lead">Ask about a book, reserve a copy, or save a seat at the book club. We answer every message within a day.</p>
      </div>
      <div class="contact-layout">
        <form class="card contact-form" action="contact.html" method="get">
          <h2>Send us a message</h2>
          <p class="field">
            <label for="name">Your name</label>
            <input type="text" id="name" name="name" autocomplete="name" required>
          </p>
          <p class="field">
            <label for="email">Your email</label>
            <input type="email" id="email" name="email" autocomplete="email" required>
          </p>
          <p class="field">
            <label for="subject">Subject</label>
            <select id="subject" name="subject" required>
              <option value="">Choose one</option>
              <option value="book">A question about a book</option>
              <option value="reserve">Reserve a copy</option>
              <option value="club">The book club</option>
              <option value="other">Something else</option>
            </select>
          </p>
          <p class="field">
            <label for="message">Message</label>
            <textarea id="message" name="message" rows="5" minlength="10" required></textarea>
          </p>
          <p><button class="button" type="submit">Send message</button></p>
        </form>
        <aside class="card visit-card">
          <img src="images/reading-corner.jpg" alt="The reading corner: a worn leather armchair with a tartan blanket, a cup of tea on a side table, and the harbor through the window" width="320" height="180" loading="lazy">
          <h2>Find the shop</h2>
          <address>
            12 Quay Street, by the ferry steps<br>
            <a href="mailto:hello@harborbooks.example">hello@harborbooks.example</a>
          </address>
          <h3>Opening hours</h3>
          <p>Open every day, 9 am to 6 pm.</p>
          <h3>Book club</h3>
          <p>First Thursday of every month, 7 pm.</p>
        </aside>
      </div>
    </main>
    <footer class="site-footer">
      <p class="footer-name">Harbor Books</p>
      <p>Independent bookshop by the water. 12 Quay Street, open every day, 9 to 6.</p>
      <nav class="footer-nav" aria-label="Footer">
        <a href="catalog.html">Catalog</a>
        <a href="index.html#book-club">Book club</a>
        <a href="contact.html">Contact</a>
        <a href="mailto:hello@harborbooks.example">hello@harborbooks.example</a>
      </nav>
      <p class="fine-print">&copy; 2026 Harbor Books. Prices in US dollars.</p>
    </footer>
  </body>
</html>
```

**What the code does**

- **Lines 31-70**: The contact form and the visit card, unchanged.

The six stylesheets from the CSS project are joined into one `styles.css` in the same order, the way a build tool would join them. Not a rule inside them changes.

```css
/* styles.css */
/* ---------- tokens ---------- */
:root {
  --brand: #2f3e5c;
  --brand-deep: #233049;
  --accent: #c8963e;
  --accent-text: #8a5f1a;
  --accent-soft: #f5e9d3;
  --ink: #1f2430;
  --muted: #5b6272;
  --paper: #fbf8f3;
  --surface: #ffffff;
  --shelf: #f1eadf;
  --line: #e6dece;
  --heading: #2f3e5c;
  --button: #2f3e5c;
  --button-text: #ffffff;
  --header: rgb(251 248 243 / 0.9);

  --font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-display: Georgia, "Times New Roman", serif;
  --step-0: 1.0625rem;
  --step-1: 1.33rem;
  --step-2: 1.66rem;
  --step-3: 2.07rem;
  --step-4: clamp(2.4rem, 5vw + 1rem, 4rem);

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 48px;
  --space-8: 64px;
  --space-9: 96px;

  --radius-sm: 8px;
  --radius: 12px;
  --radius-lg: 16px;
  --shadow-sm: 0 1px 2px rgb(31 36 48 / 0.06), 0 4px 12px rgb(31 36 48 / 0.06);
  --shadow-lg: 0 2px 4px rgb(31 36 48 / 0.08), 0 18px 40px rgb(31 36 48 / 0.16);
  --page: 72rem;
}

@media (prefers-color-scheme: dark) {
  :root {
    --brand: #1b2335;
    --brand-deep: #0d1119;
    --accent: #d9aa57;
    --accent-text: #e3b96e;
    --accent-soft: #3a3022;
    --ink: #ece6dc;
    --muted: #a9adb8;
    --paper: #11151d;
    --surface: #1a1f2b;
    --shelf: #222838;
    --line: #2d3445;
    --heading: #f3ede3;
    --button: #d9aa57;
    --button-text: #1a1406;
    --header: rgb(17 21 29 / 0.88);
    --shadow-sm: 0 1px 2px rgb(0 0 0 / 0.4), 0 4px 12px rgb(0 0 0 / 0.25);
    --shadow-lg: 0 2px 4px rgb(0 0 0 / 0.4), 0 18px 40px rgb(0 0 0 / 0.5);
  }
}

/* ---------- base ---------- */
*, *::before, *::after { box-sizing: border-box; }
:root { color-scheme: light dark; }
body {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--step-0);
  line-height: 1.6;
  color: var(--ink);
  background: var(--paper);
}
h1, h2, h3 {
  margin: 0 0 var(--space-3);
  font-family: var(--font-display);
  font-weight: 400;
  line-height: 1.15;
  color: var(--heading);
  text-wrap: balance;
}
h1 { font-size: var(--step-4); letter-spacing: -0.01em; }
h2 { font-size: var(--step-3); }
h3 { font-size: var(--step-1); }
p { margin: 0 0 var(--space-4); max-width: 65ch; }
img { display: block; max-width: 100%; height: auto; }
a { color: inherit; text-decoration-color: var(--accent); text-underline-offset: 3px; }
a:hover { color: var(--accent-text); }
:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; border-radius: 4px; }

/* ---------- layout ---------- */
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2) var(--space-6);
  padding: var(--space-3) max(var(--space-4), (100% - var(--page)) / 2);
  background: var(--header);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--line);
}
.section, .page-intro, .breadcrumbs, .book-detail, .contact-layout {
  width: min(100% - 2 * var(--space-4), var(--page));
  margin-inline: auto;
}
.section { margin-block: var(--space-8); }
.page-intro + .section { margin-top: 0; }
.page-intro { padding-block: var(--space-8) var(--space-6); }
.book-grid, .review-grid { display: grid; gap: var(--space-5); }
.feature, .visit, .book-detail, .contact-layout { display: grid; gap: var(--space-6); }
.site-footer {
  display: grid;
  gap: var(--space-2) var(--space-7);
  padding: var(--space-8) max(var(--space-4), (100% - var(--page)) / 2) var(--space-6);
}

@media (min-width: 720px) {
  .book-grid, .review-grid { grid-template-columns: repeat(3, 1fr); }
  .feature { grid-template-columns: 1fr 1fr; align-items: center; gap: var(--space-8); }
  .feature-flip img { order: 2; }
  .visit { grid-template-columns: 1fr 1fr; align-items: start; }
  .book-detail { grid-template-columns: minmax(220px, 340px) 1fr; gap: var(--space-8); align-items: start; }
  .contact-layout { grid-template-columns: 3fr 2fr; align-items: start; }
  .site-footer { grid-template-columns: 1fr auto; }
}

/* ---------- components ---------- */
.skip-link {
  position: absolute;
  top: -100px;
  left: var(--space-4);
  z-index: 20;
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-sm);
  background: var(--button);
  color: var(--button-text);
}
.skip-link:focus { top: var(--space-3); }
.logo {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  font-family: var(--font-display);
  font-size: var(--step-1);
  color: var(--heading);
  text-decoration: none;
}
.site-nav { display: flex; flex-wrap: wrap; gap: var(--space-1) var(--space-5); }
.site-nav a {
  padding-block: var(--space-1);
  border-bottom: 2px solid transparent;
  font-size: 0.95rem;
  font-weight: 500;
  text-decoration: none;
}
.site-nav a:hover { border-color: var(--line); }
.site-nav a[aria-current="page"] { border-color: var(--accent); }
.eyebrow {
  margin-bottom: var(--space-2);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent-text);
}
.lead { font-size: var(--step-1); line-height: 1.5; color: var(--muted); }
.button {
  display: inline-flex;
  align-items: center;
  padding: var(--space-3) var(--space-5);
  border: 2px solid var(--button);
  border-radius: 999px;
  background: var(--button);
  color: var(--button-text);
  font: inherit;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 150ms, transform 150ms;
}
.button:hover { border-color: var(--brand-deep); background: var(--brand-deep); color: var(--button-text); transform: translateY(-1px); }
.button-ghost { background: transparent; color: var(--heading); }
.button-ghost:hover { border-color: var(--button); background: var(--shelf); color: var(--heading); }
.actions { display: flex; flex-wrap: wrap; gap: var(--space-3); }
.card {
  padding: var(--space-5);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}
.pill {
  display: inline-block;
  margin-bottom: var(--space-2);
  padding: 2px var(--space-3);
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent-text);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.book-card {
  display: grid;
  grid-template-columns: 6.5rem 1fr;
  gap: var(--space-4);
  padding: var(--space-4);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  transition: transform 200ms ease-out, box-shadow 200ms ease-out;
}
.book-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); }
.book-cover {
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  border-radius: 3px 6px 6px 3px;
  box-shadow: 0 2px 4px rgb(0 0 0 / 0.18), 0 10px 22px rgb(0 0 0 / 0.2);
}
.book-body { display: flex; flex-direction: column; align-items: flex-start; }
.book-body p { margin-bottom: var(--space-1); }
.book-title { margin-bottom: 2px; font-size: var(--step-1); }
.book-title a { text-decoration: none; }
.book-title a:hover { text-decoration: underline; }
.book-author { color: var(--muted); }
.rating { font-size: 0.9rem; color: var(--muted); }
.rating span { letter-spacing: 0.08em; color: var(--accent); }
.blurb { font-size: 0.95rem; color: var(--muted); }
.price { margin-top: auto; padding-top: var(--space-2); font-size: var(--step-1); font-weight: 700; color: var(--ink); }
.site-footer { background: var(--brand-deep); color: #c9cdd6; font-size: 0.95rem; }
.footer-name { margin: 0; font-family: var(--font-display); font-size: var(--step-2); color: #ffffff; }
.footer-nav { display: flex; flex-wrap: wrap; align-content: center; gap: var(--space-2) var(--space-5); }
.footer-nav a { color: #ffffff; text-decoration: none; }
.footer-nav a:hover { color: #f0cf8f; }
.fine-print {
  grid-column: 1 / -1;
  max-width: none;
  margin: var(--space-6) 0 0;
  padding-top: var(--space-5);
  border-top: 1px solid rgb(255 255 255 / 0.14);
  font-size: 0.85rem;
  color: #9aa1b0;
}

@media (min-width: 720px) {
  .book-card {
    grid-template-columns: 1fr;
    padding: 0;
    overflow: hidden;
    background: linear-gradient(var(--shelf) 12rem, var(--surface) 12rem);
  }
  .book-cover { width: 9.5rem; margin: var(--space-6) auto 0; }
  .book-body { padding: 0 var(--space-5) var(--space-5); }
  .footer-nav { grid-column: 2; grid-row: 1 / span 2; justify-content: flex-end; }
}

@media (prefers-reduced-motion: reduce) {
  .book-card, .button { transition: none; }
}

/* ---------- home ---------- */
.hero { display: grid; min-height: clamp(460px, 72vh, 620px); color: #ffffff; }
.hero > * { grid-area: 1 / 1; }
.hero-image { width: 100%; height: 100%; object-fit: cover; object-position: 70% 50%; }
.hero-text {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: var(--space-8) max(var(--space-4), (100% - var(--page)) / 2) var(--space-7);
  background: linear-gradient(to top, rgb(15 20 32 / 0.92), rgb(15 20 32 / 0.55) 55%, rgb(15 20 32 / 0.1));
}
.hero h1 { max-width: 14ch; color: #ffffff; }
.hero .eyebrow { color: #f0cf8f; }
.hero .lead { max-width: 46ch; color: rgb(255 255 255 / 0.85); }
.hero .button, .feature-flip .button { border-color: var(--accent); background: var(--accent); color: #1f1606; }
.hero .button:hover, .feature-flip .button:hover { border-color: #ddb062; background: #ddb062; }
.hero .button-ghost { border-color: rgb(255 255 255 / 0.7); background: transparent; color: #ffffff; }
.hero .button-ghost:hover { background: rgb(255 255 255 / 0.12); }
.section-intro { margin-bottom: var(--space-6); color: var(--muted); }
.more-link { display: inline-block; margin-top: var(--space-5); font-weight: 600; }
.feature img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
}
.feature-flip { padding: var(--space-6); border-radius: 24px; background: var(--brand); color: #e9e4da; }
.feature-flip h2 { color: #ffffff; }
.feature-flip .eyebrow { color: #f0cf8f; }
.visit h2 { grid-column: 1 / -1; margin: 0; }
.hours { width: 100%; border-collapse: collapse; }
.hours caption {
  padding-bottom: var(--space-3);
  font-family: var(--font-display);
  font-size: var(--step-1);
  text-align: left;
  color: var(--heading);
}
.hours th, .hours td { padding: var(--space-3) var(--space-2); border-bottom: 1px solid var(--line); text-align: left; }
.hours tr:last-child > * { border-bottom: 0; }
.hours th[scope="col"] { font-size: 0.8rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
.visit-address { font-style: normal; line-height: 1.9; }

@media (min-width: 720px) {
  .hero-text {
    justify-content: center;
    background: linear-gradient(to right, rgb(15 20 32 / 0.9), rgb(15 20 32 / 0.6) 45%, rgb(15 20 32 / 0) 75%);
  }
  .feature-flip { padding: var(--space-8); }
}

/* ---------- pages ---------- */
.breadcrumbs { max-width: none; padding-top: var(--space-6); font-size: 0.9rem; color: var(--muted); }
.book-detail { padding-block: var(--space-5) var(--space-8); }
.detail-cover {
  width: min(100%, 340px);
  aspect-ratio: 2 / 3;
  object-fit: cover;
  border-radius: 4px 10px 10px 4px;
  box-shadow: var(--shadow-lg);
}
.detail-price { font-size: var(--step-2); font-weight: 700; }
.details {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: var(--space-2) var(--space-6);
  margin: var(--space-5) 0;
  padding: var(--space-5);
  border-radius: var(--radius);
  background: var(--shelf);
}
.details dt { padding-top: 2px; font-size: 0.8rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
.details dd { margin: 0; font-weight: 600; }
details { margin-top: var(--space-5); padding: var(--space-4) var(--space-5); border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); }
summary { font-weight: 600; cursor: pointer; }
details p { margin: var(--space-3) 0 0; }
.reviews { padding-top: var(--space-7); border-top: 1px solid var(--line); }
.review { margin: 0; }
.review blockquote {
  margin: 0 0 var(--space-4);
  font-family: var(--font-display);
  font-size: var(--step-1);
  font-style: italic;
  line-height: 1.4;
}
.review figcaption { font-size: 0.9rem; font-weight: 600; color: var(--muted); }
.contact-layout { padding-bottom: var(--space-8); }
.field label { display: block; margin-bottom: var(--space-1); font-size: 0.95rem; font-weight: 600; }
.field input, .field select, .field textarea {
  width: 100%;
  padding: var(--space-3);
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  background: var(--paper);
  color: var(--ink);
  font: inherit;
}
.field :focus-visible { border-color: var(--accent); }
.visit-card { padding: 0 0 var(--space-5); overflow: hidden; }
.visit-card img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; margin-bottom: var(--space-5); }
.visit-card > :not(img) { margin-inline: var(--space-5); }
.visit-card address { margin-bottom: var(--space-4); font-style: normal; }
.visit-card h3 {
  margin-top: var(--space-4);
  margin-bottom: var(--space-1);
  font-family: var(--font-body);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}
.visit-card p { margin-bottom: 0; }
```

**What the code does**

- **Lines 1-65**: The tokens, with the dark theme.
- **Lines 67-93**: The base styles for plain elements.
- **Lines 95-133**: The layout: the sticky header, the centered column, and the grids.
- **Lines 135-270**: The components, including the book card the script will build.
- **Lines 272-385**: The home page styles and the styles for the other pages.

The catalog page before any script. The toolbar and the reading list are there, styled, and the status line still says it is loading, because nothing loads the books yet.

![The starter catalog. A toolbar, an empty grid, and an empty reading list.](figures/fig-04.jpg)

*The starter catalog. A toolbar, an empty grid, and an empty reading list.*

Step one loads the data file and shows it. The script fetches the JSON, keeps the array in `books`, and `update` builds a card for each book, with the same elements and classes the hand-written cards had.

```javascript
// catalog.js
const catalog = document.querySelector("#catalog");
const status = document.querySelector("#status");
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
let books = [];

function el(tag, className, text = "") {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

function stars(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function card(book) {
  const article = el("article", "book-card");
  article.id = book.id;
  const cover = el("img", "book-cover");
  cover.src = book.cover;
  cover.alt = `Cover of ${book.title}`;
  cover.width = 400;
  cover.height = 600;
  cover.loading = "lazy";
  const rating = el("p", "rating", ` ${book.rating} out of 5`);
  const starText = el("span", "", stars(book.rating));
  starText.setAttribute("aria-hidden", "true");
  rating.prepend(starText);
  const foot = el("div", "book-foot");
  foot.append(el("p", "price", money.format(book.price)));
  const body = el("div", "book-body");
  body.append(
    el("p", "pill", book.genre),
    el("h2", "book-title", book.title),
    el("p", "book-author", book.author),
    rating,
    el("p", "blurb", book.blurb),
    foot,
  );
  article.append(cover, body);
  return article;
}

function update() {
  catalog.replaceChildren(...books.map(card));
  status.textContent = `Showing ${books.length} of ${books.length} books`;
}

async function start() {
  try {
    const response = await fetch("books.json");
    if (!response.ok) {
      throw new Error(`Status ${response.status}`);
    }
    books = await response.json();
    update();
  } catch (error) {
    status.textContent = "The catalog could not be loaded.";
    console.error(error);
  }
}

start();
```

**What the code does**

- **Lines 1-4**: Find the two page elements the script writes to, make one price formatter, and start with an empty list of books.
- **Lines 6-11**: A helper that creates an element with a class and some text. textContent means a title is always treated as text, never as HTML.
- **Lines 13-16**: stars turns a rating into five characters: the rating rounded to whole filled stars, the rest empty.
- **Lines 18-30**: card starts the article with the book's id, then the cover image from the book's cover path, with alt text, a size, and lazy loading. The rating line gets the stars in a span hidden from screen readers, followed by the words.
- **Lines 31-44**: The foot holds the price. The body gets the genre pill, the title, the author, the rating, the blurb, and the foot, in the same order as the HTML cards.
- **Lines 46-49**: update replaces everything in the catalog section with one card per book, and writes the count into the status line.
- **Lines 51-65**: start fetches the file. A response that is not ok becomes an error. On success the array is stored and the page is drawn. On any failure the status line says so, and the details go to the console.

Six cards, built from the data file, and they look exactly like the cards in the CSS project, because they are the same HTML. The status line changed from the loading text to the count.

![Step one. The catalog is loaded with fetch and drawn as designed cards.](figures/fig-05.jpg)

*Step one. The catalog is loaded with fetch and drawn as designed cards.*

Step two is search and the genre filter. One function decides whether a book matches, the genre list is filled from the data, and `update` now draws only the books that match.

```javascript
// catalog.js
const catalog = document.querySelector("#catalog");
const status = document.querySelector("#status");
const search = document.querySelector("#search");
const genre = document.querySelector("#genre");
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
let books = [];

function matches(book, query, chosenGenre) {
  const text = `${book.title} ${book.author}`.toLowerCase();
  const genreOk = chosenGenre === "" || book.genre === chosenGenre;
  return genreOk && text.includes(query.trim().toLowerCase());
}

function el(tag, className, text = "") {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

function stars(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function card(book) {
  const article = el("article", "book-card");
  article.id = book.id;
  const cover = el("img", "book-cover");
  cover.src = book.cover;
  cover.alt = `Cover of ${book.title}`;
  cover.width = 400;
  cover.height = 600;
  cover.loading = "lazy";
  const rating = el("p", "rating", ` ${book.rating} out of 5`);
  const starText = el("span", "", stars(book.rating));
  starText.setAttribute("aria-hidden", "true");
  rating.prepend(starText);
  const foot = el("div", "book-foot");
  foot.append(el("p", "price", money.format(book.price)));
  const body = el("div", "book-body");
  body.append(
    el("p", "pill", book.genre),
    el("h2", "book-title", book.title),
    el("p", "book-author", book.author),
    rating,
    el("p", "blurb", book.blurb),
    foot,
  );
  article.append(cover, body);
  return article;
}

function fillGenres() {
  const genres = [...new Set(books.map((book) => book.genre))].sort();
  for (const name of genres) {
    const option = el("option", "", name);
    option.value = name;
    genre.append(option);
  }
}

function update() {
  const visible = books.filter((book) => matches(book, search.value, genre.value));
  catalog.replaceChildren(...visible.map(card));
  status.textContent = `Showing ${visible.length} of ${books.length} books`;
}

async function start() {
  try {
    const response = await fetch("books.json");
    if (!response.ok) {
      throw new Error(`Status ${response.status}`);
    }
    books = await response.json();
    fillGenres();
    update();
  } catch (error) {
    status.textContent = "The catalog could not be loaded.";
    console.error(error);
  }
}

search.addEventListener("input", update);
genre.addEventListener("change", update);
start();
```

**What the code does**

- **Lines 3-4**: Find the search box and the genre list.
- **Lines 8-12**: matches joins the title and the author into one lowercase string and asks whether it contains the query. The genre passes when none is chosen or when it is the book's own. An empty query is contained in every string, so an empty box shows every book.
- **Lines 54-61**: fillGenres collects each book's genre into a Set, which keeps one of each, sorts them, and adds an option for every one. A new genre in books.json appears in the list by itself.
- **Lines 63-67**: update filters the books by the box and the list right now, draws only those, and reports how many of the total are showing.
- **Line 76**: Fill the genre list once the books have loaded.
- **Lines 84-85**: Every keystroke fires input, and a new choice in the list fires change. Both handlers are update itself.

Here the letters `fr` were typed into the box. Two books remain: Frankenstein matches by its title, and Dune matches by its author, Frank Herbert.

![Step two. Typing filters the cards by title or author.](figures/fig-06.jpg)

*Step two. Typing filters the cards by title or author.*

The search box is cleared and Classic is chosen in the genre list, which was built from the data. Two classics remain.

![Step two. The genre list keeps only War and Peace and Pride and Prejudice.](figures/fig-07.jpg)

*Step two. The genre list keeps only War and Peace and Pride and Prejudice.*

Step three is the reading list. It is an array of book ids, read from `localStorage` when the page loads and saved again on every change. Each card gets a button.

```javascript
// catalog.js
const catalog = document.querySelector("#catalog");
const status = document.querySelector("#status");
const search = document.querySelector("#search");
const genre = document.querySelector("#genre");
const readingList = document.querySelector("#reading-list");
const listTotal = document.querySelector("#list-total");
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
let books = [];
let saved = JSON.parse(localStorage.getItem("readingList") || "[]");

function toggle(id) {
  saved = saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id];
  localStorage.setItem("readingList", JSON.stringify(saved));
  update();
}

function matches(book, query, chosenGenre) {
  const text = `${book.title} ${book.author}`.toLowerCase();
  const genreOk = chosenGenre === "" || book.genre === chosenGenre;
  return genreOk && text.includes(query.trim().toLowerCase());
}

function el(tag, className, text = "") {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

function stars(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function card(book) {
  const article = el("article", "book-card");
  article.id = book.id;
  const cover = el("img", "book-cover");
  cover.src = book.cover;
  cover.alt = `Cover of ${book.title}`;
  cover.width = 400;
  cover.height = 600;
  cover.loading = "lazy";
  const rating = el("p", "rating", ` ${book.rating} out of 5`);
  const starText = el("span", "", stars(book.rating));
  starText.setAttribute("aria-hidden", "true");
  rating.prepend(starText);
  const foot = el("div", "book-foot");
  const onList = saved.includes(book.id);
  const button = el("button", "button button-small", onList ? "On your list" : "Add to reading list");
  button.type = "button";
  button.setAttribute("aria-pressed", String(onList));
  button.addEventListener("click", () => toggle(book.id));
  foot.append(el("p", "price", money.format(book.price)), button);
  const body = el("div", "book-body");
  body.append(
    el("p", "pill", book.genre),
    el("h2", "book-title", book.title),
    el("p", "book-author", book.author),
    rating,
    el("p", "blurb", book.blurb),
    foot,
  );
  article.append(cover, body);
  return article;
}

function fillGenres() {
  const genres = [...new Set(books.map((book) => book.genre))].sort();
  for (const name of genres) {
    const option = el("option", "", name);
    option.value = name;
    genre.append(option);
  }
}

function listItem(book) {
  const item = el("li", "", book.title);
  item.append(el("span", "", book.author));
  return item;
}

function update() {
  const visible = books.filter((book) => matches(book, search.value, genre.value));
  catalog.replaceChildren(...visible.map(card));
  status.textContent = `Showing ${visible.length} of ${books.length} books`;
  const mine = books.filter((book) => saved.includes(book.id));
  readingList.replaceChildren(...mine.map(listItem));
  const total = mine.reduce((sum, book) => sum + book.price, 0);
  listTotal.textContent = mine.length === 0
    ? "Nothing saved yet. Add a book and it waits here, even after you close the page."
    : `${mine.length} saved, ${money.format(total)} in total`;
}

async function start() {
  try {
    const response = await fetch("books.json");
    if (!response.ok) {
      throw new Error(`Status ${response.status}`);
    }
    books = await response.json();
    fillGenres();
    update();
  } catch (error) {
    status.textContent = "The catalog could not be loaded.";
    console.error(error);
  }
}

search.addEventListener("input", update);
genre.addEventListener("change", update);
start();
```

**What the code does**

- **Lines 5-6**: Find the list and the total line in the reading list panel.
- **Line 9**: Read the saved ids from storage. On a first visit getItem gives null, so the text of an empty array is parsed and the list starts empty.
- **Lines 11-15**: toggle builds a new list: without the id if it was there, with it added if not. Then it saves the whole list as JSON text and redraws.
- **Lines 49-54**: Each card gets a button. Its label and its aria-pressed value depend on whether the book is on the list, and a click calls toggle with that book's id.
- **Lines 77-81**: listItem builds one line of the reading list: the title, and the author beside it.
- **Lines 87-92**: update now also draws the reading list from the saved ids, adds up the prices with reduce, and writes the total, or the empty message when nothing is saved.

For this screenshot Dune and Frankenstein were added, and then the Catalog link in the header was followed, which loads the page from scratch. Both books are still on the list, their buttons say On your list, and the total is right.

![Step three. Two books saved, and still there after a real reload.](figures/fig-08.jpg)

*Step three. Two books saved, and still there after a real reload.*

Step four changes no behavior. First, the functions that know about the catalog data move into their own module and are exported.

```javascript
// js/books.js
export async function loadBooks() {
  const response = await fetch("books.json");
  if (!response.ok) {
    throw new Error(`Status ${response.status}`);
  }
  return response.json();
}

export function matches(book, query, chosenGenre) {
  const text = `${book.title} ${book.author}`.toLowerCase();
  const genreOk = chosenGenre === "" || book.genre === chosenGenre;
  return genreOk && text.includes(query.trim().toLowerCase());
}

export function genresOf(books) {
  return [...new Set(books.map((book) => book.genre))].sort();
}
```

**What the code does**

- **Lines 1-7**: loadBooks is the fetch and the status check, lifted out of start. It returns the parsed array, or throws.
- **Lines 9-13**: matches moves here unchanged.
- **Lines 15-17**: genresOf is the Set and the sort from fillGenres. Which genres exist is a question about the data, so it lives with the data.

The second module owns the storage key. Nothing outside this file needs to know the list lives in `localStorage`.

```javascript
// js/reading-list.js
const KEY = "readingList";

export function loadList() {
  return JSON.parse(localStorage.getItem(KEY) || "[]");
}

export function toggleBook(list, id) {
  const next = list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}
```

**What the code does**

- **Line 1**: The storage key, written once.
- **Lines 3-5**: loadList reads and parses the saved ids, with the empty-array fallback.
- **Lines 7-11**: toggleBook returns the new list and saves it. It does not redraw, because drawing is not this file's job.

The page has to load its script as a module now. One line changes in `catalog.html`: `defer` goes, because modules are deferred already, and `type="module"` comes in.

```html
<!-- catalog.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Catalog | Harbor Books</title>
    <meta name="description" content="All six books in stock at Harbor Books. Search by title or author, filter by genre, and keep a reading list.">
    <link rel="icon" href="images/favicon.png">
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="catalog.css">
    <script type="module" src="catalog.js"></script>
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to main content</a>
    <header class="site-header">
      <a class="logo" href="index.html">
        <img src="images/harbor-logo.svg" alt="" width="36" height="36">
        Harbor Books
      </a>
      <nav class="site-nav" aria-label="Main">
        <a href="index.html">Home</a>
        <a href="catalog.html" aria-current="page">Catalog</a>
        <a href="index.html#book-club">Book club</a>
        <a href="contact.html">Contact</a>
      </nav>
    </header>
    <main id="main">
      <div class="page-intro">
        <p class="eyebrow">The shelves</p>
        <h1>Catalog</h1>
        <p class="lead">Find a book by its title or its author, and keep a list of the ones you mean to read.</p>
      </div>
      <div class="section catalog-layout">
        <div>
          <form class="card toolbar" role="search">
            <p class="field">
              <label for="search">Search</label>
              <input type="search" id="search" placeholder="Title or author">
            </p>
            <p class="field">
              <label for="genre">Genre</label>
              <select id="genre">
                <option value="">All genres</option>
              </select>
            </p>
          </form>
          <p class="status" id="status" aria-live="polite">Loading the catalog...</p>
          <section class="book-grid" id="catalog" aria-label="Books"></section>
        </div>
        <aside class="card reading-list">
          <h2>Your reading list</h2>
          <ul id="reading-list"></ul>
          <p class="list-total" id="list-total">Nothing saved yet. Add a book and it waits here, even after you close the page.</p>
        </aside>
      </div>
    </main>
    <footer class="site-footer">
      <p class="footer-name">Harbor Books</p>
      <p>Independent bookshop by the water. 12 Quay Street, open every day, 9 to 6.</p>
      <nav class="footer-nav" aria-label="Footer">
        <a href="catalog.html">Catalog</a>
        <a href="index.html#book-club">Book club</a>
        <a href="contact.html">Contact</a>
        <a href="mailto:hello@harborbooks.example">hello@harborbooks.example</a>
      </nav>
      <p class="fine-print">&copy; 2026 Harbor Books. Prices in US dollars.</p>
    </footer>
  </body>
</html>
```

**What the code does**

- **Line 11**: The only changed line. The script tag says type module, so catalog.js may use import.

What is left in `catalog.js` is the part that touches the page. It imports the other two modules and connects them to the elements.

```javascript
// catalog.js
import { loadBooks, matches, genresOf } from "./js/books.js";
import { loadList, toggleBook } from "./js/reading-list.js";

const catalog = document.querySelector("#catalog");
const status = document.querySelector("#status");
const search = document.querySelector("#search");
const genre = document.querySelector("#genre");
const readingList = document.querySelector("#reading-list");
const listTotal = document.querySelector("#list-total");
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
let books = [];
let saved = loadList();

function el(tag, className, text = "") {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

function stars(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function card(book) {
  const article = el("article", "book-card");
  article.id = book.id;
  const cover = el("img", "book-cover");
  cover.src = book.cover;
  cover.alt = `Cover of ${book.title}`;
  cover.width = 400;
  cover.height = 600;
  cover.loading = "lazy";
  const rating = el("p", "rating", ` ${book.rating} out of 5`);
  const starText = el("span", "", stars(book.rating));
  starText.setAttribute("aria-hidden", "true");
  rating.prepend(starText);
  const foot = el("div", "book-foot");
  const onList = saved.includes(book.id);
  const button = el("button", "button button-small", onList ? "On your list" : "Add to reading list");
  button.type = "button";
  button.setAttribute("aria-pressed", String(onList));
  button.addEventListener("click", () => {
    saved = toggleBook(saved, book.id);
    update();
  });
  foot.append(el("p", "price", money.format(book.price)), button);
  const body = el("div", "book-body");
  body.append(
    el("p", "pill", book.genre),
    el("h2", "book-title", book.title),
    el("p", "book-author", book.author),
    rating,
    el("p", "blurb", book.blurb),
    foot,
  );
  article.append(cover, body);
  return article;
}

function fillGenres() {
  for (const name of genresOf(books)) {
    const option = el("option", "", name);
    option.value = name;
    genre.append(option);
  }
}

function listItem(book) {
  const item = el("li", "", book.title);
  item.append(el("span", "", book.author));
  return item;
}

function update() {
  const visible = books.filter((book) => matches(book, search.value, genre.value));
  catalog.replaceChildren(...visible.map(card));
  status.textContent = `Showing ${visible.length} of ${books.length} books`;
  const mine = books.filter((book) => saved.includes(book.id));
  readingList.replaceChildren(...mine.map(listItem));
  const total = mine.reduce((sum, book) => sum + book.price, 0);
  listTotal.textContent = mine.length === 0
    ? "Nothing saved yet. Add a book and it waits here, even after you close the page."
    : `${mine.length} saved, ${money.format(total)} in total`;
}

try {
  books = await loadBooks();
  fillGenres();
  update();
} catch (error) {
  status.textContent = "The catalog could not be loaded.";
  console.error(error);
}

search.addEventListener("input", update);
genre.addEventListener("change", update);
```

**What the code does**

- **Lines 1-2**: Two imports, each naming exactly the functions this file uses.
- **Line 12**: The saved list now comes from loadList.
- **Lines 44-47**: A click changes the list through toggleBook, keeps the new list, and redraws.
- **Lines 62-68**: fillGenres asks the books module for the genres.
- **Lines 76-86**: update is unchanged. It still draws everything from the books, the search box, the genre list, and the saved list.
- **Lines 88-98**: The start function is gone. A module may use await at its top level, so loading is a try block: wait for the books, fill the genres, draw, and report a failure as before.

The modular version, used the way a visitor would: Moby-Dick was added to the list, and then `her` was typed. Search and the reading list work together, exactly as in step three.

![Step four. Three modules, the same behavior.](figures/fig-09.jpg)

*Step four. Three modules, the same behavior.*

The finished catalog on a phone and on a wide screen, with Pride and Prejudice and The Odyssey saved. On the phone the cards stack and the reading list follows them further down; on the wide screen it waits in its own column.

![The finished catalog at 390 and at 1280 pixels wide.](figures/fig-10.jpg)

*The finished catalog at 390 and at 1280 pixels wide.*

And for a visitor whose system is set to dark. The cards, the toolbar, the saved buttons, and the reading list all follow the tokens from the CSS project.

![The finished catalog in the dark theme, with Dune saved.](figures/fig-11.jpg)

*The finished catalog in the dark theme, with Dune saved.*

## Try it yourself

Add a sort control to the toolbar: a second `select` with the options Shop order, Price low to high, and Highest rated. In `update`, sort a copy of the visible books before drawing them, and call `update` on the `change` event. The search, the genre filter, and the sort should all work together.

## Common mistakes

- Opening the page straight from the disk. With a `file` address the browser refuses to `fetch` the JSON file and refuses to load modules. Serve the folder with a local server, such as the Vite development server.
- Changing the page in the click handler and forgetting to save, or saving and forgetting to redraw. Keep one path: change the state, save it, call `update`.
- Storing whole book objects in the reading list. When a price changes in `books.json`, the saved copy is stale. Store ids and look the books up.

## What's next

- Keep the data in one place, fetch it, and build the page from it with the classes the design already has.
- Hold the state in a few variables and redraw everything with one function after every change.
- Split by job: one module for the data, one for storage, one for the page.

That completes the JavaScript part of the course. The app works, but nothing checks that a book really has a title and a price, or that a function is called with the right arguments. The next part adds that check: TypeScript.

---

The code from this lesson is in this folder: [`book.html`](book.html), [`books.json`](books.json), [`catalog.css`](catalog.css), [`catalog.html`](catalog.html), [`catalog.js`](catalog.js), [`contact.html`](contact.html), [`index.html`](index.html), [`styles.css`](styles.css).

← [Vite, ESLint, and Prettier](../../4-javascript/81-vite-eslint-prettier) · [Contents](../../README.md) · [Why TypeScript](../../5-typescript/83-why-typescript) →
