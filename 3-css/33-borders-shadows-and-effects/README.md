# Borders, shadows, and effects

Lesson 33 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/33-borders-shadows-and-effects)

[![Watch the video: Borders, shadows, and effects](figures/video.jpg)](https://www.youtube.com/watch?v=CsTNBbDWCC8)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=CsTNBbDWCC8)** · 13 min · available from 26 January 2027, 00:00 UTC

> In this lesson you'll round corners, draw borders and outlines, add shadows, and use opacity and filters without hurting readability.

## What you'll learn

- Draw a border on all sides of a box or on one side only
- Round corners with `border-radius`, from a soft corner to a full circle
- Tell an outline from a border and know why the focus outline must stay
- Lift a box off the page with `box-shadow`
- Use `opacity` and `filter` without making text hard to read

## Concept

A border is a line drawn around a box, between its padding and its margin. The `border` property takes three values in one line: how thick, what kind of line, and what color. Leave out the kind of line and nothing is drawn, because the default style is `none`.

| Part  | In `border: 2px solid #483d8b` | Other choices                 |
|-------|--------------------------------|-------------------------------|
| Width | `2px`                          | Any length                    |
| Style | `solid`                        | `dashed`, `dotted`, `double`  |
| Color | `#483d8b`                      | Any color value               |

A border does not have to go all the way around. Each side has its own property, and each one takes the same three values. A thick line on one side is a common way to mark a card or a quote.

| Property        | Draws the line on |
|-----------------|-------------------|
| `border`        | All four sides    |
| `border-top`    | The top           |
| `border-right`  | The right         |
| `border-bottom` | The bottom        |
| `border-left`   | The left          |

`border-radius` rounds the corners of a box. The value is the radius of the circle that the corner is cut to, so a larger number gives a rounder corner. It rounds the background and the border together, and it works even when there is no border at all.

| Value   | Result                                   |
|---------|------------------------------------------|
| `4px`   | Corners barely softened                  |
| `12px`  | Clearly rounded, a typical card          |
| `50%`   | A circle, if the box is square           |
| `999px` | A pill: the short sides become half circles |

An `outline` looks like a border but is drawn outside it and takes up no space, so adding one never moves anything on the page. A shadow behaves the same way. The browser uses an outline to show which link or button the keyboard is on, which is why you must not remove it.

```mermaid
flowchart LR
  A[Content] --> B[Padding]
  B --> C[Border]
  C --> D[Outline]
  D --> E[Shadow]
```

*From the inside out. Outline and shadow take up no space.*

`box-shadow` paints a shadow in the shape of the box. It takes two offsets that move the shadow right and down, a blur that softens its edge, and a color. A shadow tells the eye that the box sits above the page, so a soft, faint one reads as natural.

| Value                | In `0 8px 24px rgb(0 0 0 / 0.15)` | What it does            |
|----------------------|-----------------------------------|-------------------------|
| Offset across        | `0`                               | No shift left or right  |
| Offset down          | `8px`                             | Shadow falls below      |
| Blur                 | `24px`                            | Soft, wide edge         |
| Color                | `rgb(0 0 0 / 0.15)`               | Black, mostly see-through |

Two properties change how a finished element is displayed. `opacity` makes the whole element see-through, including its text and everything inside it. `filter` runs the element through an effect, the way a photo app does.

| Declaration            | Effect                               |
|------------------------|--------------------------------------|
| `opacity: 0.5`         | Everything in the element half faded |
| `filter: grayscale(1)` | All color removed                    |
| `filter: blur(4px)`    | Blurred, like frosted glass          |
| `filter: brightness(0.7)` | Darkened                          |

## Code

This is a profile card for the portfolio: a portrait, a name, a role, and a link. The image is square, 120 pixels each way.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Alex Morgan</title>
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <section class="card">
      <img src="images/alex.jpg" alt="Portrait of Alex Morgan" width="120" height="120">
      <h1>Alex Morgan</h1>
      <p>Junior web developer</p>
      <a class="button" href="#contact">Contact me</a>
    </section>
  </body>
</html>
```

**What the code does**

- **Lines 1-6**: A page that links one stylesheet.
- **Line 8**: The card is a section with the class card.
- **Line 9**: A square portrait, with its size given in the HTML so the page does not jump while the image loads.
- **Lines 10-12**: The name, the role, and a link with the class button.

Without a stylesheet the card is invisible as a card. Its four parts are stacked on a white page with nothing around them.

![The card's content with no styles.](figures/fig-02.jpg)

*The card's content with no styles.*

The first stylesheet gives the card a size, a white fill on a pale page, a thin border on every side, and a thick border on top.

```css
/* styles.css */
body {
  background-color: #f2f1f9;
}

.card {
  width: 250px;
  margin: 24px;
  padding: 24px;
  background-color: white;
  border: 1px solid #c9c5e3;
  border-top: 6px solid #483d8b;
}
```

**What the code does**

- **Lines 1-3**: A pale page color, so the white card can be seen against it.
- **Lines 5-9**: The card gets a fixed width, some space around it, padding inside, and a white background.
- **Line 10**: One declaration draws a thin, solid, pale line on all four sides.
- **Line 11**: The next one replaces the top side only, with a thick dark line. Order matters: the one-side rule comes after the all-sides rule.

The content is now held in a box. The thin line marks its edge, and the thick top line gives it a color accent.

![A thin border all around and a thick one on top.](figures/fig-03.jpg)

*A thin border all around and a thick one on top.*

Next come the corners. The card gets a small radius, the portrait gets 50%, and the link gets a background, padding, and a radius far larger than it needs.

```css
/* styles.css */
body {
  background-color: #f2f1f9;
}

.card {
  width: 250px;
  margin: 24px;
  padding: 24px;
  background-color: white;
  border: 1px solid #c9c5e3;
  border-radius: 12px;
}

.card img {
  border-radius: 50%;
}

.button {
  padding: 8px 16px;
  background-color: #483d8b;
  color: white;
  border-radius: 999px;
}
```

**What the code does**

- **Lines 5-12**: The card keeps its thin border, loses the thick top, and gets corners with a radius of 12 pixels.
- **Lines 14-16**: The portrait is square, so a radius of 50 percent turns it into a circle. The image file itself is not changed.
- **Lines 18-23**: The link gets a dark fill, white text, and padding. A radius of 999 pixels is more than half its height, so the browser rounds the ends completely.

Three radii, three shapes: a rounded card, a round portrait, and a pill-shaped link.

![Rounded card, circular portrait, pill link.](figures/fig-04.jpg)

*Rounded card, circular portrait, pill link.*

Now the border is swapped for a shadow. Only the card's rule changes: the `border` line goes, and a `box-shadow` line takes its place.

```css
/* styles.css */
body {
  background-color: #f2f1f9;
}

.card {
  width: 250px;
  margin: 24px;
  padding: 24px;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.15);
}

