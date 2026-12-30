# Images

Lesson 15 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/15-images)

[![Watch the video: Images](figures/video.jpg)](https://www.youtube.com/watch?v=_YMdVvJQ_j8)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=_YMdVvJQ_j8)** · 14 min · available from 13 January 2027, 12:00 UTC

> In this lesson you'll add images that load fast and make sense without being seen, using alt text, modern formats, responsive sources, and lazy loading.

## What you'll learn

- Put an image on a page with `img`, `src`, and `alt`
- Write alt text that works for someone who cannot see the image
- Pick a file format that suits the picture
- Let the browser choose the right file for each screen with `srcset` and `picture`
- Keep a page steady and fast with `width`, `height`, and lazy loading

## Concept

An image is added with the `img` element. It is a void element with two attributes that always go together: `src` is the path to the file, written by the same rules as a link, and `alt` is a description in words. The image is not inside the HTML. The browser reads the tag, then makes a second request for the file.

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Server
  B->>S: GET /index.html
  S-->>B: The HTML, with an img tag in it
  B->>S: GET /images/dune.jpg
  S-->>B: The image file
```

*One page, two requests. Every image is a request of its own.*

The `alt` text stands in for the image whenever it cannot be seen. A screen reader reads it aloud, the browser shows it if the file fails to load, and a search engine uses it to learn what the picture shows. Write what the image tells a visitor, not what it looks like in detail.

| The image                     | Good alt text                    |
|-------------------------------|----------------------------------|
| A book cover on a book's page | `Cover of Dune by Frank Herbert` |
| A logo that links to the home page | `Harbor Books home`         |
| A decorative line or pattern  | Empty: `alt=""`                  |

The `width` and `height` attributes say how large to draw the image, in pixels and with no unit. Their real value is timing. The HTML arrives before the image file does, and with the two numbers the browser can keep a space of the right shape free while it waits.

```mermaid
flowchart LR
  A[HTML arrives first] --> B{Width and height given?}
  B -- yes --> C[Space is kept free. Text stays put]
  B -- no --> D[Image arrives later. Text jumps down]
```

*Two numbers stop the page from jumping while it loads.*

Image files come in several formats, and each one suits a different kind of picture. Choosing well makes the file smaller without making the picture look worse.

| Format | Best for                   | Good to know                         |
|--------|----------------------------|--------------------------------------|
| JPEG   | Photos                     | Small files, no see-through areas    |
| PNG    | Screenshots, sharp edges   | See-through areas, larger files      |
| SVG    | Logos and icons            | Drawn from shapes, sharp at any size |
| WebP   | Photos and graphics        | Smaller than JPEG and PNG            |
| AVIF   | Photos                     | Smaller still, slower to create      |

Images are usually the heaviest part of a page, so size matters. This chart shows four files used in this lesson. Doubling the width of a picture more than doubles the bytes a visitor must download.

![Measured from this lesson's own image files.](figures/fig-03.jpg)

*Measured from this lesson's own image files.*

A phone does not need the file a wide monitor needs. With `srcset` you list several files of the same picture and the width of each, and the browser downloads only the one that fits. The `sizes` attribute tells it how wide the image will be drawn.

| Attribute | What you tell the browser                       |
|-----------|-------------------------------------------------|
| `srcset`  | Which files exist, and how wide each one is     |
| `sizes`   | How wide the image will be drawn on the page    |
| `src`     | The file to use if the other two are not understood |

Sometimes a small screen needs a different picture, not a smaller copy. The `picture` element wraps an `img` and one or more `source` elements, each with a condition. The browser uses the first source whose condition is true, and falls back to the `img` if none is.

```mermaid
flowchart LR
  A[picture] --> B{Window at least 600 px wide?}
  B -- yes --> C[source: the wide banner]
  B -- no --> D[img: the book cover]
```

*A picture element chooses between different pictures.*

Three smaller tools finish the set. They cost one attribute or two tags each.

| You write        | What it does                                       |
|------------------|----------------------------------------------------|
| `loading="lazy"` | Fetches the file only when the image is nearly in view |
| `figure`         | Groups an image with its caption                   |
| `figcaption`     | Holds the caption, shown to everyone               |

## Code

Start with one image. The file is 400 pixels wide and 600 tall, and the page draws it at half that size, which keeps it sharp on a high-resolution screen.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Dune</title>
  </head>
  <body>
    <h1>Dune</h1>
    <img src="images/dune.jpg" alt="Cover of Dune by Frank Herbert"
      width="200" height="300">
    <p>Frank Herbert. $12.99.</p>
  </body>
</html>
```

**What the code does**

- **Line 9**: The img tag. The src path goes down into the images folder, and the alt text says what the picture is.
- **Line 10**: Width and height, the same proportions as the file. An attribute can sit on its own line; the tag ends at the angle bracket.
- **Line 11**: A paragraph that comes after the image.

The cover is on the page between the heading and the paragraph. There is no closing tag and no content: the file named in `src` is the content.

![One image, drawn at 200 by 300 pixels.](figures/fig-05.jpg)

*One image, drawn at 200 by 300 pixels.*

Now break it. One letter is missing from the folder name in the path, so the file cannot be found.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Dune</title>
  </head>
  <body>
    <h1>Dune</h1>
    <img src="image/dune.jpg" alt="Cover of Dune by Frank Herbert"
      width="200" height="300">
    <p>Frank Herbert. $12.99.</p>
  </body>
</html>
```

**What the code does**

- **Line 9**: The path now says image, not images. No folder has that name, so the request for the file fails.
- **Line 10**: Width and height are unchanged.

The browser shows a small broken-image icon and the alt text where the cover was. A visitor still learns what the picture would have shown, and the page reports no error.

![A failed image. The alt text is all that is left of it.](figures/fig-06.jpg)

*A failed image. The alt text is all that is left of it.*

This page uses the smaller tools. The logo is an SVG shown at two sizes, and the cover sits in a `figure` with a caption and loads lazily.

```html
<!-- about.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>About Harbor Books</title>
  </head>
  <body>
    <p>
      <img src="images/logo.svg" alt="" width="32" height="32">
      <img src="images/logo.svg" alt="Harbor Books logo"
        width="128" height="128">
    </p>
    <figure>
      <img src="images/dune.jpg" alt="Cover of Dune by Frank Herbert"
        width="120" height="180" loading="lazy">
      <figcaption>Dune, first published in 1965.</figcaption>
    </figure>
  </body>
</html>
```

**What the code does**

- **Line 9**: The logo at 32 pixels. The empty alt marks it as decoration, because the next image already names the shop.
- **Lines 10-11**: The same file again at four times the size, this time with alt text.
- **Lines 13-17**: A figure. It holds the cover image, which has loading set to lazy, and a figcaption with the text to show under it.

Both logos have clean edges, because an SVG is drawn fresh at whatever size is asked for. The caption sits under the cover, and the browser indents the whole figure.

![One SVG at two sizes, and a figure with its caption.](figures/fig-07.jpg)

*One SVG at two sizes, and a figure with its caption.*

Last, the two responsive tools on one page. Each banner file has its own width printed on it, so you can see which one the browser picked.

```html
<!-- visit.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Visit Harbor Books</title>
  </head>
  <body>
    <img src="images/banner-800.jpg"
      srcset="images/banner-800.jpg 800w, images/banner-1600.jpg 1600w"
      sizes="90vw" alt="The Harbor Books shop front at sunset">
    <picture>
      <source media="(min-width: 600px)" srcset="images/shop-front-small.jpg"
        width="800" height="300">
      <img src="images/dune.jpg" alt="This week: Dune by Frank Herbert"
        width="150" height="225">
    </picture>
  </body>
</html>
```

**What the code does**

- **Line 8**: The fallback file, for a browser that does not understand the next two lines.
- **Line 9**: The srcset list: two files, each followed by its real width and the letter w.
- **Line 10**: Sizes says the image is drawn at 90 percent of the window's width, written 90vw. The alt text is the same whichever file loads.
- **Lines 11-16**: A picture element with one source and one img.
- **Lines 12-13**: The source applies only when the window is at least 600 pixels wide. It carries its own width and height.
- **Lines 14-15**: The img is used when no source applies. It also holds the alt text for the whole picture element.

The same file in a phone-sized window and a laptop-sized one. The phone downloaded the 800-pixel banner and shows the book cover; the laptop downloaded the 1600-pixel banner and the shop front.

![One HTML file at two window widths. The browser chose different image files.](figures/fig-08.jpg)

*One HTML file at two window widths. The browser chose different image files.*

## Try it yourself

Make a page with two images of your own, each with `width`, `height`, and alt text. Put one inside a `figure` with a caption. Then misspell one file name, reload, and read what is left on the page. Decide whether your alt text still tells a visitor what they are missing.

## Common mistakes

- Leaving out `alt`. With no alt attribute at all, a screen reader may read the file name aloud instead. Describe the image, or write `alt=""` if it is only decoration.
- Starting alt text with "image of" or "picture of". A screen reader already announces that it is an image, so the words are heard twice.
- Uploading a photo straight from a camera. It can be several thousand pixels wide and many megabytes. Resize it to the largest size the page will show, and offer a smaller file with `srcset`.

## What's next

- An `img` needs `src` and `alt`; the alt text is what remains when the image cannot be seen.
- Always give `width` and `height` so the page does not jump while images load.
- Use `srcset` for the same picture at different sizes, `picture` for a different picture, and `loading="lazy"` for images far down the page.

Pictures are not the only files a page can pull in. The next lesson adds sound and video with captions, and shows how to place one page inside another.

---

The code from this lesson is in this folder: [`about.html`](about.html), [`index.html`](index.html), [`visit.html`](visit.html).

← [Links and file paths](../../2-html/14-links-and-paths) · [Contents](../../README.md) · [Audio, video, and iframes](../../2-html/16-audio-video-and-iframes) →
