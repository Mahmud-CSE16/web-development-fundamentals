# Rendering data to the page

Lesson 68 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/68-rendering-data)

[![Watch the video: Rendering data to the page](figures/video.jpg)](https://www.youtube.com/watch?v=e0DJCl9ho9s)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=e0DJCl9ho9s)** · 14 min · available from 16 February 2027, 00:00 UTC

> In this lesson you'll create elements from a list of data and insert text safely, the core of every interactive page.

## What you'll learn

- Build one element in three steps: create it, fill it, attach it
- Write a function that turns one object into one card
- Render a whole array with `map` and `replaceChildren`
- Redraw the list whenever the data to show changes
- Explain why `textContent` is safe for text from strangers and `innerHTML` is not

## Concept

A catalog page written by hand repeats the same HTML for every book, and every new book means editing the page. Rendering turns that around. The books live in an array of objects, one function knows how to draw a book, and the page is produced from the data, like a stamp pressed once for each item on a list.

```mermaid
flowchart LR
  A[Array of books] --> B[render function]
  B --> C[One card per book]
  C --> D([The page])
```

*The data is the source. The page is made from it.*

Making one element always takes the same three steps. Calling `document.createElement` makes a new, empty element. Setting `textContent` and other properties fills it. Calling `append` attaches it to an element that is already on the page, and only then does the visitor see it.

| Step | Code | Result |
|------|------|--------|
| Create | `document.createElement("li")` | An empty element, not on the page |
| Fill | `item.textContent = "Dune"` | It has text, still not on the page |
| Attach | `list.append(item)` | It is in the list and visible |

A card is several elements nested inside one. Put the three steps for all of them into a function that takes one book object and returns the finished card. The function does not attach the card anywhere, so the same function works for any list on any page.

```mermaid
flowchart TD
  A["li, class book"] --> B[img, the cover]
  A --> C[div]
  C --> D[h2, the title]
  C --> E[p, the author]
  C --> F[p, the price]
```

*The elements one book card is built from.*

To draw the whole list, `map` runs that function for every book and gives back an array of cards. Then `replaceChildren` removes whatever the container held and puts the new cards in. Because the old content is always thrown away first, calling the function twice never leaves you with two copies.

| Method | What it does to the container |
|--------|-------------------------------|
| `append(a, b)` | Adds `a` and `b` after what is already there |
| `replaceChildren(a, b)` | Removes everything, then adds `a` and `b` |
| `replaceChildren()` | Removes everything |

This gives every interactive page the same loop. An event happens, the code works out which data to show, and the render function draws it again from nothing. You never edit the cards on the page one by one, so the page cannot drift away from the data.

```mermaid
flowchart LR
  A([Click]) --> B[Choose the data to show]
  B --> C[render]
  C --> D[Page matches the data]
  D --> A
```

*The loop behind search boxes, filters, and sorting.*

There are two ways to put a string into an element, and they treat it differently. Setting `textContent` shows the string as plain text, whatever it contains. Setting `innerHTML` hands the string to the browser as HTML to build, so a string that contains tags becomes real elements. With text that someone else typed, such as a review, that lets a stranger add working code to your page.

| Property | Treats the string as | Safe for text from visitors |
|----------|----------------------|-----------------------------|
| `textContent` | Plain text | Yes |
| `innerHTML` | HTML to build | No |

## Code

The page is the Harbor Books catalog. It has a heading, three buttons that do nothing yet, a line for a count, and an empty list with the id `books`. There is not one book in the HTML.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Catalog - Harbor Books</title>
    <link rel="stylesheet" href="styles.css">
    <script src="app.js" defer></script>
  </head>
  <body>
    <h1>Catalog</h1>
    <p>
      <button id="all">Show all</button>
      <button id="classics">Classics only</button>
      <button id="cheapest">Cheapest first</button>
    </p>
    <p id="count"></p>
    <ul id="books"></ul>
  </body>
</html>
```

**What the code does**

- **Lines 3-8**: The head links the stylesheet and loads app.js with defer.
- **Line 10**: The heading.
- **Lines 11-15**: Three buttons, each with an id. They are wired up in the last step.
- **Line 16**: An empty paragraph where the script will write how many books are shown.
- **Line 17**: The empty list. Every book the visitor sees will be created by the script and attached here.

A small stylesheet lays the list out as two columns of cards, each with a small cover beside its text.

```css
/* styles.css */
body {
  max-width: 40rem;
  margin: 1rem auto;
  padding: 0 1rem;
  font-family: system-ui, sans-serif;
}

#books {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
  padding: 0;
  list-style: none;
}