.card img {
  border-radius: 50%;
}

.button {
  padding: 8px 16px;
  background-color: #483d8b;
  color: white;
  border-radius: 999px;
}
```

**What the code does**

- **Line 10**: The radius stays, and the shadow follows it: a rounded box casts a rounded shadow.
- **Line 11**: No shift sideways, 8 pixels down, a 24 pixel blur, and black at 15 percent strength.
- **Lines 13-22**: The portrait and the link are unchanged.

The card has no line around it anymore, yet its edge is clear. It appears to float above the page, with a soft shadow that is strongest under it.

![A soft shadow in place of the border.](figures/fig-05.jpg)

*A soft shadow in place of the border.*

An outline is added to the portrait, with `outline-offset` to leave a gap. The screenshot is taken after pressing the Tab key once, which moves the keyboard to the link.

```css
/* styles.css */
body {
  background-color: #f2f1f9;
}

.card {
  width: 250px;
  margin: 24px;
  padding: 24px;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.15);
}

.card img {
  border-radius: 50%;
  outline: 3px solid #483d8b;
  outline-offset: 4px;
}

.button {
  padding: 8px 16px;
  background-color: #483d8b;
  color: white;
  border-radius: 999px;
}
```

**What the code does**

- **Lines 14-18**: The portrait gets an outline with the same three values a border takes, and an offset that pushes it 4 pixels away from the image.
- **Lines 20-25**: Nothing is added to the link. Any ring you see around it comes from the browser.

The portrait has a ring with a gap, and nothing below it moved. The second ring, around the link, is the browser's own focus outline, drawn because the keyboard is on that link.

![An outline on the portrait, and the browser's focus outline on the link.](figures/fig-06.jpg)

*An outline on the portrait, and the browser's focus outline on the link.*

Last, the two effects. The portrait goes through a grayscale filter, and every paragraph in the card is set to half opacity.

```css
/* styles.css */
body {
  background-color: #f2f1f9;
}

.card {
  width: 250px;
  margin: 24px;
  padding: 24px;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.15);
}

.card img {
  border-radius: 50%;
  filter: grayscale(1);
}

.card p {
  opacity: 0.5;
}

.button {
  padding: 8px 16px;
  background-color: #483d8b;
  color: white;
  border-radius: 999px;
}
```

**What the code does**

- **Lines 14-17**: The outline is gone, and a filter removes all color from the portrait. A value of 1 means fully gray, 0 means untouched.
- **Lines 19-21**: The role paragraph becomes half see-through, so the white card shows through its black text.

The portrait is gray, which is harmless. The role text turned from black to a pale gray, and that is the cost of `opacity` on text: it lowers the contrast of every letter.

![A grayscale portrait and a paragraph at half opacity.](figures/fig-07.jpg)

*A grayscale portrait and a paragraph at half opacity.*

## Try it yourself

Start from the shadow version of the stylesheet. Change the shadow to `8px 8px 0 black` and look at what the missing blur does. Then find values that make the card look as if it floats a little higher than before, and decide which of the three shadows you would put on a real page.

## Common mistakes

- Writing `border: 2px #483d8b` and seeing nothing. The style is missing, and the default style is `none`. A border needs all three: width, style, color.
- Removing the focus outline with `outline: none` because it looks untidy. People who use the keyboard then cannot see where they are on the page. Restyle it if you must, never remove it.
- Fading text with `opacity` to make it look subtle. The contrast drops and the text becomes hard to read. Pick a text color that is still dark enough instead.

## What's next

- `border` needs a width, a style, and a color; `border-radius` rounds the box, and 50% on a square makes a circle.
- An outline and a shadow are drawn outside the box and take up no space; the focus outline is there for keyboard users.
- `opacity` and `filter` affect the whole element, text included, so keep them away from anything that has to be read.

The box is dressed. What is inside most boxes is text, and text has its own set of properties. The next lesson is about type: choosing fonts, sizes, and spacing that make a page comfortable to read.

---

The code from this lesson is in this folder: [`index.html`](index.html), [`styles.css`](styles.css).

← [Colors and backgrounds](../../3-css/32-colors-and-backgrounds) · [Contents](../../README.md) · [Typography and web fonts](../../3-css/34-typography-and-web-fonts) →
