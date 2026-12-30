# Typography and web fonts

Lesson 34 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/34-typography-and-web-fonts)

[![Watch the video: Typography and web fonts](figures/video.jpg)](https://www.youtube.com/watch?v=hOS-aEBDRyM)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=hOS-aEBDRyM)** · 14 min · available from 26 January 2027, 12:00 UTC

> In this lesson you'll set type that is comfortable to read, with font stacks, sizes, line height, and alignment, and load a web font properly.

## What you'll learn

- Write a font stack that still works when your first choice is missing
- Set font size, weight, and line height for comfortable reading
- Limit line length and align text
- Cut off text that is too long for its box with an ellipsis
- Load a web font with `@font-face` and choose what shows while it loads

## Concept

A browser can only draw text in a font that is on the visitor's device, and you do not know which fonts those are. So `font-family` takes a list, called a font stack. The browser walks the list from the left and uses the first font it finds. The last entry should be a generic family, which always exists.

```mermaid
flowchart LR
  A{Georgia installed?} -- yes --> B([Use Georgia])
  A -- no --> C{Times New Roman installed?}
  C -- yes --> D([Use Times New Roman])
  C -- no --> E([Use any serif font])
```

*How the browser reads Georgia, "Times New Roman", serif.*

A generic family is not a font. It is a request for a kind of font, and each device answers it with whatever it has. Four of them cover almost every page.

| Generic family | Looks like                         | Good for            |
|----------------|------------------------------------|---------------------|
| `serif`        | Small strokes at the ends of letters | Long reading, headings |
| `sans-serif`   | Plain letter ends                  | Screens, interfaces |
| `monospace`    | Every character the same width     | Code                |
| `system-ui`    | The font of the device's own menus | Feeling native      |

Three properties decide how heavy and how large the letters are. Sizes are best written in `rem`, so the text follows the size the visitor chose in their browser settings.

| Property      | Example    | Meaning                         |
|---------------|------------|---------------------------------|
| `font-size`   | `1.125rem` | 18 pixels at the usual default  |
| `font-weight` | `700`      | Bold; `400` is normal           |
| `font-style`  | `italic`   | Slanted letters                 |

`line-height` is the distance from one line of text to the next. Write it as a plain number with no unit. The number is multiplied by the element's own font size, so it stays in proportion when the size changes.

| `line-height` | How it reads                      |
|---------------|-----------------------------------|
| `1`           | Lines touch; too tight            |
| `1.2`         | Right for large headings          |
| `1.5` to `1.6`| Comfortable for paragraphs        |
| `2`           | Loose; the lines drift apart      |

Line length matters as much as line height. When a line is very long, the eye loses its place on the way back to the start of the next one. About 45 to 75 characters per line is comfortable. The unit `ch` is the width of the digit 0 in the current font, so `max-width: 60ch` keeps lines inside that range.

| `text-align` | Use it for                                  |
|--------------|---------------------------------------------|
| `left`       | Paragraphs; the default for English         |
| `center`     | Short headings and captions                 |
| `right`      | Numbers in a table column                   |
| `justify`    | Rarely; it stretches the gaps between words |

A web font is a font file that the page brings with it, so every visitor sees the same typeface. An `@font-face` rule gives the file a name, and the browser downloads it only when some text on the page uses that name. The usual file format is WOFF2, which is compressed for the web.

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Server
  B->>S: styles.css, please
  S-->>B: Rules, with @font-face inside
  Note over B: The h1 uses that font
  B->>S: literata.woff2, please
  S-->>B: The font file
  Note over B: Redraws the heading
```

*A web font is a second download, after the stylesheet.*

That second download takes time, and the text is ready before the font is. `font-display` says what to show in the gap. This cannot be photographed here, because the browser that takes this course's screenshots is not allowed to download anything, so the table describes what you would see.

| `font-display` | While the font is loading           | The cost                         |
|----------------|-------------------------------------|----------------------------------|
| `swap`         | Text appears at once in the next font of the stack | The text changes shape when the font arrives |
| `block`        | Text is invisible for up to about 3 seconds | Nothing to read meanwhile |
| `optional`     | Next font of the stack, at once     | On a slow connection the web font may never be used |

## Code

This is the page for one book at Harbor Books: a title, a byline, two paragraphs of description, and one long line about other books on the same shelf.

```html
<!-- book.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Dune - Harbor Books</title>
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <article>
      <h1>Dune</h1>
      <p class="byline">Frank Herbert, 1965</p>
      <p>A desert planet holds the most valuable substance in the universe, and one family is sent to rule it. What starts as a political assignment turns into a fight for survival among the people who call the desert home.</p>
      <p>Our paperback has a new cover and a map of the planet. Ask at the counter for the sequels.</p>
      <p class="also">Also on this shelf: Frankenstein; or, The Modern Prometheus, and Moby-Dick; or, The Whale.</p>
    </article>
  </body>
</html>
```

**What the code does**

- **Lines 1-6**: A page that links one stylesheet.
- **Lines 8-10**: An article with the book's title and a byline paragraph.
- **Lines 11-12**: Two ordinary paragraphs. They have no class, so only rules for all text or all paragraphs reach them.
- **Line 13**: A last paragraph with the class also, too long to fit on one line of a narrow column.

With no stylesheet the browser sets everything in its default serif font, at 16 pixels, and the lines run the full width of the window.

![The book page in the browser's default type.](figures/fig-03.jpg)

*The book page in the browser's default type.*

The first stylesheet sets two font stacks: the system font for the whole page, and a serif stack for the title.

```css
/* styles.css */
body {
  font-family: system-ui, sans-serif;
}

h1 {
  font-family: Georgia, "Times New Roman", serif;
}
```

**What the code does**

- **Lines 1-3**: The body's stack asks for the device's interface font first and any sans-serif font second. Every element inside the body inherits it.
- **Lines 5-7**: The heading overrides that with its own stack. A font name with spaces in it goes in quotes.

The paragraphs changed to a sans-serif font, and the title is in Georgia. This screenshot was taken on a Mac; on Windows or Android, `system-ui` gives a different font, and that is the point of it.

![A system font for the text and a serif for the title.](figures/fig-04.jpg)

*A system font for the text and a serif for the title.*

Next, size and spacing. The body text goes up to 18 pixels with a line height of 1.6, and the title becomes large, light, and tight.

```css
/* styles.css */
body {
  font-family: system-ui, sans-serif;
  font-size: 1.125rem;
  line-height: 1.6;
}

h1 {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 2.5rem;
  font-weight: 400;
  line-height: 1.2;
}

.byline {
  font-style: italic;
}
```

**What the code does**

- **Lines 3-4**: One and an eighth rem is 18 pixels for most visitors. The line height of 1.6 has no unit, so each line gets 1.6 times its own font size.
- **Lines 9-11**: The title is two and a half rem. Headings are bold by default, and a weight of 400 turns that off. Large text needs less line height, so 1.2.
- **Lines 14-16**: The byline is set in italics.

The text is larger and the lines have room between them. Each line of the description is still very long, more than eighty characters.

![Larger text with more space between lines.](figures/fig-05.jpg)

*Larger text with more space between lines.*

Now the line length. The article gets a maximum width measured in characters and is centered in the window, and the title and byline are centered inside it.

```css
/* styles.css */
body {
  font-family: system-ui, sans-serif;
  font-size: 1.125rem;
  line-height: 1.6;
}

article {
  max-width: 60ch;
  margin: 0 auto;
}

h1 {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 2.5rem;
  font-weight: 400;
  line-height: 1.2;
}

h1, .byline {
  text-align: center;
}

.byline {
  font-style: italic;
}
```

**What the code does**

- **Lines 7-10**: The article may grow to the width of sixty zeros and no further. Most letters are narrower than a zero, so a line holds about seventy characters. Auto margins on the left and right share the leftover space, which centers it.
- **Lines 19-21**: One rule for two selectors. The title and the byline are centered, and the paragraphs keep the default, left.

The column is narrower, with space on both sides, and each line is easier to follow back to the start of the next. The title and byline sit in the middle; the paragraphs stay aligned left.

![A column of about seventy characters, with a centered title.](figures/fig-06.jpg)

*A column of about seventy characters, with a centered title.*

One rule is added at the end of the stylesheet, for the last paragraph. Three declarations work together to keep it on one line and show an ellipsis where the text is cut.

```css
/* styles.css */
body {
  font-family: system-ui, sans-serif;
  font-size: 1.125rem;
  line-height: 1.6;
}

article {
  max-width: 60ch;
  margin: 0 auto;
}

h1 {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 2.5rem;
  font-weight: 400;
  line-height: 1.2;
}

h1, .byline {
  text-align: center;
}

.byline {
  font-style: italic;
}

.also {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
```

**What the code does**

- **Line 27**: The first declaration stops the text from wrapping, so it runs out of the right side of its box.
- **Line 28**: The second hides whatever is outside the box.
- **Line 29**: The third draws three dots at the cut, so the reader knows there was more.

The last paragraph is now a single line that ends in three dots. The rest of its text is still in the HTML, only hidden.

![The last line cut off with an ellipsis.](figures/fig-07.jpg)

*The last line cut off with an ellipsis.*

This is how the title would get a web font. It is shown, not run: there is no font file in this lesson, so there is no screenshot of it.

```css
/* fonts.css */
@font-face {
  font-family: "Literata";
  src: url("fonts/literata.woff2") format("woff2");
  font-weight: 400;
  font-display: swap;
}

h1 {
  font-family: "Literata", Georgia, serif;
}
```

**What the code does**

- **Lines 1-2**: The rule starts with at font-face and gives the font a name. The name is yours to choose, and it is what you write in a font stack later.
- **Line 3**: The source is the path to the font file on your own site, with its format.
- **Line 4**: This file holds the normal weight. A bold version would be a second rule with a second file.
- **Line 5**: While the file downloads, show the text in the next font of the stack, then swap.
- **Lines 8-10**: The heading asks for the web font first. Georgia and serif stay in the stack for the moments before it arrives, and for the day the download fails.

## Try it yourself

Take the final stylesheet and change the body's line height to 1, then to 2, and read the description each time. Then change the article's `max-width` to `30ch` and to `100ch`. Write down the pair of values you found most comfortable.

## Common mistakes

- Ending a font stack without a generic family. If none of the named fonts is installed, the browser falls back to its default, which is usually a serif font you did not plan for.
- Writing `line-height: 24px`. It looks right until the font size changes, and then the lines overlap or drift apart. A number without a unit scales with the text.
- Loading a web font file for every weight and style you might use one day. Each file is a download the visitor waits for. Two or three files is plenty for most sites.

## What's next

- `font-family` takes a stack: the browser uses the first font it has, and the last entry is a generic family.
- Readable text is a matter of three numbers: a font size in `rem`, a unitless `line-height` near 1.5, and a line length between 45 and 75 characters.
- A web font is an extra download named by `@font-face`; `font-display: swap` shows the text while it loads.

Everything so far styled one box at a time. The next lesson steps back and looks at how the browser arranges all the boxes on a page before you give it any layout instructions.

---

The code from this lesson is in this folder: [`book.html`](book.html), [`fonts.css`](fonts.css), [`styles.css`](styles.css).

← [Borders, shadows, and effects](../../3-css/33-borders-shadows-and-effects) · [Contents](../../README.md) · [Display and normal flow](../../3-css/35-display-and-normal-flow) →
