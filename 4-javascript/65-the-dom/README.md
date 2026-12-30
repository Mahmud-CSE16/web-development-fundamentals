# The DOM

Lesson 65 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/65-the-dom)

[![Watch the video: The DOM](figures/video.jpg)](https://www.youtube.com/watch?v=ycit99Q9t88)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=ycit99Q9t88)** · 15 min · available from 14 February 2027, 12:00 UTC

> In this lesson you'll see the page as a tree JavaScript can read, then select, walk, and change elements in it.

## What you'll learn

- Describe the DOM as a tree of objects the browser builds from your HTML
- Select one element or many with `querySelector` and `querySelectorAll`
- Change an element's text, classes, attributes, and inline style
- Walk from an element to its parent, its children, and its siblings
- Explain why text goes in with `textContent`

## Concept

Your HTML file is text. When the browser loads it, it builds a model of the page in memory: one object for every element, connected the way the tags are nested. That model is the `DOM`, the Document Object Model. The browser draws the page from the DOM, and JavaScript reads and changes the DOM, never the file.

```mermaid
flowchart LR
  A[HTML file] --> B[The browser builds the DOM]
  B --> C([The page you see])
  D[Your JavaScript] --> B
```

*JavaScript talks to the DOM, and the browser redraws.*

The DOM is a tree, like a family tree. Each object in it is called a `node`. An element that contains others is their `parent`, the ones inside it are its `children`, and children of the same parent are `siblings`. This is the tree for the page used in this lesson.

```mermaid
flowchart TD
  A[html] --> B[head]
  A --> C[body]
  C --> D[img]
  C --> E[h1]
  C --> F[p]
  C --> G[ul]
  G --> H["li: Dune"]
  G --> I["li: War and Peace"]
```

*Nesting in the HTML becomes parents and children. The third li is left out, and the drawing does not keep page order.*

JavaScript reaches the tree through two objects the browser provides before your script starts. `window` is the browser tab: its size, its address, its timers. `document` is the page inside the tab, and it is the entrance to the tree.

| Object     | Stands for            | Example                 |
|------------|-----------------------|-------------------------|
| `window`   | The browser tab       | `window.innerWidth`     |
| `document` | The page in that tab  | `document.title`        |

To work with an element you first have to find it. The search methods take a CSS selector, the same selectors you wrote in your stylesheets, so there is nothing new to learn about how to describe an element.

| Method                    | Gives back                          |
|---------------------------|-------------------------------------|
| `querySelector(sel)`      | The first match, or `null`          |
| `querySelectorAll(sel)`   | A list of every match, maybe empty  |
| `getElementById(id)`      | The element with that id, or `null` |

What you get back is an object, and you change the page by changing its properties. Four of them cover most of the work. Prefer changing a class to setting a style: the look stays in the stylesheet, where the rest of the design is.

| Property or method | What it changes                  |
|--------------------|----------------------------------|
| `textContent`      | The text inside the element      |
| `classList`        | The element's classes            |
| `setAttribute`     | Any attribute, such as `src`     |
| `style`            | One inline CSS property          |

Set text with `textContent`. It treats whatever you give it as plain characters and never as HTML. Its relative `innerHTML` does parse the string as HTML, which lets text typed by a visitor become live markup on your page; the security lesson explains the attack, and until then the rule is to leave `innerHTML` alone.

From any element you can step to its relatives without searching again. Each step is a property that holds another element, or `null` when there is nobody there.

| Property             | Leads to                       |
|----------------------|--------------------------------|
| `parentElement`      | The element that contains it   |
| `children`           | A list of the elements inside  |
| `nextElementSibling` | The next element, same parent  |
| `lastElementChild`   | The last element inside it     |

## Code

One page serves the whole lesson: a cover image, a heading, a status paragraph, and a list of three books.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <link rel="stylesheet" href="styles.css">
    <script src="app.js" defer></script>
  </head>
  <body>
    <img id="cover" src="images/dune.jpg" alt="Dune" width="70">
    <h1>Harbor Books</h1>
    <p id="status">Checking the shelves...</p>
    <ul>
      <li class="book">Dune</li>
      <li class="book">War and Peace</li>
      <li class="book">Frankenstein</li>
    </ul>
  </body>
</html>
```

**What the code does**

- **Lines 4-5**: The stylesheet and the script. The script has defer, so it runs after the tree is built.
- **Line 8**: An image with an id, a src, an alt text, and a width.
- **Lines 9-10**: A heading and a paragraph with the id status.
- **Lines 11-15**: A list with three items, each with the class book.

The stylesheet is short. Two of its rules use classes that no element has yet: `featured` and `hidden`. The script will hand them out.

```css
/* styles.css */
body { font-family: system-ui, sans-serif; margin: 16px; }
#cover { float: right; }
ul { margin-right: 100px; }
.book { padding: 4px 8px; }
.featured { background: darkslateblue; color: white; }
.hidden { display: none; }
```

**What the code does**

- **Lines 1-2**: A font for the page, and the cover moved to the right.
- **Lines 3-4**: Room for the cover beside the list, and a little padding on each book.
- **Line 5**: A featured item gets a dark blue background and white text.
- **Line 6**: A hidden item is not displayed at all.

The first script only looks. It asks `document` for the page title and the number of children of the body, and asks `window` how wide the tab is.

```javascript
// app.js
console.log(document.title);
console.log(document.body.children.length);
console.log(window.innerWidth);
```

This is the starting point, the page as the HTML describes it. The console shows the title, four children of the body, and a tab 640 pixels wide.

![The untouched page. Every later screenshot starts from here.](figures/fig-03.jpg)

*The untouched page. Every later screenshot starts from here.*

Now selecting. Each line of this script finds something with a CSS selector and logs what it found. The last selector matches nothing.

```javascript
// app.js
const heading = document.querySelector("h1");
console.log(heading.textContent);

const first = document.querySelector(".book");
console.log(first.textContent);

const books = document.querySelectorAll(".book");
console.log(books.length, books[2].textContent);

console.log(document.querySelector(".missing"));
```

**What the code does**

- **Lines 1-2**: A type selector. The result is the h1 element, and its textContent is the text inside it.
- **Lines 4-5**: A class selector. Three elements match, and querySelector gives back the first only.
- **Lines 7-8**: querySelectorAll gives back all three as a list with a length and numbered items.
- **Line 10**: A selector with no match.

The page has not changed, because the script only read from it. The console shows the heading, the first book, the count with the third book, and `null` for the selector that matched nothing.

![Selecting reads the tree and changes nothing.](figures/fig-04.jpg)

*Selecting reads the tree and changes nothing.*

The first change. Assigning to `textContent` replaces the text of an element. This script writes a real count into the status paragraph and turns every title into capitals.

```javascript
// app.js
const statusLine = document.querySelector("#status");
const books = document.querySelectorAll(".book");

statusLine.textContent = `${books.length} books on the shelf`;

for (const book of books) {
  book.textContent = book.textContent.toUpperCase();
}
console.log(statusLine.textContent);
```

**What the code does**

- **Lines 1-2**: Find the paragraph and the three list items.
- **Line 4**: Replace the paragraph's text with a string built from the count.
- **Lines 6-8**: The list from querySelectorAll works in a for...of loop. Each item's text is read, changed, and written back.
- **Line 9**: Read the new text back from the tree.

Compare this with the untouched page. The paragraph no longer says it is checking the shelves, and the three titles are in capitals. The HTML file still has the old text.

![After: new text in the paragraph and in every list item.](figures/fig-05.jpg)

*After: new text in the paragraph and in every list item.*

Here is why `textContent` is the safe choice. This script assigns a string that contains tags.

```javascript
// app.js
const statusLine = document.querySelector("#status");
statusLine.textContent = "<strong>3</strong> books on the shelf";
console.log(statusLine.children.length);
```

The tags appear on the page as characters. Nothing became bold, and the paragraph has zero child elements, because `textContent` never creates markup.

![textContent shows tags as plain text.](figures/fig-06.jpg)

*textContent shows tags as plain text.*

Classes next. `classList` has methods to `add`, `remove`, and `toggle` a class, and `contains` to ask about one. The stylesheet does the rest.

```javascript
// app.js
const books = document.querySelectorAll(".book");

books[0].classList.add("featured");
books[1].classList.add("hidden");

console.log(books[0].className);
console.log(books[1].classList.contains("hidden"));
console.log(books[2].classList.toggle("featured"));
console.log(books[2].classList.toggle("featured"));
```

**What the code does**

- **Line 1**: The three list items.
- **Line 3**: Give the first one the class featured.
- **Line 4**: Give the second one the class hidden.
- **Lines 6-7**: className is the whole class attribute as a string, and contains answers true or false.
- **Lines 8-9**: toggle adds the class if it is missing and removes it if it is there. It returns true when the class ended up on the element.

Dune now has the dark blue background from the `featured` rule, and War and Peace is gone from view because of `hidden`. Frankenstein was toggled on and off again, so it looks as before.

![After: two classes added, and the stylesheet changed the look.](figures/fig-07.jpg)

*After: two classes added, and the stylesheet changed the look.*

Attributes and inline styles. An attribute can be read with `getAttribute` and written with `setAttribute`, and common ones are also plain properties, such as `alt` and `width`. The `style` property sets one CSS property at a time, with names in camelCase.

```javascript
// app.js
const cover = document.querySelector("#cover");
console.log(cover.getAttribute("src"));

cover.setAttribute("src", "images/frankenstein.jpg");
cover.alt = "Frankenstein";
console.log(cover.getAttribute("src"), cover.alt);

const statusLine = document.querySelector("#status");
statusLine.style.color = "darkslateblue";
statusLine.style.fontWeight = "bold";
```

**What the code does**

- **Lines 1-2**: Find the image and log its src as written in the HTML.
- **Line 4**: Point the image at a different file. The browser loads the new picture.
- **Lines 5-6**: Change the alt text through the property, then log both.
- **Lines 8-10**: Two inline styles on the paragraph. The CSS property font-weight is written fontWeight.

The cover on the right is now Frankenstein, and the status line is bold and dark blue. The console shows the old `src`, then the new one with the new alt text.

![After: a new image source and two inline styles.](figures/fig-08.jpg)

*After: a new image source and two inline styles.*

Last, walking the tree. This script finds one element and reaches the others from it, then removes a node.

```javascript
// app.js
const first = document.querySelector(".book");

const list = first.parentElement;
console.log(list.tagName, list.children.length);

const second = first.nextElementSibling;
second.classList.add("featured");
console.log(second.textContent);

list.lastElementChild.remove();
console.log(list.children.length);
console.log(first.closest("body").tagName);
```

**What the code does**

- **Line 1**: The only search in the file: the first book.
- **Lines 3-4**: Its parent is the list. tagName gives the element's name in capitals.
- **Lines 6-8**: The next sibling of the first book is the second one, and it gets the featured class.
- **Lines 10-11**: The list's last child is removed from the tree, and the count drops.
- **Line 12**: closest walks upward through parents until one matches the selector.

War and Peace is highlighted, though the script never searched for it, and Frankenstein is no longer in the list. The console shows the list going from three children to two.

![After: a sibling highlighted and the last item removed.](figures/fig-09.jpg)

*After: a sibling highlighted and the last item removed.*

## Try it yourself

Take the page from this lesson. In `app.js`, select the heading and change its text to your own shop name. Add the `featured` class to the last book, reached from the list with `lastElementChild`. Then change the status paragraph so it reports how many list items have the class `featured`, using `querySelectorAll` and `length`.

## Common mistakes

- Using the result of `querySelector` without checking the selector. A typo gives `null`, and the next line fails with "Cannot read properties of null". Log what you selected first.
- Forgetting the dot or the hash in the selector. `querySelector("book")` looks for a `<book>` element; the class needs `".book"` and an id needs `"#status"`.
- Calling `classList.add(".featured")` with a dot. Selectors take the dot, class names do not, so this adds a class that no CSS rule matches.

## What's next

- The DOM is the browser's tree of objects for the page. JavaScript changes the tree, and the browser redraws.
- `querySelector` returns the first match or `null`, and `querySelectorAll` returns a list of every match.
- Change text with `textContent`, looks with `classList`, attributes with `setAttribute`, and reach relatives with `parentElement`, `children`, and `nextElementSibling`.

Every script in this lesson ran once, when the page loaded. A page becomes interactive when code runs later, at the moment a visitor clicks or types. The next lesson covers events: how to listen for them, and how one travels through the tree you met here.

---

The code from this lesson is in this folder: [`app.js`](app.js), [`index.html`](index.html), [`styles.css`](styles.css).

← [Destructuring and spread](../../4-javascript/64-destructuring-and-spread) · [Contents](../../README.md) · [Events](../../4-javascript/66-events) →
