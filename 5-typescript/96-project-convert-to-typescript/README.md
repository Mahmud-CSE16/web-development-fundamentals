# Project: converting to TypeScript

Lesson 96 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/96-project-convert-to-typescript)

[![Watch the video: Project: converting to TypeScript](figures/video.jpg)](https://www.youtube.com/watch?v=SsUdkrDQ_5w)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=SsUdkrDQ_5w)** · 17 min · available from 5 March 2027, 12:00 UTC

> In this lesson you'll migrate the bookshop app from JavaScript to TypeScript one file at a time.

## What you'll learn

- Turn a JavaScript project into a TypeScript project without changing a line of code
- Migrate one file at a time, in an order that keeps the error list short
- Give the catalog a `Book` interface and check the fetched data at run time
- Type the reading list, including what comes back from `localStorage`
- Finish with typed DOM code, a clean check, and a site that still works

## Concept

A working app is not converted in one sitting. The safe way is one file at a time, with the app working after every step. The `allowJs` option makes that possible: it lets `.js` and `.ts` files live in the same project and import each other. So a project can be one third TypeScript today and two thirds tomorrow.

```mermaid
flowchart LR
  A[3 JavaScript files] --> B[1 converted]
  B --> C[2 converted]
  C --> D([3 TypeScript files])
```

*After every step the project still checks and the page still works.*

The order matters. Start with the files that import nothing, and finish with the file that imports the others. Then each file you convert already receives real types from everything it uses, and you never have to guess.

| Order | File                 | Why at this point                               |
|-------|----------------------|-------------------------------------------------|
| 1     | `js/books.js`        | Imports nothing, and it is where `Book` belongs |
| 2     | `js/reading-list.js` | Imports nothing                                 |
| 3     | `catalog.js`         | Imports both, so their types are ready for it   |

Renaming a file does not break the files that import it. The page loads JavaScript, so every import path keeps saying `./js/books.js`, the file the browser will ask for. When `tsc` sees that path and finds a `books.ts` on disk, it knows that the `.ts` file is the source of that `.js` file, and checks against it.

```mermaid
flowchart TD
  A["import from './js/books.js'"] --> B{"Is there a books.ts?"}
  B -- yes --> C([Check against books.ts])
  B -- no --> D([Read books.js as it is])
```

*The import path names the output file. The compiler finds the source.*

Each of the three files brings one thing from this part of the course. The books module gets the data type and a guard at the server door. The reading list gets a guard at the storage door. The catalog script gets typed DOM lookups.

| File                 | Outside data it touches | What it gets                          |
|----------------------|-------------------------|---------------------------------------|
| `js/books.ts`        | `books.json`, by fetch  | A `Book` interface and a type guard   |
| `js/reading-list.ts` | `localStorage`          | A guard for a list of strings         |
| `catalog.ts`         | The page                | Element types and one null check      |

## Code

The starter is the Harbor Books site exactly as the JavaScript project left it. Its catalog page script imports two modules, one for the data and one for the reading list.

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

- **Lines 1-2**: Imports from the two modules.
- **Lines 4-12**: The page elements, the price formatter, and the state: the books and the saved ids.
- **Lines 26-60**: card builds one designed book card, with its cover, pill, rating, blurb, price, and reading list button.
- **Lines 76-86**: update draws the cards, the count, and the reading list from the state.
- **Lines 88-98**: Load the books at the top level of the module, fill the genre list, draw, and listen for typing and genre changes.

The books module loads the catalog and decides what matches.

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

- **Lines 1-7**: loadBooks fetches books.json and returns whatever the JSON turns out to be.
- **Lines 9-13**: matches checks the title, the author, and the chosen genre.
- **Lines 15-17**: genresOf lists each genre once, sorted.

The reading list module stores a list of book ids in `localStorage`.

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

- **Line 1**: The storage key, in one place.
- **Lines 3-5**: loadList parses whatever is saved, or an empty list.
- **Lines 7-11**: toggleBook adds or removes an id, saves the new list, and returns it.

The data: six books, with eight properties each.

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

- **Lines 2-11**: Every book has an id, a title, an author, a price that is a number, a genre, a rating, a cover path, and a blurb.
- **Lines 12-61**: The other five books.

The catalog page loads `catalog.js` as a module. It and the rest of the site are unchanged from the JavaScript project.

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

- **Lines 9-11**: The two stylesheets and the module script.
- **Lines 35-48**: The toolbar, the status line, and the empty grid the script fills.
- **Lines 50-54**: The reading list panel.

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

- **Lines 1-23**: The catalog's toolbar, card foot, saved button, and reading list.
- **Lines 25-28**: The reading list column on wide screens.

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

- **Lines 30-41**: The home page hero.
- **Lines 42-78**: The staff picks.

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

- **Lines 27-56**: The book page for Dune.
- **Lines 57-81**: Its reviews.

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

- **Lines 31-70**: The contact form and the visit card.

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

- **Lines 1-65**: The design tokens and the dark theme.
- **Lines 67-270**: Base, layout, and components.
- **Lines 272-385**: The home page and the other pages.

The catalog as the JavaScript draws it, after a click on Dune's button and the letters `her` in the search box: two matches, and Dune on the reading list.

![The starter, still in JavaScript. Search and the reading list work.](figures/fig-03.jpg)

*The starter, still in JavaScript. Search and the reading list work.*

Step zero is the project file. It is the configuration from the previous lesson with two changes: `allowJs` lets JavaScript files be part of the project, and `noEmit` makes `tsc` check without writing files.

```json
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "target": "es2022",
    "module": "esnext",
    "verbatimModuleSyntax": true,
    "allowJs": true,
    "noEmit": true
  }
}
```

**What the code does**

- **Lines 3-6**: Strict checks, modern JavaScript, and marked type imports, as before.
- **Line 7**: allowJs. JavaScript files may be imported and are read for the types the compiler can work out.
- **Line 8**: noEmit. In this lesson the compiler only checks.

Run the check before converting anything.

```bash
# check.sh
npx -y -p typescript@7.0.2 tsc && echo "tsc: no errors"
```

**Output**

```text
tsc: no errors
```

No errors, because JavaScript files are read but not checked. Now convert the first file. Rename `js/books.js` to `js/books.ts`, change nothing inside, and check again.

```bash
# step-1.sh
mv js/books.js js/books.ts
npx -y -p typescript@7.0.2 tsc
```

**Output**

```text
js/books.ts(9,25): error TS7006: Parameter 'book' implicitly has an 'any' type.
js/books.ts(9,31): error TS7006: Parameter 'query' implicitly has an 'any' type.
js/books.ts(9,38): error TS7006: Parameter 'chosenGenre' implicitly has an 'any' type.
js/books.ts(15,26): error TS7006: Parameter 'books' implicitly has an 'any' type.
js/books.ts(16,33): error TS7006: Parameter 'book' implicitly has an 'any' type.
```

Parameters without types, all in `matches` and `genresOf`. Nothing is said about `loadBooks`, because `response.json()` is `any` and `any` passes every check. Fix what the compiler reported, and also what it could not see.

```typescript
// js/books.ts
export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  genre: string;
  rating: number;
  cover: string;
  blurb: string;
}

function isBook(value: unknown): value is Book {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.title === "string" &&
    typeof item.author === "string" &&
    typeof item.price === "number" &&
    typeof item.genre === "string" &&
    typeof item.rating === "number" &&
    typeof item.cover === "string" &&
    typeof item.blurb === "string"
  );
}

export async function loadBooks(): Promise<Book[]> {
  const response = await fetch("books.json");
  if (!response.ok) {
    throw new Error(`Status ${response.status}`);
  }
  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("books.json should hold a list");
  }
  const books = data.filter(isBook);
  if (books.length < data.length) {
    console.warn(`Entries skipped in books.json: ${data.length - books.length}`);
  }
  return books;
}

export function matches(book: Book, query: string, chosenGenre: string): boolean {
  const text = `${book.title} ${book.author}`.toLowerCase();
  const genreOk = chosenGenre === "" || book.genre === chosenGenre;
  return genreOk && text.includes(query.trim().toLowerCase());
}

export function genresOf(books: Book[]): string[] {
  return [...new Set(books.map((book) => book.genre))].sort();
}
```

**What the code does**

- **Lines 1-10**: The Book interface, exported so the other files can use it. Eight properties, matching books.json.
- **Lines 12-27**: The type guard. A value is a Book only if it is an object and all eight properties have the right type.
- **Lines 29-34**: loadBooks promises a list of books, and receives the parsed JSON as unknown, not any.
- **Lines 35-37**: If the file does not hold a list at all, stop with a clear error.
- **Lines 38-41**: filter with a type guard keeps the entries that pass, and the result is typed as a Book array. If anything was left out, say so in the console.
- **Line 45**: matches takes a Book and two strings and returns a boolean.
- **Lines 51-53**: genresOf takes a Book array and returns a string array.

Second file. Rename the reading list module and check. If `books.ts` is correct, the only errors will be in the file just renamed.

```bash
# step-2.sh
mv js/reading-list.js js/reading-list.ts
npx -y -p typescript@7.0.2 tsc
```

**Output**

```text
js/reading-list.ts(7,28): error TS7006: Parameter 'list' implicitly has an 'any' type.
js/reading-list.ts(7,34): error TS7006: Parameter 'id' implicitly has an 'any' type.
js/reading-list.ts(8,49): error TS7006: Parameter 'item' implicitly has an 'any' type.
```

Again untyped parameters, and again a hole the compiler cannot see: `JSON.parse` also returns `any`. Storage is a door, so it gets a guard.

```typescript
// js/reading-list.ts
const KEY = "readingList";

function isIdList(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

export function loadList(): string[] {
  const saved = localStorage.getItem(KEY);
  if (saved === null) {
    return [];
  }
  const data: unknown = JSON.parse(saved);
  return isIdList(data) ? data : [];
}

export function toggleBook(list: string[], id: string): string[] {
  const next = list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}
```

**What the code does**

- **Lines 3-5**: A guard for a list of strings: the value must be an array, and every item in it must be a string.
- **Lines 7-11**: loadList returns a string array. With nothing saved, that is an empty list.
- **Lines 12-13**: Parse the saved text as unknown, and use it only if the guard accepts it.
- **Line 16**: toggleBook takes a list of ids and one id, and returns the new list.

Third file, the one that imports the other two.

```bash
# step-3.sh
mv catalog.js catalog.ts
npx -y -p typescript@7.0.2 tsc
```

**What the code does**

- **Line 1**: Rename the last JavaScript file.
- **Line 2**: Check the project.
- **Output**: Twenty-one errors, all in catalog.ts, and all of kinds you have fixed before. Nine are about values with no type: the books variable and the parameters tag, className, rating, and book. Ten say an element is possibly null, and two say value does not exist on a plain Element. Notice what is not in the list: nothing about loadBooks, matches, genresOf, loadList, or toggleBook. Those calls are already checked against the two files converted earlier.

**Output**

```text
catalog.ts(11,5): error TS7034: Variable 'books' implicitly has type 'any[]' in some locations where its type cannot be determined.
catalog.ts(14,13): error TS7006: Parameter 'tag' implicitly has an 'any' type.
catalog.ts(14,18): error TS7006: Parameter 'className' implicitly has an 'any' type.
catalog.ts(21,16): error TS7006: Parameter 'rating' implicitly has an 'any' type.
catalog.ts(26,15): error TS7006: Parameter 'book' implicitly has an 'any' type.
catalog.ts(63,31): error TS7005: Variable 'books' implicitly has an 'any[]' type.
catalog.ts(66,5): error TS18047: 'genre' is possibly 'null'.
catalog.ts(70,19): error TS7006: Parameter 'book' implicitly has an 'any' type.
catalog.ts(77,19): error TS7005: Variable 'books' implicitly has an 'any[]' type.
catalog.ts(77,56): error TS18047: 'search' is possibly 'null'.
catalog.ts(77,63): error TS2339: Property 'value' does not exist on type 'Element'.
catalog.ts(77,70): error TS18047: 'genre' is possibly 'null'.
catalog.ts(77,76): error TS2339: Property 'value' does not exist on type 'Element'.
catalog.ts(78,3): error TS18047: 'catalog' is possibly 'null'.
catalog.ts(79,3): error TS18047: 'status' is possibly 'null'.
catalog.ts(80,16): error TS7005: Variable 'books' implicitly has an 'any[]' type.
catalog.ts(81,3): error TS18047: 'readingList' is possibly 'null'.
catalog.ts(83,3): error TS18047: 'listTotal' is possibly 'null'.
catalog.ts(93,3): error TS18047: 'status' is possibly 'null'.
catalog.ts(97,1): error TS18047: 'search' is possibly 'null'.
catalog.ts(98,1): error TS18047: 'genre' is possibly 'null'.
```

The fix is the same toolkit as in the portfolio: a `getElement` function that does the null check once, element types in angle brackets, and annotations where a value has no type of its own. `Book` arrives through `import type`.

```typescript
// catalog.ts
import { loadBooks, matches, genresOf } from "./js/books.js";
import type { Book } from "./js/books.js";
import { loadList, toggleBook } from "./js/reading-list.js";

function getElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (element === null) {
    throw new Error(`Nothing on the page matches ${selector}`);
  }
  return element;
}

const catalog = getElement<HTMLElement>("#catalog");
const status = getElement<HTMLElement>("#status");
const search = getElement<HTMLInputElement>("#search");
const genre = getElement<HTMLSelectElement>("#genre");
const readingList = getElement<HTMLUListElement>("#reading-list");
const listTotal = getElement<HTMLElement>("#list-total");
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
let books: Book[] = [];
let saved = loadList();

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  text = "",
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

function stars(rating: number): string {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function card(book: Book): HTMLElement {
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

function fillGenres(): void {
  for (const name of genresOf(books)) {
    const option = el("option", "", name);
    option.value = name;
    genre.append(option);
  }
}

function listItem(book: Book): HTMLLIElement {
  const item = el("li", "", book.title);
  item.append(el("span", "", book.author));
  return item;
}

function update(): void {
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

- **Line 2**: Import the Book type from the books module. The path still ends in .js.
- **Lines 5-11**: getElement looks up a selector, throws an error if nothing matches, and returns the element with the type the caller asked for.
- **Lines 13-18**: The six lookups, each with its element type. The search box is an input and the genre list is a select, so both have a value.
- **Line 20**: An empty array has no type of its own, so the variable says what it will hold.
- **Line 21**: saved needs no annotation. loadList returns a string array, and the variable takes that type.
- **Lines 23-32**: el is generic over the tag name. Asked for an img, it returns an image element, so the code that sets src and width on the cover type-checks.
- **Line 34**: stars takes a number and returns a string.
- **Line 39**: card takes a Book and returns an HTML element.
- **Lines 75-99**: fillGenres, listItem, and update say what they take and what they return.
- **Lines 101-111**: The top-level await is checked too: loadBooks returns a Book array, and so does books.

Check the whole project one last time.

```bash
# check-final.sh
ls *.ts js/*.ts
npx -y -p typescript@7.0.2 tsc && echo "tsc: no errors"
```

**Output**

```text
catalog.ts
js/books.ts
js/reading-list.ts
tsc: no errors
```

Three TypeScript files and a clean check. The browser still needs JavaScript. A build with `outDir` would write it, as in the previous lesson. Here it is written by hand so you can compare: this is `books.ts` with the interface, the annotations, and the assertion removed. The guard and the warning stay, because they are code.

```javascript
// js/books.js
function isBook(value) {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const item = value;
  return (
    typeof item.id === "string" &&
    typeof item.title === "string" &&
    typeof item.author === "string" &&
    typeof item.price === "number" &&
    typeof item.genre === "string" &&
    typeof item.rating === "number" &&
    typeof item.cover === "string" &&
    typeof item.blurb === "string"
  );
}

export async function loadBooks() {
  const response = await fetch("books.json");
  if (!response.ok) {
    throw new Error(`Status ${response.status}`);
  }
  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("books.json should hold a list");
  }
  const books = data.filter(isBook);
  if (books.length < data.length) {
    console.warn(`Entries skipped in books.json: ${data.length - books.length}`);
  }
  return books;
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

- **Lines 1-16**: The guard without its types. Every typeof check is still here.
- **Lines 18-32**: loadBooks still tests for a list, filters with the guard, and warns about skipped entries.
- **Lines 34-42**: matches and genresOf, the same as in the starter.

The reading list module with its types removed. The check on what storage returned is the only difference from the starter.

```javascript
// js/reading-list.js
const KEY = "readingList";

function isIdList(value) {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

export function loadList() {
  const saved = localStorage.getItem(KEY);
  if (saved === null) {
    return [];
  }
  const data = JSON.parse(saved);
  return isIdList(data) ? data : [];
}

export function toggleBook(list, id) {
  const next = list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}
```

**What the code does**

- **Lines 3-5**: The guard for a list of strings.
- **Lines 7-14**: loadList uses the saved value only if the guard accepts it.
- **Lines 16-20**: toggleBook, unchanged.

And the catalog script. The `import type` line is gone, and `getElement` is the one addition.

```javascript
// catalog.js
import { loadBooks, matches, genresOf } from "./js/books.js";
import { loadList, toggleBook } from "./js/reading-list.js";

function getElement(selector) {
  const element = document.querySelector(selector);
  if (element === null) {
    throw new Error(`Nothing on the page matches ${selector}`);
  }
  return element;
}

const catalog = getElement("#catalog");
const status = getElement("#status");
const search = getElement("#search");
const genre = getElement("#genre");
const readingList = getElement("#reading-list");
const listTotal = getElement("#list-total");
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

- **Lines 1-2**: Two imports. The type import was removed with the other types.
- **Lines 4-10**: getElement, with its null check.
- **Lines 12-17**: The six lookups go through it.
- **Lines 19-105**: The rest is the starter, line for line.

The same click and the same search as before, on the converted code. The page behaves exactly as it did.

![The converted app. Search and the reading list work as before.](figures/fig-04.jpg)

*The converted app. Search and the reading list work as before.*

Now the difference. Someone edits `books.json` and leaves the price of Moby-Dick in quotes, which makes it a string.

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
    "price": "11.25",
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

- **Line 36**: The damaged entry. The price is the text 11.25, not the number.

The starter would accept it quietly: the formatter turns the text into a number, so the card looks fine. But the reading list adds prices with `+`, and `+` on text joins strings, so saving Dune and Moby-Dick would show a total of `$NaN`. The converted app stops the bad entry at the door: it shows the five books that passed the guard, and the console says one was skipped.

![Five valid books on the page, and a warning about the sixth in the console.](figures/fig-05.jpg)

*Five valid books on the page, and a warning about the sixth in the console.*

The fix belongs in the data, not the code: put the price back as a number, and the sixth book returns with no warning.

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

- **Line 36**: The price of Moby-Dick is a number again.

The finished project on a phone and on a wide screen, showing six of six books again. It looks and behaves exactly like the JavaScript version, and now every piece of data that enters it is checked.

![The finished TypeScript project at 390 and at 1280 pixels wide.](figures/fig-06.jpg)

*The finished TypeScript project at 390 and at 1280 pixels wide.*

## Try it yourself

Add a property `inStock: boolean` to the `Book` interface in `js/books.ts`, and run `tsc`. It reports nothing, which is the trap. Add the matching check to `isBook`, add `"inStock": true` to four of the six entries in `books.json`, and update `js/books.js` by hand. Predict what the status line will say, then load the page.

## Common mistakes

- Renaming every file at once. You get one long list of errors from files that depend on each other, and no working app until all of it is fixed. Convert one file, check, and go on.
- Starting with the file that imports everything. Its errors depend on types that do not exist yet. Convert the files it imports first.
- Changing the import paths to end in `.ts` in a project the browser loads. The browser asks for the path as written, and there is no `.ts` file on the server. Keep `./js/books.js`.

## What's next

- `allowJs` lets a project hold JavaScript and TypeScript together, so a migration can go one file at a time.
- Convert the files that import nothing first. Every later file then gets real types from the ones before it.
- The compiler lists missing types, but it cannot see through `any`. Put a guard wherever data comes in: `fetch`, `JSON.parse`, storage.

That completes the TypeScript part of the course, and both projects are now typed from the data to the page. The code has only ever lived on your own computer, though. The last part of the course is about working like a professional, and it starts with the tool that records every change you make and lets you share your work: Git, together with GitHub.

---

The code from this lesson is in this folder: [`book.html`](book.html), [`books.json`](books.json), [`catalog.css`](catalog.css), [`catalog.html`](catalog.html), [`catalog.js`](catalog.js), [`catalog.ts`](catalog.ts), [`contact.html`](contact.html), [`index.html`](index.html), [`styles.css`](styles.css), [`tsconfig.json`](tsconfig.json).

← [tsconfig and modules](../../5-typescript/95-tsconfig-and-modules) · [Contents](../../README.md) · [Git and GitHub](../../6-going-pro/97-git-and-github) →
