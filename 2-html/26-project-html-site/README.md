# Project: a multi-page website

Lesson 26 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/26-project-html-site)

[![Watch the video: Project: a multi-page website](figures/video.jpg)](https://www.youtube.com/watch?v=Ec5ikGpgGZY)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=Ec5ikGpgGZY)** · 17 min · available from 19 January 2027, 00:00 UTC

> In this lesson you'll build the bookshop site in plain HTML, four linked pages with a form, and validate every one of them.

## What you'll learn

- Turn a client's brief into a plan of pages, sections, and links
- Build four pages that share one head, header, and footer
- Pick the element that fits each piece of content: a table, articles, a description list, figures, a form
- Give every image real alt text, a size, and lazy loading where it helps
- Check every page of a site before calling it done

## Concept

This project is the website of Harbor Books, a small independent bookshop on a harbor. The owner is your client, and a client does not hand you HTML. They hand you facts and photographs, and the first job is to decide which page each one belongs on.

| The client gives you | Detail                                   |
|----------------------|------------------------------------------|
| Name and tagline     | Harbor Books, independent bookshop by the water |
| Hours and address    | Open every day, 9 to 6, 12 Quay Street   |
| Email                | hello@harborbooks.example                |
| Stock                | Six books, with covers, prices, and ratings |
| Events               | A book club, first Thursday of every month |
| Photos               | The shop front, the inside, the reading corner, the book club |

Those facts fit on four pages. Each page has one job, and its file name says what the job is. The home page is always called `index.html`, because that is the file a server sends when an address names no file.

| Page    | File           | Its one job                    |
|---------|----------------|--------------------------------|
| Home    | `index.html`   | Make a visitor want to come in |
| Catalog | `catalog.html` | List all six books             |
| Book    | `book.html`    | Sell one book, with reviews    |
| Contact | `contact.html` | Take a message, show the way   |

A site is pages plus the links between them. Every page links to Home, Catalog, the book club, and Contact through the same navigation, so a visitor is never stuck. The book page is reached from the books themselves.

```mermaid
flowchart TD
  A[Home] --> B[Catalog]
  A --> C[Contact]
  A --> D[Book: Dune]
  B --> D
  D --> C
```

*A diagram of the site map. The navigation on every page also leads to Home, Catalog, and Contact.*

All four pages share one skeleton, and only `main` changes. Repeating it makes the site predictable: the skip link, the navigation, and the footer sit in the same place on every page, for every kind of visitor.

```mermaid
flowchart TD
  A[Every page] --> B[head]
  A --> C[Skip link]
  A --> D[header and nav]
  A --> E[main: changes]
  A --> F[footer]
```

*A diagram of the skeleton that all four pages share.*

Each kind of content has an element made for it. Choosing it now is what lets the next part of the course style the site without rewriting it, and what lets a screen reader describe it correctly.

| Content          | Element                          |
|------------------|----------------------------------|
| Opening hours    | `table`, with a caption          |
| A book           | `article`, with a cover image    |
| Pages, year, format | `dl`, a description list      |
| A reader review  | `figure` with a `blockquote`     |
| A message        | `form`, with labels              |

## Code

Start with the home page. The head, the header, and the footer written here are copied to the other three pages, so they are worth getting right once. The `class` attributes change nothing on the page today; they name each part so the stylesheet in the CSS part of the course can find it.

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

- **Lines 3-13**: The head. Character set and viewport first, then a title and a description written for this page, the icon, and four Open Graph tags for the share card.
- **Line 15**: The skip link, first in the body.
- **Lines 16-27**: The header. The logo image has empty alt text because the shop name is written next to it. The navigation marks the page you are on with aria-current.
- **Lines 29-40**: The hero section: the shop front photo in two sizes with a description for alt text, a small line with the address, the one h1, a sentence, and two links.
- **Lines 41-77**: Staff picks. Three articles, each with a cover, a genre, a title, the author, a rating, and a price.
- **Line 51**: The stars are hidden from screen readers with aria-hidden, because the words next to them already say the rating.
- **Lines 78-96**: Two sections with a photo and a story: the shop itself, and the book club, which has the id book-club so the navigation can jump to it.
- **Lines 97-124**: Visit us: the opening hours as a table with a caption and header cells, and the address in an address element.
- **Lines 126-136**: The footer: the name, one line about the shop, a second navigation, and the fine print.

The top of the home page in a browser. No styling yet, so everything sits against the left edge in the browser's default font, in the order it was written.

![The top of the home page, with the logo, the navigation, the shop front, and the tagline.](figures/fig-03.jpg)

*The top of the home page, with the logo, the navigation, the shop front, and the tagline.*

Further down the same page, the staff picks: each one a cover followed by its details, one under another. The covers have `loading="lazy"`, so the browser fetches them only when the visitor scrolls near.

![The staff picks, one under another, with covers, ratings, and prices.](figures/fig-04.jpg)

*The staff picks, one under another, with covers, ratings, and prices.*

The catalog reuses the skeleton. Its `main` holds an introduction and six articles, one per book, in the order the client gave, each with a one-line blurb.

```html
<!-- catalog.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Catalog | Harbor Books</title>
    <meta name="description" content="All six books in stock at Harbor Books, from Dune to The Odyssey, with prices, ratings, and a line about each.">
    <link rel="icon" href="images/favicon.png">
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
        <p class="lead">Six books, all in stock and ready to take home. Every one of them comes with a bookmark and a recommendation.</p>
      </div>
      <div class="section book-grid">
        <article class="book-card">
          <img class="book-cover" src="images/dune.jpg" alt="Cover of Dune: a cloaked figure on a desert dune under two moons" width="120" height="180">
          <div class="book-body">
            <p class="pill">Science fiction</p>
            <h2 class="book-title"><a href="book.html">Dune</a></h2>
            <p class="book-author">Frank Herbert</p>
            <p class="rating"><span aria-hidden="true">★★★★★</span> 4.8 out of 5</p>
            <p class="blurb">A young heir, a desert planet, and the spice everyone wants. The science fiction epic that started it all.</p>
            <p class="price">$12.99</p>
          </div>
        </article>
        <article class="book-card">
          <img class="book-cover" src="images/war-and-peace.jpg" alt="Cover of War and Peace: soldiers on horseback in the snow outside a lit palace" width="120" height="180">
          <div class="book-body">
            <p class="pill">Classic</p>
            <h2 class="book-title">War and Peace</h2>
            <p class="book-author">Leo Tolstoy</p>
            <p class="rating"><span aria-hidden="true">★★★★★</span> 4.5 out of 5</p>
            <p class="blurb">Five families, Napoleon's march on Moscow, and the question of how to live a good life.</p>
            <p class="price">$14.50</p>
          </div>
        </article>
        <article class="book-card">
          <img class="book-cover" src="images/pride-and-prejudice.jpg" alt="Cover of Pride and Prejudice: a woman in a white dress walking a garden path toward a country house" width="120" height="180" loading="lazy">
          <div class="book-body">
            <p class="pill">Classic</p>
            <h2 class="book-title">Pride and Prejudice</h2>
            <p class="book-author">Jane Austen</p>
            <p class="rating"><span aria-hidden="true">★★★★★</span> 4.7 out of 5</p>
            <p class="blurb">Elizabeth Bennet meets the proud Mr. Darcy, and both learn that first impressions can be wrong.</p>
            <p class="price">$9.99</p>
          </div>
        </article>
        <article class="book-card">
          <img class="book-cover" src="images/moby-dick.jpg" alt="Cover of Moby-Dick: a white whale rising out of a stormy sea beside a small boat" width="120" height="180" loading="lazy">
          <div class="book-body">
            <p class="pill">Adventure</p>
            <h2 class="book-title">Moby-Dick</h2>
            <p class="book-author">Herman Melville</p>
            <p class="rating"><span aria-hidden="true">★★★★☆</span> 4.1 out of 5</p>
            <p class="blurb">Captain Ahab chases the white whale across every ocean, and takes his whole crew with him.</p>
            <p class="price">$11.25</p>
          </div>
        </article>
        <article class="book-card">
          <img class="book-cover" src="images/frankenstein.jpg" alt="Cover of Frankenstein: a gothic laboratory lit by lightning through a tall window" width="120" height="180" loading="lazy">
          <div class="book-body">
            <p class="pill">Horror</p>
            <h2 class="book-title">Frankenstein</h2>
            <p class="book-author">Mary Shelley</p>
            <p class="rating"><span aria-hidden="true">★★★★☆</span> 4.4 out of 5</p>
            <p class="blurb">A young scientist builds a living creature, then runs from what he has made.</p>
            <p class="price">$8.75</p>
          </div>
        </article>
        <article class="book-card">
          <img class="book-cover" src="images/the-odyssey.jpg" alt="Cover of The Odyssey: a Greek ship under sail on a red sea at sunset" width="120" height="180" loading="lazy">
          <div class="book-body">
            <p class="pill">Poetry</p>
            <h2 class="book-title">The Odyssey</h2>
            <p class="book-author">Homer</p>
            <p class="rating"><span aria-hidden="true">★★★★☆</span> 4.3 out of 5</p>
            <p class="blurb">Ten years after the Trojan War, Odysseus is still trying to sail home to his family.</p>
            <p class="price">$10.00</p>
          </div>
        </article>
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

- **Lines 3-9**: The same head with a different title and description. The Open Graph tags stay on the home page for now.
- **Lines 11-23**: The skip link and the header, copied, with aria-current moved to Catalog.
- **Lines 25-29**: An introduction with the one h1 of the page.
- **Lines 31-41**: The first book. On this page each title is an h2, because the books are the sections of the page. Only Dune links to its own page.
- **Lines 42-96**: Five more articles with the same lines. Only the words and the image change. The first two covers load at once; the others are lazy, because they start below the first screen.
- **Lines 99-109**: The same footer.

The top of the catalog. The other books follow below the window in the same pattern.

![The catalog page. Each book is a cover, a genre, a title, the author, a rating, a blurb, and a price.](figures/fig-05.jpg)

*The catalog page. Each book is a cover, a genre, a title, the author, a rating, a blurb, and a price.*

The book page sells Dune. It adds a description list of facts, a `details` element for a common question, and a reviews section with an `id`, so other pages can link straight to it.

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

- **Lines 6-7**: A title and a description that name this book, so a search result for Dune leads here.
- **Line 25**: A trail of links back up the site, Home, then Catalog, then the page you are on.
- **Line 27**: The cover, offered in two sizes. The sizes attribute tells the browser how wide it will be shown, so a sharp screen gets the large file.
- **Lines 29-35**: The genre, the h1, the author, the rating, the price, and two paragraphs about the book.
- **Lines 36-45**: A description list: each dt names a fact and the dd after it gives the value.
- **Lines 46-53**: Two links, one to reserve and one that jumps to the reviews, then a details element with the answer folded away.
- **Lines 56-80**: The reviews section. Each review is a figure: a rating, the quotation in a blockquote, and the reader in a figcaption.

The book page from the top. The question about reserving is closed, as `details` is when a page loads.

![The book page, with the cover, the facts, and the folded question.](figures/fig-06.jpg)

*The book page, with the cover, the facts, and the folded question.*

The same page after a click on the question and a scroll down to the reviews. The answer is open, and each review shows its rating, its words, and who wrote it.

![The answer unfolded, and the three reviews.](figures/fig-07.jpg)

*The answer unfolded, and the three reviews.*

The contact page holds the form beside the shop's address. Every field has a label, the right type, and `required`, so the browser checks the message before it goes anywhere.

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

- **Lines 25-29**: An introduction with the page's h1.
- **Line 31**: The form. The shop has no server yet, so for now it sends its data back to this same page with the get method, where it shows in the address bar.
- **Lines 33-40**: The name and the email, each a label tied to an input that is required. The email type makes the browser check its shape.
- **Lines 41-50**: The subject, a select. Its first option has an empty value, so with required the visitor has to choose a real one.
- **Lines 51-55**: The message must be at least ten characters long, and the button sends the form.
- **Lines 57-68**: An aside with the reading corner photo, the address, the hours, and the book club night.

A click on Send message with nothing filled in. The browser stops at the first empty field and says what is wrong. Nothing was sent.

![An empty form. The browser points at the name field and asks for it to be filled out.](figures/fig-08.jpg)

*An empty form. The browser points at the name field and asks for it to be filled out.*

Now with a name and an email address that has no at sign. The name passes, and the browser stops at the email.

![A wrong email address. The message names the missing at sign.](figures/fig-09.jpg)

*A wrong email address. The message names the missing at sign.*

Plain HTML mostly works on a phone. At 390 pixels wide, a common phone size, the text wraps to fit. The photo does not: its width of 640 is fixed, so it runs off the side.

![The home page at 390 and at 1024 pixels wide. The photo is wider than the phone.](figures/fig-10.jpg)

*The home page at 390 and at 1024 pixels wide. The photo is wider than the phone.*

Four pages are easy to check by eye and easy to get slightly wrong. This program reads all four and tests each one for the things every page must have. You are not expected to write it yet.

```javascript
// check.js
const fs = require("node:fs");
const pages = ["index.html", "catalog.html", "book.html", "contact.html"];
let problems = 0;

function check(file, rule, passed) {
  if (!passed) {
    problems += 1;
    console.log("  PROBLEM in " + file + ": " + rule);
  }
}

for (const file of pages) {
  const html = fs.readFileSync(file, "utf8");
  const count = (pattern) => (html.match(pattern) || []).length;
  const links = [...html.matchAll(/href="([^"#:]+\.html)/g)].map((match) => match[1]);
  const images = count(/<img /g);

  check(file, "starts with a doctype", html.startsWith("<!doctype html>"));
  check(file, "names its language", html.includes('<html lang="en">'));
  check(file, "has a charset and a viewport", count(/<meta (charset|name="viewport")/g) === 2);
  check(file, "has a title and a description", count(/<title>|name="description"/g) === 2);
  check(file, "has exactly one h1", count(/<h1/g) === 1);
  check(file, "has a skip link and a main", html.includes('href="#main"') && html.includes('<main id="main">'));
  check(file, "gives every image an alt", count(/<img [^>]*alt="/g) === images);
  check(file, "gives every image a size", count(/<img [^>]*width="\d+" height="\d+"/g) === images);
  check(file, "links only to files that exist", links.every((link) => fs.existsSync(link)));

  console.log(file.padEnd(13), images, "images,", links.length, "links checked");
}
console.log(problems === 0 ? "All four pages pass." : problems + " problems found.");
```

**What the code does**

- **Lines 2-3**: The list of pages to check, and a counter for problems.
- **Lines 5-10**: A helper. If a rule did not pass, it adds one to the counter and prints which page broke which rule.
- **Lines 12-16**: For each page, read the text, collect every link that points at another page of the site, and count the images.
- **Lines 18-21**: Four rules about the top of the file: doctype, language, character set and viewport, title and description.
- **Lines 22-25**: Four rules about the body: one h1, a skip link with a main to land on, alt on every image, and a width and a height on every image.
- **Line 26**: The rule a multi-page site adds: every link must lead to a file that exists.
- **Lines 28-30**: Print one line per page, then the verdict.
- **Output**: Four lines, one per page, with the number of images and links checked, and no line that says problem. The last line is the verdict. If you rename a file and forget one link, this is where you find out.

**Output**

```text
index.html    7 images, 13 links checked
catalog.html  7 images, 9 links checked
book.html     2 images, 11 links checked
contact.html  2 images, 8 links checked
All four pages pass.
```

A program like this checks your own rules. To check the HTML itself, paste each page into the W3C validator at validator.w3.org, which reports unclosed tags and misspelled attributes. It runs on the internet, so it is described here and not shown.

| Check             | Finds                                 | How                     |
|-------------------|---------------------------------------|-------------------------|
| Your own script   | Missing titles, alt text, dead links  | Run it after each change |
| The W3C validator | Unclosed tags, wrong attributes       | Paste the page in       |
| The Tab key       | Controls the keyboard cannot reach    | Tab through each page   |

## Try it yourself

Add a fifth page, `about.html`, that tells the story of the shop and introduces the four booksellers, each with a short paragraph. Give it the shared skeleton, its own title and description, and the `shop-interior.jpg` photo with your own alt text. Add an About link to the navigation of all five pages, then add the file to the list in `check.js` and run it.

## Common mistakes

- Changing the navigation on one page and forgetting the others. The header is copied into every file, so a change has to be made in each. Check the links from every page, not only from the home page.
- Writing alt text that says what the file is instead of what it shows. "Image of shop" helps nobody; "the shop front at sunset, with bicycles outside" tells a listener what a sighted visitor sees.
- Naming the home page something other than `index.html`. A server sends that file when the address names none, so with any other name the front door of the site is a missing page.

## What's next

- A site starts as a plan: which pages exist, what each one is for, and how they link together.
- Every page repeats one skeleton, a complete head, a skip link, a header with navigation, one `main`, and a footer, and only `main` differs.
- A site is finished when it has been checked: every link, every image, every form, on every page.

The bookshop has its structure, its words, and its photographs, and none of its looks. Every page is black text on white in the browser's default font. The next part of the course is CSS, and its first lesson attaches a stylesheet to a page and writes the first rules.

---

The code from this lesson is in this folder: [`book.html`](book.html), [`catalog.html`](catalog.html), [`contact.html`](contact.html), [`index.html`](index.html).

← [Dialog, details, and popover](../../2-html/25-dialog-details-and-popover) · [Contents](../../README.md) · [How CSS works](../../3-css/27-how-css-works) →