.book {
  display: flex;
  gap: 0.75rem;
  padding: 0.5rem;
  border: 1px solid #c9c6d9;
  border-radius: 0.5rem;
}

.book img {
  width: 3.25rem;
  height: auto;
}

.book h2 {
  margin: 0;
  font-size: 1.05rem;
}

.book p {
  margin: 0.15rem 0 0;
}

.price {
  font-weight: 600;
  color: #483d8b;
}
```

**What the code does**

- **Lines 1-6**: A centered column in the system font.
- **Lines 8-14**: The list is a grid with two equal columns, and it loses its bullets and its indent.
- **Lines 16-22**: Each item with the class book is a flex row inside a thin rounded border: cover on the left, text on the right.
- **Lines 24-27**: The cover is kept small.
- **Lines 29-41**: Tight margins for the title and the two lines under it, and the price in the shop's dark blue.

The first script holds the data, the six books as an array of objects, and then builds a single list item by hand. The property `isConnected` says whether an element is part of the page, and the script logs it before and after attaching.

```javascript
// app.js
const books = [
  { id: "dune", title: "Dune", author: "Frank Herbert", price: 12.99, genre: "Science fiction" },
  { id: "war-and-peace", title: "War and Peace", author: "Leo Tolstoy", price: 14.5, genre: "Classic" },
  { id: "pride-and-prejudice", title: "Pride and Prejudice", author: "Jane Austen", price: 9.99, genre: "Classic" },
  { id: "moby-dick", title: "Moby-Dick", author: "Herman Melville", price: 11.25, genre: "Adventure" },
  { id: "frankenstein", title: "Frankenstein", author: "Mary Shelley", price: 8.75, genre: "Horror" },
  { id: "the-odyssey", title: "The Odyssey", author: "Homer", price: 10, genre: "Poetry" },
];

const list = document.querySelector("#books");

const item = document.createElement("li");
item.textContent = books[0].title;
console.log("Created. On the page?", item.isConnected);

list.append(item);
console.log("Attached. On the page?", item.isConnected);
```

**What the code does**

- **Lines 1-8**: The data. Six objects with the same five properties: an id, a title, an author, a price, and a genre.
- **Line 10**: Find the empty list once.
- **Line 12**: Step one, create. A new li element exists, but only in the script's memory.
- **Line 13**: Step two, fill. Its text is the title of the first book.
- **Line 14**: Ask whether it is on the page yet.
- **Line 16**: Step three, attach it to the list.
- **Line 17**: Ask again.

One plain line, Dune, has appeared under the buttons. The console shows that the element existed before it was on the page: false after creating, true after attaching.

![One element, created and attached by the script.](figures/fig-04.jpg)

*One element, created and attached by the script.*

Now the real version. `createBookCard` builds the nested card for one book and returns it, and `render` makes a card for every book in the array it is given and swaps them into the list.

```javascript
// app.js
const books = [
  { id: "dune", title: "Dune", author: "Frank Herbert", price: 12.99, genre: "Science fiction" },
  { id: "war-and-peace", title: "War and Peace", author: "Leo Tolstoy", price: 14.5, genre: "Classic" },
  { id: "pride-and-prejudice", title: "Pride and Prejudice", author: "Jane Austen", price: 9.99, genre: "Classic" },
  { id: "moby-dick", title: "Moby-Dick", author: "Herman Melville", price: 11.25, genre: "Adventure" },
  { id: "frankenstein", title: "Frankenstein", author: "Mary Shelley", price: 8.75, genre: "Horror" },
  { id: "the-odyssey", title: "The Odyssey", author: "Homer", price: 10, genre: "Poetry" },
];

const list = document.querySelector("#books");
const count = document.querySelector("#count");

function createBookCard(book) {
  const cover = document.createElement("img");
  cover.src = `images/${book.id}.jpg`;
  cover.alt = `Cover of ${book.title}`;

  const title = document.createElement("h2");
  title.textContent = book.title;

  const author = document.createElement("p");
  author.textContent = book.author;

  const price = document.createElement("p");
  price.className = "price";
  price.textContent = `$${book.price.toFixed(2)}`;

  const text = document.createElement("div");
  text.append(title, author, price);

  const item = document.createElement("li");
  item.className = "book";
  item.append(cover, text);
  return item;
}

