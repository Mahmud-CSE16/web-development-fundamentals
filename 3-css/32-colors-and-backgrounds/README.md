# Colors and backgrounds

Lesson 32 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/32-colors-and-backgrounds)

[![Watch the video: Colors and backgrounds](figures/video.jpg)](https://www.youtube.com/watch?v=gAgac2xw9ww)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=gAgac2xw9ww)** · 15 min · available from 25 January 2027, 12:00 UTC

> In this lesson you'll write colors in hex, rgb, hsl, and oklch, and add gradients and background images.

## What you'll learn

- Set text and background colors with `color` and `background-color`
- Write the same color as a name, a hex code, `rgb()`, `hsl()`, and `oklch()`
- Build a small palette by changing one number of a color
- Paint a gradient or a picture behind an element with `background-image`
- Keep text readable when it sits on top of a picture

## Concept

Color in CSS comes down to two properties. `color` paints the text of an element, and `background-color` paints the box behind it. Both take the same kind of value, a color, and CSS gives you several ways to write one.

| Way to write it | Example                  | You describe                 |
|-----------------|--------------------------|------------------------------|
| Named           | `darkslateblue`          | A word from a fixed list     |
| Hex             | `#483d8b`                | Red, green, blue in base 16  |
| `rgb()`         | `rgb(72 61 139)`         | Red, green, blue, 0 to 255   |
| `hsl()`         | `hsl(248 39% 39%)`       | Hue, saturation, lightness   |
| `oklch()`       | `oklch(0.414 0.125 286)` | Lightness, chroma, hue       |

A screen makes every color by mixing three lights: red, green, and blue. Each light has a strength from 0, which is off, to 255, which is full. All three off is black, all three at full is white, and every other color is some mix.

```mermaid
flowchart LR
  A[Red light] --> D((One pixel))
  B[Green light] --> D
  C[Blue light] --> D
  D --> E([The color you see])
```

*Three lights, each from 0 to 255, mix into one color.*

A hex color is those three strengths written in hexadecimal, a way of counting with sixteen digits: 0 to 9, then a to f. Two hex digits count from `00` to `ff`, which is 0 to 255. So a hex color is a hash sign followed by three pairs: red, green, blue.

| Pair in `#483d8b` | Light | As an ordinary number |
|-------------------|-------|-----------------------|
| `48`              | Red   | 72                    |
| `3d`              | Green | 61                    |
| `8b`              | Blue  | 139                   |

`rgb()` takes the same three numbers in ordinary decimal. It also accepts a fourth value after a slash, called alpha, which says how solid the color is. An alpha of 1 is solid, 0 is invisible, and anything between lets whatever is behind show through.

| Value                     | What you get                    |
|---------------------------|---------------------------------|
| `rgb(72 61 139)`          | Solid                           |
| `rgb(72 61 139 / 0.5)`    | Half see-through                |
| `rgb(72 61 139 / 0)`      | Invisible                       |
| `rgba(72, 61, 139, 0.5)`  | Older spelling of half see-through |

Mixing lights is how a screen thinks, not how people do. `hsl()` describes a color the way you would say it out loud. Hue is a position on the color wheel, in degrees. Saturation is how vivid the color is, and lightness runs from black at 0% to white at 100%.

| Hue in degrees | Color   |
|----------------|---------|
| 0              | Red     |
| 60             | Yellow  |
| 120            | Green   |
| 180            | Cyan    |
| 240            | Blue    |
| 300            | Magenta |

`hsl()` has one flaw: its lightness number does not match what your eyes see. Pure yellow and pure blue at the same 50% look nothing alike in brightness. `oklch()` is a newer way to write a color that fixes this. Equal lightness numbers look equally bright, which makes readable color choices easier.

| Part of `oklch()` | Range          | Meaning                              |
|-------------------|----------------|--------------------------------------|
| Lightness         | 0 to 1         | Black to white, as the eye sees it   |
| Chroma            | 0 to about 0.4 | Gray to vivid                        |
| Hue               | 0 to 360       | An angle on its own wheel, not the `hsl()` one |

A background can be more than a flat color. `background-image` paints a picture over the background color. That picture can be a file loaded with `url()`, or a gradient, a smooth blend between colors that the browser draws itself with `linear-gradient()`. The text always sits on top of both.

```mermaid
flowchart TD
  A[Background color, the bottom layer] --> B[Background image, a gradient or a picture]
  B --> C[Text and content, the top layer]
```

*Three layers, painted from the bottom up.*

## Code

This is a small piece of the Harbor Books home page: a banner with the shop name and tagline, and one line of opening hours. It links a stylesheet that does not exist yet.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Books</title>
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <header class="banner">
      <h1>Harbor Books</h1>
      <p>Independent bookshop by the water.</p>
    </header>
    <p class="note">Open every day, 9 to 6.</p>
  </body>
</html>
```

**What the code does**

- **Lines 1-6**: The usual start of a page, with one link to a stylesheet named styles.css.
- **Lines 8-11**: The banner is a header element with the class banner, holding the shop name and the tagline.
- **Line 12**: Under it, one paragraph with the class note.

With no styles the browser uses its defaults: black text on a white page.

![The page before any color is set.](figures/fig-03.jpg)

*The page before any color is set.*

The first stylesheet sets three colors. The banner gets a hex background and white text, and the note gets a named gray.

```css
/* styles.css */
.banner {
  background-color: #483d8b;
  color: white;
  padding: 24px;
}

.note {
  color: dimgray;
}
```

**What the code does**

- **Lines 1-5**: The banner's box is filled with the hex color 483d8b, its text turns white, and padding keeps the text away from the edges of the fill.
- **Lines 7-9**: The note keeps the white page behind it and only changes its text color, to the named color dimgray.

The same page with three lines of color. The fill covers the banner's padding, and both the heading and the tagline inherited the white text.

![A hex background, white text, and a gray note.](figures/fig-04.jpg)

*A hex background, white text, and a gray note.*

To compare the ways of writing a color, this is a test sheet: nine paragraphs in two groups, and the text of each paragraph is the color value it will be filled with.

```html
<!-- swatches.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Color test sheet</title>
    <link rel="stylesheet" href="swatches.css">
  </head>
  <body>
    <div id="same">
      <p class="named">darkslateblue</p>
      <p class="hex">#483d8b</p>
      <p class="rgb">rgb(72 61 139)</p>
      <p class="hsl">hsl(248 39% 39%)</p>
      <p class="oklch">oklch(0.414 0.125 286)</p>
    </div>
    <div id="bright">
      <p class="hsl-yellow">hsl(60 100% 50%)</p>
      <p class="hsl-blue">hsl(240 100% 50%)</p>
      <p class="ok-yellow">oklch(0.75 0.12 100)</p>
      <p class="ok-blue">oklch(0.75 0.12 265)</p>
    </div>
  </body>
</html>
```

**What the code does**

- **Lines 1-6**: A second page with its own stylesheet, swatches.css.
- **Lines 8-14**: The first group holds five paragraphs, one for each way of writing dark slate blue.
- **Lines 15-20**: The second group holds a yellow and a blue written with hsl, then a yellow and a blue written with oklch.

Each paragraph in the first group gets its own spelling as a background. The margins are removed so the five bands touch.

```css
/* swatches.css */
div {
  margin-bottom: 40px;
}

p {
  margin: 0;
  padding: 12px 20px;
  height: 26px;
  color: white;
  font-size: 22px;
}

.named { background-color: darkslateblue; }
.hex { background-color: #483d8b; }
.rgb { background-color: rgb(72 61 139); }
.hsl { background-color: hsl(248 39% 39%); }
.oklch { background-color: oklch(0.414 0.125 286); }
```

**What the code does**

- **Lines 1-3**: A gap under each group keeps the two groups apart.
- **Lines 5-11**: Every paragraph loses its margin, so neighbors touch, and gets a fixed height and white text at a readable size.
- **Lines 13-15**: The name, the hex code and the rgb value are exactly the same color, written three ways.
- **Lines 16-17**: The hsl and oklch values are rounded to short numbers, so they land within one step of it.

Five bands, five spellings, and no visible line between them. The browser turned every one into the same mix of red, green, and blue.

![Five ways to write one color.](figures/fig-05.jpg)

*Five ways to write one color.*

Here is what `hsl()` is good for. Keep the hue and saturation, change only the lightness, and you get a matching set: a very light page, a medium banner, a dark note.

```css
/* styles.css */
body {
  background-color: hsl(248 39% 96%);
}

.banner {
  background-color: hsl(248 39% 39%);
  color: white;
  padding: 24px;
}

.note {
  color: hsl(248 39% 25%);
}
```

**What the code does**

- **Lines 1-3**: The page background uses hue 248 at 96 percent lightness, almost white with a hint of the brand color.
- **Lines 5-9**: The banner uses the same hue and saturation at 39 percent, the brand color itself.
- **Lines 11-13**: The note's text goes down to 25 percent, a dark version that is easy to read on the pale page.

Three colors from one hue. Nothing here was picked by eye; only the last number changed.

![A palette built from one hue and three lightness values.](figures/fig-06.jpg)

*A palette built from one hue and three lightness values.*

Now the flaw. The second group of the test sheet gets a yellow and a blue with the same `hsl()` lightness, then a yellow and a blue with the same `oklch()` lightness, all with black text.

```css
/* swatches.css */
div {
  margin-bottom: 40px;
}

p {
  margin: 0;
  padding: 12px 20px;
  height: 26px;
  color: black;
  font-size: 22px;
}

.hsl-yellow { background-color: hsl(60 100% 50%); }
.hsl-blue { background-color: hsl(240 100% 50%); }
.ok-yellow { background-color: oklch(0.75 0.12 100); }
.ok-blue { background-color: oklch(0.75 0.12 265); }
```

**What the code does**

- **Lines 1-11**: The same two rules as before, with black text this time.
- **Lines 13-14**: Two hsl colors that differ only in hue, 60 for yellow and 240 for blue. Saturation and lightness are identical.
- **Lines 15-16**: Two oklch colors that differ only in hue. Lightness is 0.75 for both.

The top two bands share an `hsl()` lightness of 50%, yet the black text is clear on yellow and hard to read on blue. The bottom two share an `oklch()` lightness and are equally easy to read.

![Same lightness number, hsl above and oklch below.](figures/fig-07.jpg)

*Same lightness number, hsl above and oklch below.*

Back to the banner. A gradient is a background image the browser draws. This one blends from the brand color on the left to a sea green on the right.

```css
/* styles.css */
.banner {
  background-color: #483d8b;
  background-image: linear-gradient(to right, #483d8b, #2a9d8f);
  color: white;
  padding: 24px;
}

.note {
  color: dimgray;
}
```

**What the code does**

- **Line 2**: The flat color stays as the bottom layer, a fallback if the image cannot be drawn.
- **Line 3**: The gradient takes a direction, to right, and then the colors to blend through, in order.
- **Lines 4-5**: Text color and padding are unchanged.

The banner now fades from dark slate blue to green, and the white text stays readable across the whole width.

![A linear gradient from left to right.](figures/fig-08.jpg)

*A linear gradient from left to right.*

A photo works the same way, with `url()` pointing at the file. `background-size: cover` scales the picture until it fills the box, and `background-position` chooses which part stays visible when the rest is cropped.

```css
/* styles.css */
.banner {
  background-color: #483d8b;
  background-image: url("images/shop-front.jpg");
  background-size: cover;
  background-position: bottom;
  color: white;
  padding: 24px;
}

.note {
  color: dimgray;
}
```

**What the code does**

- **Line 3**: The path inside url is relative to the stylesheet, the same way a link's path is relative to its page.
- **Line 4**: Cover scales the picture, keeping its shape, until no part of the box is left empty.
- **Line 5**: The picture is wider and taller than the banner, so some of it is cut off. Bottom keeps the lower part, the shop window and the bicycles.

The picture fills the banner, but white text on the bright sunset and the busy shop window is hard to read. The colors of a photo change from pixel to pixel, so no single text color is safe.

![A photo behind white text, hard to read.](figures/fig-09.jpg)

*A photo behind white text, hard to read.*

The fix is a second background image on top of the photo: a gradient from a see-through black to the same see-through black. Background images are listed with commas, and the first one is the top layer.

```css
/* styles.css */
.banner {
  background-color: #483d8b;
  background-image:
    linear-gradient(rgb(0 0 0 / 0.6), rgb(0 0 0 / 0.6)),
    url("images/shop-front.jpg");
  background-size: cover;
  background-position: bottom;
  color: white;
  padding: 24px;
}

.note {
  color: dimgray;
}
```

**What the code does**

- **Lines 3-5**: Two images, separated by a comma. The gradient comes first, so it is painted over the photo.
- **Line 4**: Both ends of the gradient are black with an alpha of 0.6, so it is an even dark sheet that lets 40 percent of the photo through.
- **Lines 6-7**: Size and position apply to both layers.

The photo is still there, darkened evenly, and the white text now has a dark surface under every letter.

![The same photo under a see-through dark layer.](figures/fig-10.jpg)

*The same photo under a see-through dark layer.*

## Try it yourself

Take the palette stylesheet and change the hue from 248 to another number in all three rules, for example 160 or 20. Then make a second banner color that is the same hue at 55% lightness. Check that the white text is still easy to read on it.

## Common mistakes

- Setting a text color without checking it against its background. Light gray on white looks elegant and is unreadable for many people. Keep a large difference in lightness between text and what is behind it.
- Putting text straight onto a photo. Some part of the picture will always be close to the text color. Add a see-through dark or light layer between them.
- Leaving out `background-size`. A background picture is drawn at its own size and repeated to fill the box, so a large photo shows only its top-left corner and a small one becomes tiles.

## What's next

- `color` paints text and `background-color` paints the box; a name, hex, `rgb()`, `hsl()`, and `oklch()` are different spellings of the same kind of value.
- `hsl()` and `oklch()` let you build a palette by changing one number, and only `oklch()` keeps equal lightness looking equally bright.
- `background-image` layers gradients and pictures over the background color, and text on a picture needs a see-through layer under it.

The banner has color now, but it is still a flat rectangle with sharp corners. The next lesson shapes the box itself: borders, rounded corners, shadows, and a few effects that make an element stand out from the page.

---

The code from this lesson is in this folder: [`index.html`](index.html), [`styles.css`](styles.css), [`swatches.css`](swatches.css), [`swatches.html`](swatches.html).

← [Units and sizing](../../3-css/31-units-and-sizing) · [Contents](../../README.md) · [Borders, shadows, and effects](../../3-css/33-borders-shadows-and-effects) →
