# Project: a responsive website

Lesson 51 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/51-project-responsive-site)

[![Watch the video: Project: a responsive website](figures/video.jpg)](https://www.youtube.com/watch?v=8PLBGOBj2HA)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=8PLBGOBj2HA)** · 17 min · available from 4 February 2027, 00:00 UTC

> In this lesson you'll style the bookshop site from bare HTML into a responsive design with a dark mode.

## What you'll learn

- Turn a client's wishes into design tokens: colors, type, spacing, corners, and shadows
- Build a stylesheet in layers: tokens, base, layout, components, pages
- Style real components: a photo hero, book cards, buttons, pills, and a form card
- Make one design work on a phone and on a wide screen, mobile first
- Add a designed dark theme by changing only the tokens, and check the result

## Concept

Harbor Books has four finished HTML pages and a brief from the owner: "Make it feel like walking into the shop." A brief is a list of wishes in the client's words. Your first job is to translate each wish into the CSS that delivers it, before writing any rule.

| The client asks for             | The CSS that delivers it              |
|---------------------------------|---------------------------------------|
| Our slate blue shopfront, brass sign | Color tokens in custom properties |
| Feels like a bookshop, not an app | A serif for headings, generous space |
| Books you want to pick up       | Cards with covers, pills, and prices  |
| A menu that stays in view       | `position: sticky` on the header      |
| Works on a phone                | Mobile-first grids, one breakpoint    |
| A dark mode                     | `prefers-color-scheme` on the tokens  |

The palette comes from the shop itself: the slate blue paint of the shopfront in the photo and the brass of its lettering, on cream paper. Every color in the stylesheet is one of these tokens, which is what makes the dark theme possible later.

| Token      | Light value | What it colors                 |
|------------|-------------|--------------------------------|
| `--brand`  | `#2f3e5c`   | Headings, buttons, the book club band |
| `--accent` | `#c8963e`   | Stars, underlines, focus, hero buttons |
| `--ink`    | `#1f2430`   | Body text                      |
| `--paper`  | `#fbf8f3`   | The page, a warm cream         |
| `--surface`| `#ffffff`   | Cards                          |
| `--line`   | `#e6dece`   | Hairline borders               |

The stylesheet is built in the order from the lesson on organizing CSS, general to specific, one file per layer. The pages link a single file, `styles.css`, and that file pulls in the others with `@import`. You can stop after any step and the site still works; each file only adds to the ones before it.

```mermaid
flowchart LR
  A[tokens.css] --> B[base.css]
  B --> C[layout.css]
  C --> D[components.css]
  D --> E[home.css]
  E --> F[pages.css]
```

*Six small files, in the order they are written and loaded by styles.css.*

The design is mobile first. The rules outside any media query describe the phone layout, and one breakpoint at 720 pixels adds columns once there is room for them.

| Part of the site | On a phone               | From 720 pixels            |
|------------------|--------------------------|----------------------------|
| Book cards       | Cover beside the text    | Cover on top, three across |
| Hero             | Text over the bottom of the photo | Text over the left side |
| Story sections   | Photo above the text     | Photo beside the text      |
| Book page        | Cover above the details  | Cover beside the details   |

## Code

The starter is the four pages from the HTML project, unchanged except for one new line in each head: a link to `styles.css`. Their `class` names were chosen in that project for exactly this moment.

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

- **Line 9**: The one new line. Every page links the same stylesheet.
- **Lines 17-28**: The header, with the classes site-header, logo, and site-nav.
- **Lines 30-41**: The hero: an image with the class hero-image and a block with the class hero-text.
- **Lines 42-78**: Staff picks: a book-grid holding three book-card articles, each with a book-cover image and a book-body.
- **Lines 79-97**: The two story sections share the class feature. The book club adds feature-flip, so its photo can sit on the other side.
- **Lines 98-125**: Visit us, with the hours table and the address, each inside an element with the class card.
- **Lines 127-137**: The footer.

The catalog page has the same header and footer around an introduction and six book cards.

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

- **Line 9**: The stylesheet link.
- **Lines 26-30**: The introduction, with the classes page-intro, eyebrow, and lead.
- **Lines 31-97**: The grid of six book-card articles, the same structure as the staff picks, plus a blurb.

The book page shows Dune: breadcrumbs, a two-part `book-detail` article, and the reviews.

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

- **Line 9**: The stylesheet link.
- **Lines 27-56**: The book-detail article holds two children: the detail-cover image, and the detail-text block with the pill, the h1, the price, the details list, and two buttons.
- **Lines 57-81**: The reviews, each a figure with the classes card and review.

The contact page holds the form and the visit card side by side.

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

- **Line 9**: The stylesheet link.
- **Lines 31-70**: The contact-layout holds the form, with the classes card and contact-form, and the aside, with card and visit-card. Each label and its field sit in a paragraph with the class field.

The home page before any CSS: everything is there and in a sensible order, which is what good HTML gives you, but the photo has a fixed width and nothing looks like a shop yet.

![The home page with no stylesheet.](figures/fig-02.jpg)

*The home page with no stylesheet.*

Step one is the main stylesheet. It contains no rules of its own, only the list of files to load, in order.

```css
/* styles.css */
@import url("tokens.css");
@import url("base.css");
@import url("layout.css");
@import url("components.css");
@import url("home.css");
@import url("pages.css");
```

**What the code does**

- **Lines 1-2**: Tokens first, then base. Each import line loads another stylesheet as if its rules were written right here.
- **Lines 3-6**: Then layout, the shared components, and the styles for the home page and the other pages. Later files can override earlier ones.

The tokens file names every color, font, size, space, corner, and shadow the design uses. The dark theme lives here too: the same names, given different values when the visitor's system asks for a dark scheme.

```css
/* tokens.css */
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
```

**What the code does**

- **Lines 2-6**: The brand slate blue, a deeper shade for hovers and the footer, the brass accent, a darker brass for small text, and a pale brass for pills.
- **Lines 7-12**: Ink for text, muted for secondary text, cream paper for the page, white surface for cards, a shelf tint behind covers, and a line color for borders.
- **Lines 13-16**: Roles built from the palette: the heading color, the button colors, and a header background that lets a little of the page show through.
- **Lines 18-24**: Two font stacks, a system font for reading and Georgia for headings, and a type scale where each step is about a quarter larger than the last. The largest is clamped between a floor and a ceiling.
- **Lines 26-34**: The spacing scale, from 4 to 96 pixels.
- **Lines 36-41**: Three corner radii, two shadows built from two layers each, and the widest the page content may grow.
- **Lines 44-63**: The dark theme. The paper becomes a deep blue-black, the text a warm cream, the cards a lighter slate, and the buttons switch to brass. Fonts and spacing are not repeated, because they do not change.

The base file sets the defaults for plain elements. No classes appear in it.

```css
/* base.css */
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
```

**What the code does**

- **Lines 1-2**: Border-box sizing for every element, and a note to the browser that the page supports both schemes, so form fields and scrollbars follow along.
- **Lines 3-10**: The body: the reading font at 17 pixels, a line height of 1.6, and the ink and paper colors.
- **Lines 11-21**: Headings use the serif, at normal weight, tightly spaced, in the heading color. text-wrap balance evens out the lines of a heading that wraps.
- **Line 22**: Paragraphs stop at 65 characters wide, a comfortable line to read.
- **Line 23**: Images never grow wider than their container. This one line fixes the photo that ran off the phone screen.
- **Lines 24-26**: Links get a brass underline, and one focus style serves the whole site: a thick brass outline set slightly away from the element.

Color and type are in place and the photo fits the window. The headings are already serif and slate blue on cream. The page is still one long column, because nothing has been laid out yet.

![After tokens and base. Cream paper, serif headings, and a photo that fits.](figures/fig-03.jpg)

*After tokens and base. Cream paper, serif headings, and a photo that fits.*

Step two is layout: the sticky header, a centered column for every section, and the grids.

```css
/* layout.css */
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
```

**What the code does**

- **Lines 1-4**: The header sticks to the top of the window once you scroll past it. The z-index keeps it above the cards that slide under it.
- **Lines 5-13**: Inside, a flex row with the logo at one end and the menu at the other. The side padding grows on a wide screen so the logo lines up with the content. The background is slightly see-through and blurs what scrolls behind it.
- **Lines 15-21**: Every section, the introduction, the breadcrumbs, the book page, and the contact layout share one centered column, at most 72 rem wide, with 16 pixels free on each side on a phone. Sections are spaced 64 pixels apart.
- **Lines 22-28**: The grids for books, reviews, the story sections, the visit block, and the footer start as a single column. That is the phone layout.
- **Lines 30-38**: From 720 pixels: three books or reviews across, photo and text side by side, the book club photo moved to the other side with order, the cover beside the book's details, and the form beside the visit card.

The window is 1024 pixels wide and has been scrolled down to the book club. The header stayed at the top, and the shop's story sits beside its photo. The book cards are in three columns, but they are not yet styled as cards.

![After layout. The header stays in view, and the story sits beside its photo.](figures/fig-04.jpg)

*After layout. The header stays in view, and the story sits beside its photo.*

Step three is the components used on more than one page: the skip link, the logo and menu, buttons, pills, cards, the book card, and the footer.

```css
/* components.css */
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
```

**What the code does**

- **Lines 1-11**: The skip link waits above the top of the window and slides into view when it gets keyboard focus.
- **Lines 12-30**: The logo in the serif with its icon, and the menu links. The current page gets a brass line under it, selected by its aria-current attribute.
- **Lines 31-39**: The eyebrow is the small, spaced-out capital line above a heading, and lead is the larger introduction paragraph.
- **Lines 40-57**: The button is a pill shape in the brand color. On hover it darkens and lifts by one pixel. The ghost button is the secondary style: an outline with no fill.
- **Lines 58-76**: A card is a white surface with a hairline border, large corners, and a soft shadow. A pill is the small brass label used for genres.
- **Lines 77-88**: The book card. On a phone it is a two-column grid with the cover beside the text. On hover it lifts four pixels and its shadow grows.
- **Lines 89-95**: The cover is cut to the two-to-three shape of a real book with object-fit cover, with slightly rounder corners on the right, like a spine on the left, and a shadow under it.
- **Lines 96-105**: Inside the body, the title in the serif, the author and blurb muted, the stars in brass, and the price pushed to the bottom of the card.
- **Lines 106-119**: The footer: deep slate with light text, the name in the serif, and the links.
- **Lines 121-131**: From 720 pixels the book card puts the cover on top, centered on a shelf-colored band that a gradient paints behind its top part.
- **Lines 133-135**: Visitors who asked for reduced motion get no movement.

The catalog now has its cards: six books, three to a row, each cover standing on its shelf band. The mouse is over War and Peace, so that card has lifted and its shadow has grown.

![The catalog after components, with the second card under the mouse.](figures/fig-05.jpg)

*The catalog after components, with the second card under the mouse.*

Step four is the home page's own styles: the photo hero, the story sections, the book club band, and the hours table.

```css
/* home.css */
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
```

**What the code does**

- **Lines 1-3**: The hero is a grid where every child sits in the same single cell, so the text lies on top of the photo. The photo fills the cell and is cropped with object-fit cover, keeping the right side of the shopfront in view.
- **Lines 4-10**: The text block carries a gradient from near black to clear. On a phone it rises from the bottom, behind the text.
- **Lines 11-17**: White heading, a gold eyebrow, softer white for the sentence, and brass and outline buttons. These colors are written directly because they sit on the photo, which looks the same in both themes.
- **Lines 18-29**: The intro line, the catalog link, the story photos with rounded corners and a deep shadow, and the book club as a slate band with large corners.
- **Lines 30-42**: The visit block: the heading spans both columns, and the hours table gets a caption in the serif and light lines between rows.
- **Lines 44-50**: From 720 pixels the hero text moves to the left and the gradient runs from the left edge instead, and the book club band gets more padding.

The top of the finished home page on a phone and on a wide screen. On the phone the hero text sits low on the photo and the picks stack; on the wide screen they are three across.

![The finished home page at 390 and at 1280 pixels wide.](figures/fig-06.jpg)

*The finished home page at 390 and at 1280 pixels wide.*

Further down the wide home page: the story beside its photo, the book club as a slate band with its photo on the other side, the visit cards, and the footer.

![The lower half of the finished home page at 1280 pixels wide.](figures/fig-07.jpg)

*The lower half of the finished home page at 1280 pixels wide.*

The last file styles the book page, the reviews, and the contact page.

```css
/* pages.css */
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

- **Lines 1-10**: The breadcrumbs in small muted text, and the large cover with a deep shadow. The price is large and bold.
- **Lines 11-21**: The details list is a two-column grid on a shelf-colored panel: the name of each fact in small capitals, its value in bold beside it.
- **Lines 22-24**: The details element becomes a bordered panel with a bold question.
- **Lines 25-34**: The reviews section gets a line above it, and each quotation is set in italic serif.
- **Lines 35-46**: The contact form: bold labels above full-width fields with rounded corners, which inherit the page's font, as form fields do not do by themselves.
- **Lines 47-61**: The visit card lets its photo run to the edges and indents everything else, with small capital headings for hours and the book club.

The book page at 1024 pixels, past the breakpoint, so the cover sits beside the details.

![The book page, with the cover beside the details.](figures/fig-08.jpg)

*The book page, with the cover beside the details.*

The contact page, with the keyboard focus placed in the email field. The brass outline comes from the single `:focus-visible` rule in the base file.

![The contact form card beside the visit card, with the email field focused.](figures/fig-09.jpg)

*The contact form card beside the visit card, with the email field focused.*

Now the checks. First, two widths: the full catalog on a phone, one card under another with the cover beside the text, and on a wide screen, three across.

![The finished catalog at 390 and at 1280 pixels wide.](figures/fig-10.jpg)

*The finished catalog at 390 and at 1280 pixels wide.*

Second, the dark scheme. No rule was written for this picture; the media query in the tokens file changed the values, and every rule that uses them followed.

![The home page for a visitor whose system is set to dark.](figures/fig-11.jpg)

*The home page for a visitor whose system is set to dark.*

The book page in the dark theme, on a phone and on a wide screen. The buttons switch to brass, and the cards are a lighter slate than the page.

![The book page in the dark theme at 390 and at 1280 pixels wide.](figures/fig-12.jpg)

*The book page in the dark theme at 390 and at 1280 pixels wide.*

## Try it yourself

Make the site yours. Change `--brand` and `--accent` in both blocks of the tokens file to colors you choose, and check both schemes. Add a `book-card--featured` modifier that gives one card a brass border, and use it on Dune in the staff picks. Then press Tab through every page and confirm you can always see where the focus is.

## Common mistakes

- Styling the desktop layout first and squeezing it onto a phone afterward. You end up overriding most of your own rules. Write the narrow layout as the default and add to it at the breakpoint.
- Writing a color value directly in a component. That rule then ignores dark mode, and you get one white card on a dark page. Every color goes through a token, unless it sits on a photo that never changes.
- Checking only in a wide window with a mouse. Narrow the window, switch your system to dark, and use the Tab key before you call the site finished.

## What's next

- A brief becomes design tokens and a list of CSS decisions before any rule is written.
- Tokens, base, layout, components, pages: each file adds to the ones before it, and dark mode is a second set of token values.
- A site is finished when it has been checked on a narrow screen, in dark mode, and with the keyboard.

That completes the CSS part of the course. Harbor Books looks like a real shop, but nothing on it responds: the catalog cannot be searched and no one can keep a list of books to read. The next part of the course is JavaScript, the language that makes pages do things.

---

The code from this lesson is in this folder: [`base.css`](base.css), [`book.html`](book.html), [`catalog.html`](catalog.html), [`components.css`](components.css), [`contact.html`](contact.html), [`home.css`](home.css), [`index.html`](index.html), [`layout.css`](layout.css), [`pages.css`](pages.css), [`styles.css`](styles.css), [`tokens.css`](tokens.css).

← [Organizing and debugging CSS](../../3-css/50-css-architecture-and-debugging) · [Contents](../../README.md) · [What JavaScript is](../../4-javascript/52-what-javascript-is) →