function render(shown) {
  const cards = shown.map(createBookCard);
  list.replaceChildren(...cards);
  count.textContent = `Showing ${shown.length} of ${books.length} books`;
}

render(books);
```

**What the code does**

- **Lines 1-8**: The same six books.
- **Lines 10-11**: The list and the count paragraph.
- **Lines 13-16**: The cover image. Its address is built from the book's id, which matches the file names in the images folder, and its alt text is built from the title.
- **Lines 18-22**: The title and the author: create, then fill with textContent.
- **Lines 24-26**: The price gets a class for the stylesheet. toFixed with 2 writes the number with two decimals, so 14.5 is shown as 14.50.
- **Lines 28-29**: A div groups the three pieces of text. append takes several elements at once and adds them in order.
- **Lines 31-34**: The list item is created last, gets the class book, receives the cover and the text block, and is returned. Nothing is on the page yet.
- **Lines 37-38**: render maps every book to a card. The result is an array of six li elements.
- **Line 39**: replaceChildren empties the list and puts the cards in. The three dots spread the array into separate arguments.
- **Line 40**: The count is written from the lengths of the two arrays.
- **Line 43**: Draw all six once, when the page loads.

Six cards in two columns, each with its cover, title, author, and price. War and Peace shows 14.50 and The Odyssey shows 10.00, and the line over the list says how many books are shown.

![Six cards, all made from the array.](figures/fig-05.jpg)

*Six cards, all made from the array.*

The last step makes the buttons work. Each listener decides which books to show and calls `render` with that array. The rest of the file is unchanged.

```javascript
// app.js
const books = [
  { id: "dune", title: "Dune", author: "Frank Herbert", price: 12.99, genre: "Science fiction" },
  { id: "war-and-peace", title: "War and Peace", author: "Leo Tolstoy", price: 14.5, genre: "Classic" },
  { id: "pride-and-prejudice", title: "Pride and Prejudice", author: "Jane Austen", price: 9.99, genre: "Classic" },
  { id: "moby-dick", title: "Moby-Dick", author: "Herman Melville", price: 11.25, genre: "Adventure" },
  { id: "frankenstein", title: "Frankenstein", author: "Mary Shelley", price: 8.75, genre: "Horror" },
  { id: "the-odyssey", title: "The Odyssey", author: "Homer", price: 10, genre: "Poetry" },
];

const list = document.querySelector("#books");
const count = document.querySelector("#count");

function createBookCard(book) {
  const cover = document.createElement("img");
  cover.src = `images/${book.id}.jpg`;
  cover.alt = `Cover of ${book.title}`;

  const title = document.createElement("h2");
  title.textContent = book.title;

  const author = document.createElement("p");
  author.textContent = book.author;

  const price = document.createElement("p");
  price.className = "price";
  price.textContent = `$${book.price.toFixed(2)}`;

  const text = document.createElement("div");
  text.append(title, author, price);

  const item = document.createElement("li");
  item.className = "book";
  item.append(cover, text);
  return item;
}

function render(shown) {
  const cards = shown.map(createBookCard);
  list.replaceChildren(...cards);
  count.textContent = `Showing ${shown.length} of ${books.length} books`;
}

render(books);

document.querySelector("#all").addEventListener("click", () => {
  render(books);
});

document.querySelector("#classics").addEventListener("click", () => {
  render(books.filter((book) => book.genre === "Classic"));
});

