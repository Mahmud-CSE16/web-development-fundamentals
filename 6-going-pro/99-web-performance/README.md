# Web performance

Lesson 99 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/99-web-performance)

[![Watch the video: Web performance](figures/video.jpg)](https://www.youtube.com/watch?v=Xy9jJLrosh8)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=Xy9jJLrosh8)** · 14 min · available from 10 March 2027, 00:00 UTC

> In this lesson you'll measure a page with Lighthouse, read the Core Web Vitals, and fix the usual causes of a slow page.

## What you'll learn

- Name the three Core Web Vitals and say what each one measures
- Describe what a Lighthouse report contains and how to run one
- Measure how many bytes an image costs
- Stop a page from jumping while it loads
- Delay images the visitor has not scrolled to yet

## Concept

A page does not appear all at once. It arrives in stages, and a visitor judges your site by how long each stage takes. `Performance` is the work of measuring those stages and shortening them. The word to hold on to is measuring: a page that feels fast on your laptop can be slow on a phone.

```mermaid
flowchart LR
  A[Request sent] --> B[First bytes arrive]
  B --> C[First content drawn]
  C --> D[Main content drawn]
  D --> E([Page reacts to input])
```

*A page load is a sequence of moments, and each can be measured.*

Google publishes three measurements called the `Core Web Vitals`. Each one answers a question a visitor would ask. The targets in this table are the ones Google publishes today, and it has changed them before, so treat them as current guidance and not as fixed laws.

| Metric | Question it answers | Good | Poor |
|---|---|---|---|
| Largest Contentful Paint, `LCP` | When did the main content show? | 2.5 s or less | Over 4 s |
| Interaction to Next Paint, `INP` | How quickly does a tap get a reaction? | 200 ms or less | Over 500 ms |
| Cumulative Layout Shift, `CLS` | How much did the page jump around? | 0.1 or less | Over 0.25 |

`Lighthouse` is the tool that measures a page for you. It is built into Chrome DevTools. It loads your page the way a mid-range phone on a slow connection would, then gives a score from 0 to 100 and a list of things to fix. It cannot be run inside this lesson, so this figure is a diagram and no scores are shown.

```mermaid
flowchart TD
  A[Open DevTools] --> B[Choose the Lighthouse tab]
  B --> C[Press Analyze page load]
  C --> D[Lighthouse reloads the page]
  D --> E([Report: scores, metrics, fixes])
```

*Running Lighthouse. A diagram of the steps, not a screenshot.*

A report scores four areas, and each links to the checks behind it. This lesson is about the first one. One thing to know when you read it: a tap needs a real person, so a Lighthouse report shows a stand-in for `INP` named Total Blocking Time.

| Area | What it checks |
|---|---|
| Performance | How fast the page loads and settles |
| Accessibility | Labels, contrast, alt text |
| Best practices | HTTPS, console errors, safe code |
| SEO | Titles, descriptions, readable links |

Most slow pages are slow for the same few reasons, and each one has a known fix. You have already met every fix in this table earlier in the course.

| Cause | Hurts | Fix |
|---|---|---|
| Images larger than needed | `LCP` | Smaller files, `srcset` |
| Images without dimensions | `CLS` | `width` and `height` |
| Loading everything at once | `LCP` | `loading="lazy"` |
| Scripts that block the page | `LCP` | `defer` |
| Too much JavaScript | `INP` | Send less of it |

Layout shift deserves a picture. The HTML arrives before the images do. If the browser does not know how tall an image will be, it draws the text first, then pushes it down when the image arrives. A visitor who was about to tap a link taps something else.

```mermaid
flowchart TD
  A[HTML arrives, image still loading] --> B{Width and height given?}
  B -- no --> C[Text drawn at the top]
  C --> D([Image arrives, text jumps down])
  B -- yes --> E[Space kept for the image]
  E --> F([Image arrives, nothing moves])
```

*Two numbers in the HTML decide whether the page jumps.*

## Code

Start with bytes, because they can be counted exactly. This page shows the Harbor Books banner twice: once from a file 1600 pixels wide and once from a file 800 pixels wide.

```html
<!-- sizes.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Two banners</title>
    <style>
      body { display: flex; gap: 1rem; font-family: system-ui, sans-serif; }
      figure { flex: 1; margin: 0; }
      img { width: 100%; height: auto; }
    </style>
    <script src="sizes.js" type="module"></script>
  </head>
  <body>
    <figure>
      <img src="images/shop-front.jpg" alt="Harbor Books shop front" width="1600" height="600">
      <figcaption>From the 1600 pixel file</figcaption>
    </figure>
    <figure>
      <img src="images/shop-front-small.jpg" alt="Harbor Books shop front" width="800" height="300">
      <figcaption>From the 800 pixel file</figcaption>
    </figure>
  </body>
</html>
```

**What the code does**

- **Lines 1-5**: The usual head, with a title.
- **Lines 6-10**: Three style rules: the two figures sit side by side, and each image fills its figure.
- **Line 11**: The script that will do the measuring.
- **Lines 14-17**: The first figure uses the large file, shop-front dot jpg.
- **Lines 18-21**: The second uses the small file. Both are drawn at the same size on the page.

The script downloads each file again and asks how many bytes arrived.

```javascript
// sizes.js
const files = ["images/shop-front.jpg", "images/shop-front-small.jpg"];

for (const file of files) {
  const response = await fetch(file);
  const data = await response.blob();
  console.log(file, "is", data.size, "bytes");
}
```

**What the code does**

- **Line 1**: The two files to measure.
- **Line 3**: Go through them one at a time.
- **Lines 4-5**: Fetch the file, then read the whole body. A blob is a block of raw bytes.
- **Line 6**: Print the file name and the size of the block.

The two pictures look the same at this size. The console under the page shows what each one cost to download.

![Same picture on screen, very different cost.](figures/fig-04.jpg)

*Same picture on screen, very different cost.*

Now layout shift. This page has a heading, a banner, and a line of text. The image has no `src` yet: the script adds it a moment later, which stands in for a slow network. The script prints where the text sits before and after.

```html
<!-- shift.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Books</title>
    <style>
      body { font-family: system-ui, sans-serif; }
      img { max-width: 100%; height: auto; }
    </style>
    <script src="shift.js" defer></script>
  </head>
  <body>
    <h1>Harbor Books</h1>
    <img id="banner" alt="">
    <p id="hours">Open every day, 9 to 6.</p>
  </body>
</html>
```

**What the code does**

- **Lines 1-10**: The head: two style rules and the script.
- **Lines 12-13**: The heading, then the image. It has an id, and no width or height.
- **Line 14**: The line of text whose position we watch.

```javascript
// shift.js
const banner = document.querySelector("#banner");
const hours = document.querySelector("#hours");

function textTop() {
  return Math.round(hours.getBoundingClientRect().top);
}

console.log("Before the image: text is", textTop(), "px from the top");
banner.src = "images/shop-front-small.jpg";
banner.addEventListener("load", () => {
  console.log("After the image: text is", textTop(), "px from the top");
});
```

**What the code does**

- **Lines 1-2**: Find the image and the line of text.
- **Lines 4-6**: A small function that reports how far the text is from the top of the window, in whole pixels.
- **Line 8**: Print the position while the image is still missing.
- **Line 9**: Give the image its address, so the browser starts downloading it.
- **Lines 10-12**: When the image has loaded, print the position again.

Without dimensions, the text starts high and is pushed down when the image arrives. The two numbers in the console are the jump.

![No width or height. The text moved after the page was first drawn.](figures/fig-05.jpg)

*No width or height. The text moved after the page was first drawn.*

The fix is the two attributes from the images lesson. Nothing else changes.

```html
<!-- shift.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Books</title>
    <style>
      body { font-family: system-ui, sans-serif; }
      img { max-width: 100%; height: auto; }
    </style>
    <script src="shift.js" defer></script>
  </head>
  <body>
    <h1>Harbor Books</h1>
    <img id="banner" alt="" width="800" height="300">
    <p id="hours">Open every day, 9 to 6.</p>
  </body>
</html>
```

**What the code does**

- **Lines 1-12**: Unchanged.
- **Line 13**: The image now states its width and height. From those the browser works out the shape and keeps the space free.
- **Lines 14-15**: Unchanged.

The page looks identical. The console shows the same number twice: the text never moved.

![With width and height. The space was reserved before the image arrived.](figures/fig-06.jpg)

*With width and height. The space was reserved before the image arrived.*

Last, loading order. This page has a banner at the top, a long story, and three book covers far below it. The script asks the browser which images it downloaded and how many bytes they were.

```html
<!-- lazy.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Books</title>
    <style>
      body { font-family: system-ui, sans-serif; }
      img { max-width: 100%; height: auto; }
      .story { height: 5000px; }
    </style>
    <script src="lazy.js" defer></script>
  </head>
  <body>
    <img src="images/shop-front-small.jpg" alt="Harbor Books shop front" width="800" height="300">
    <p class="story">A very long story about the shop starts here.</p>
    <img src="images/dune-large.jpg" alt="Cover of Dune" width="800" height="1200">
    <img src="images/moby-dick-large.jpg" alt="Cover of Moby-Dick" width="800" height="1200">
    <img src="images/frankenstein-large.jpg" alt="Cover of Frankenstein" width="800" height="1200">
  </body>
</html>
```

**What the code does**

- **Lines 1-11**: The head. The story is given a height of 5000 pixels, to stand in for a long article.
- **Line 13**: The banner, at the top of the page.
- **Line 14**: The story.
- **Lines 15-17**: Three large covers, far below anything the visitor can see.

```javascript
// lazy.js
window.addEventListener("load", () => {
  const images = performance
    .getEntriesByType("resource")
    .filter((entry) => entry.initiatorType === "img");
  let bytes = 0;
  for (const image of images) {
    bytes += image.encodedBodySize;
  }
  console.log("Images downloaded:", images.length);
  console.log("Bytes of images:", bytes);
});
```

**What the code does**

- **Line 1**: Wait for the load event, which fires when the page and what it needs have arrived.
- **Lines 2-4**: The browser keeps a record of every file it fetched. Take that list and keep the entries that were requested by an image element.
- **Lines 5-8**: Add up the size of each one.
- **Lines 9-10**: Print how many images there were, and the total bytes.

The visitor sees one image, and the browser downloaded four.

![Every image is fetched, including three nobody has scrolled to.](figures/fig-07.jpg)

*Every image is fetched, including three nobody has scrolled to.*

Add `loading="lazy"` to the three covers. The banner keeps the default, because it is the first thing on screen.

```html
<!-- lazy.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Books</title>
    <style>
      body { font-family: system-ui, sans-serif; }
      img { max-width: 100%; height: auto; }
      .story { height: 5000px; }
    </style>
    <script src="lazy.js" defer></script>
  </head>
  <body>
    <img src="images/shop-front-small.jpg" alt="Harbor Books shop front" width="800" height="300">
    <p class="story">A very long story about the shop starts here.</p>
    <img src="images/dune-large.jpg" alt="Cover of Dune" width="800" height="1200" loading="lazy">
    <img src="images/moby-dick-large.jpg" alt="Cover of Moby-Dick" width="800" height="1200" loading="lazy">
    <img src="images/frankenstein-large.jpg" alt="Cover of Frankenstein" width="800" height="1200" loading="lazy">
  </body>
</html>
```

**What the code does**

- **Lines 1-14**: Unchanged, including the banner, which loads right away.
- **Lines 15-17**: Each cover now carries loading equals lazy. The browser fetches it only when the visitor scrolls near it.

The same page, and the same view. One image downloaded, and a fraction of the bytes.

![With lazy loading, the covers wait until they are needed.](figures/fig-08.jpg)

*With lazy loading, the covers wait until they are needed.*

## Try it yourself

Open your deployed portfolio in Chrome, open DevTools, and run Lighthouse on it. Write down the three numbers it reports for `LCP`, `CLS`, and Total Blocking Time. Then read the first three suggestions in the report and decide which cause from this lesson each one belongs to.

## Common mistakes

- Judging speed on your own computer. Your machine is fast and has the files cached. Measure with Lighthouse, which slows the connection down on purpose.
- Putting `loading="lazy"` on the image at the top of the page. That image is usually the largest content, so delaying it makes `LCP` worse.
- Chasing a score of 100. The score is a guide to what to fix next. A visitor feels the three vitals, not the number.

## What's next

- The Core Web Vitals measure three things: when the main content shows, how fast the page reacts, and how much it jumps.
- Lighthouse, in Chrome DevTools, measures a page and lists what to fix.
- Smaller images, `width` and `height` on every image, and `loading="lazy"` below the first screen fix most slow pages.

A fast site is worth little if it can be turned against its own visitors. The next lesson shows how the most common attacks on websites work, and the habits that stop them.

---

The code from this lesson is in this folder: [`lazy.html`](lazy.html), [`lazy.js`](lazy.js), [`shift.html`](shift.html), [`shift.js`](shift.js), [`sizes.html`](sizes.html), [`sizes.js`](sizes.js).

← [Deploying a website](../../6-going-pro/98-deploying-a-website) · [Contents](../../README.md) · [Web security basics](../../6-going-pro/100-web-security-basics) →