document.querySelector("#cheapest").addEventListener("click", () => {
  render([...books].sort((a, b) => a.price - b.price));
});
```

**What the code does**

- **Lines 1-43**: Everything from the previous version.
- **Lines 45-47**: Show all calls render with the full array.
- **Lines 49-51**: Classics only filters first. filter returns a new, shorter array and leaves books as it was.
- **Lines 53-55**: Cheapest first sorts a copy. sort rearranges the array it is called on, so the spread in square brackets makes a copy first and books keeps its original order.

Click Classics only. The list is emptied and redrawn with the two books whose genre is Classic, and the count line follows.

![After clicking Classics only.](figures/fig-06.jpg)

*After clicking Classics only.*

Click Cheapest first. All six are back, in a new order that starts with Frankenstein at 8.75 and ends with War and Peace at 14.50.

![After clicking Cheapest first.](figures/fig-07.jpg)

*After clicking Cheapest first.*

Now the safety question, on a small separate page that shows reviews. The second review was not written by a reader. It contains an `img` tag with an `onerror` attribute, which holds JavaScript that runs when the image fails to load.

```html
<!-- reviews.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Reviews - Harbor Books</title>
    <link rel="stylesheet" href="styles.css">
    <script src="reviews.js" defer></script>
  </head>
  <body>
    <h1>Reviews of Dune</h1>
    <ul id="reviews"></ul>
  </body>
</html>
```

**What the code does**

- **Lines 3-8**: The same head, loading reviews.js.
- **Line 10**: The heading. Remember its text.
- **Line 11**: An empty list for the reviews.

This version fills each list item with `innerHTML`, so the browser builds whatever the review text describes.

```javascript
// reviews.js
const reviews = [
  "A slow start, then I could not put it down.",
  `Nice book. <img src="x" onerror="document.querySelector('h1').textContent = 'Mallory was here'">`,
];

const list = document.querySelector("#reviews");

const items = reviews.map((review) => {
  const item = document.createElement("li");
  item.innerHTML = review;
  return item;
});

list.replaceChildren(...items);
```

**What the code does**

- **Lines 1-4**: Two reviews. The second one hides an image tag whose address does not exist, and an onerror attribute that changes the page's heading.
- **Line 6**: The empty list.
- **Lines 8-12**: One list item per review, filled with innerHTML. The browser reads the review as HTML.
- **Line 14**: Put the items on the page.

The heading no longer says Reviews of Dune. The browser built the image, the image failed to load, and the stranger's code ran with full access to the page.

![With innerHTML, text from a review changed the page.](figures/fig-08.jpg)

*With innerHTML, text from a review changed the page.*

The fix is one word: `textContent` in place of `innerHTML`.

```javascript
// reviews.js
const reviews = [
  "A slow start, then I could not put it down.",
  `Nice book. <img src="x" onerror="document.querySelector('h1').textContent = 'Mallory was here'">`,
];

const list = document.querySelector("#reviews");

const items = reviews.map((review) => {
  const item = document.createElement("li");
  item.textContent = review;
  return item;
});

list.replaceChildren(...items);
```

**What the code does**

- **Lines 1-4**: The same two reviews, including the hostile one.
- **Line 10**: The only change. The review is now inserted as plain text.

The heading is intact, and the second review is shown exactly as it was typed, angle brackets and all. It is only text now, and text cannot run.

![With textContent, the same review is harmless text.](figures/fig-09.jpg)

*With textContent, the same review is harmless text.*

## Try it yourself

Call `render([])` at the end of `app.js` and look at the page: an empty list and a count of zero. Change `render` so that when the array is empty, the list holds one item that says no books match. Then add a fourth button that shows only the books under 10 dollars.

## Common mistakes

- Creating an element and forgetting to attach it. `createElement` only makes it; nothing appears until `append` or `replaceChildren` puts it into something that is on the page.
- Using `append` in a render function that runs more than once. Every click adds another full set of cards under the old ones. Use `replaceChildren` so the old ones go first.
- Building cards as an HTML string and assigning it to `innerHTML`. It is shorter to type, and it runs any markup hidden in your data. Create elements and set `textContent`.

## What's next

- Keep the data in an array and let one function draw one item: create, fill, attach.
- A render function replaces the container's children, and you call it again whenever the data to show changes.
- Text that came from someone else goes in with `textContent`, never `innerHTML`.

You now have events, forms, validation, and rendering. The next lesson is a project that uses all four on your portfolio: a theme switch, project cards drawn from an array, a filter, and a contact form that checks its input.

---

The code from this lesson is in this folder: [`app.js`](app.js), [`index.html`](index.html), [`reviews.html`](reviews.html), [`reviews.js`](reviews.js), [`styles.css`](styles.css).

← [Forms and validation](../../4-javascript/67-forms-and-validation) · [Contents](../../README.md) · [Portfolio project: making it interactive](../../4-javascript/69-portfolio-interactive) →
