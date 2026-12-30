# The box model

Lesson 30 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/30-box-model)

[![Watch the video: The box model](figures/video.jpg)](https://www.youtube.com/watch?v=nYJ7t39Nnzc)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=nYJ7t39Nnzc)** · 14 min · available from 24 January 2027, 12:00 UTC

> In this lesson you'll see every element as a box with content, padding, border, and margin, and control its size with box-sizing.

## What you'll learn

- Name the four layers of an element's box: content, padding, border, and margin
- Add space inside a box with padding and outside it with margin
- Work out how wide a box really is on screen
- Make `width` mean the whole box with `box-sizing: border-box`
- Predict the gap between two stacked boxes when their margins collapse

## Concept

The browser draws every element as a rectangle, even text and round images. That rectangle has four layers, and the `box model` is the name for how they fit together. From the inside out: the content, the padding, the border, and the margin.

```mermaid
flowchart LR
  A([Content]) --> B[Padding]
  B --> C[Border]
  C --> D[Margin]
```

*The four layers of a box, from the inside out.*

A framed picture on a wall has the same four parts. The picture is the content. The white card around it is the padding. The frame is the border. The bare wall you leave before the next frame is the margin.

| Layer   | What it is                         | On the wall              |
|---------|------------------------------------|--------------------------|
| Content | The text or image itself           | The picture              |
| Padding | Space between content and border   | The white card around it |
| Border  | A line around the padding          | The frame                |
| Margin  | Space between this box and others  | Bare wall between frames |

Padding and margin are both empty space, and beginners mix them up. The difference is which side of the border they are on. Padding is inside, so the element's background color fills it. Margin is outside, so it is always see-through.

| Question                       | Padding | Margin |
|--------------------------------|---------|--------|
| Which side of the border?      | Inside  | Outside |
| Shows the background color?    | Yes     | No     |
| Pushes other elements away?    | No      | Yes    |

All three spacing properties are written the same way. One value sets all four sides. Two values set top and bottom, then left and right. Four values go clockwise from the top. Each side also has its own property, such as `padding-left` or `margin-top`.

| Written                       | Means                                  |
|-------------------------------|----------------------------------------|
| `padding: 20px`               | 20 on every side                       |
| `padding: 10px 20px`          | 10 top and bottom, 20 left and right   |
| `padding: 10px 20px 30px 40px` | Top, right, bottom, left              |
| `margin-top: 30px`            | Only the top side                      |

A border needs three things: a thickness, a line style, and a color. They are usually written together in the one property `border`. The style is the part people forget, and without a style there is no line at all.

| Part      | Example         | Other choices            |
|-----------|-----------------|--------------------------|
| Thickness | `5px`           | Any length               |
| Style     | `solid`         | `dashed`, `dotted`       |
| Color     | `darkslateblue` | Any color                |

Here is the surprise in the box model. By default, `width` sets the width of the content only. Padding and border are added on top, so a box you asked to be 300 pixels wide takes up more room than that. Setting `box-sizing` to `border-box` changes the meaning of `width` to the whole visible box, and the content shrinks to make room.

![With 20 pixels of padding and a 5 pixel border on each side, the default box is 350 wide.](figures/fig-02.jpg)

*With 20 pixels of padding and a 5 pixel border on each side, the default box is 350 wide.*

Margins can also do one layout job on their own. When a box has a `width` and its left and right margins are set to `auto`, the browser splits the leftover space equally between the two sides. That centers the box in its parent.

```mermaid
flowchart LR
  A[Left margin: auto] --- B([The box, 300 px wide])
  B --- C[Right margin: auto]
```

*Equal leftover space on both sides centers the box.*

One rule about margins catches everyone. When two boxes are stacked, the bottom margin of the first and the top margin of the second do not add up. They overlap, and the gap is the larger of the two. This is called `margin collapse`. Think of two people who each want some personal space: standing at the larger distance satisfies both.

| First box, bottom margin | Second box, top margin | Gap between them |
|--------------------------|------------------------|------------------|
| 40                       | 0                      | 40               |
| 40                       | 20                     | 40               |
| 40                       | 60                     | 60               |

## Code

The demo page is two plain boxes, each a `div` with the class `card`. A `div` has no default spacing, so everything you see comes from the stylesheet.

```html
<!-- box.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Box model</title>
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <div class="card">Dune</div>
    <div class="card">Frankenstein</div>
  </body>
</html>
```

**What the code does**

- **Line 6**: The stylesheet, attached as usual.
- **Lines 9-10**: Two boxes with one word of content each. Same class, so they will always be styled alike.

First, only a background and a width, so the content box becomes visible.

```css
/* styles.css */
.card {
  background-color: lavender;
  font-size: 24px;
  width: 300px;
}
```

**What the code does**

- **Lines 1-2**: A background color makes the box visible. Without one you would see only the text.
- **Lines 3-4**: Larger text, and a width of 300 pixels for the content.

The tinted area is exactly the content. The text touches its edges, and the two boxes touch each other, because there is no padding and no margin yet.

![Content only. Nothing separates the text from the edge.](figures/fig-04.jpg)

*Content only. Nothing separates the text from the edge.*

Add padding. One value, so it applies to all four sides.

```css
/* styles.css */
.card {
  background-color: lavender;
  font-size: 24px;
  width: 300px;
  padding: 20px;
}
```

**What the code does**

- **Lines 1-4**: The same three declarations as before.
- **Line 5**: Twenty pixels of space between the content and the edge of the box, on every side.

The words now have room around them, and the lavender fills that room, because padding is inside the box. The boxes still touch each other, and each one got bigger.

![Padding adds space inside the box.](figures/fig-05.jpg)

*Padding adds space inside the box.*

Now the two outer layers: a border around the padding, and a margin outside the border.

```css
/* styles.css */
.card {
  background-color: lavender;
  font-size: 24px;
  width: 300px;
  padding: 20px;
  border: 5px solid darkslateblue;
  margin: 30px;
}
```

**What the code does**

- **Lines 1-5**: Content and padding, unchanged.
- **Line 6**: The border: 5 pixels thick, a solid line, dark slate blue.
- **Line 7**: Thirty pixels of margin on every side, outside the border.

Each box has its frame, and the margin pushed the boxes away from the window edge and from each other. The margin has no color of its own; the white page shows through it.

![Border around the padding, margin outside the border.](figures/fig-06.jpg)

*Border around the padding, margin outside the border.*

How wide is that box? This page measures it. A yellow bar that is exactly 300 pixels wide sits above a card that also asks for a width of 300 pixels.

```html
<!-- sizes.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Box sizes</title>
    <link rel="stylesheet" href="sizes.css">
  </head>
  <body>
    <div class="ruler">300 pixels</div>
    <div class="card">width: 300px</div>
  </body>
</html>
```

**What the code does**

- **Line 9**: The ruler: a box with no padding and no border, so its width is plain.
- **Line 10**: The card under test.

Both boxes get the same `width`. Only the card has padding and a border.

```css
/* sizes.css */
.ruler {
  width: 300px;
  background-color: gold;
  font-size: 24px;
}

.card {
  width: 300px;
  padding: 20px;
  border: 5px solid darkslateblue;
  background-color: lavender;
  font-size: 24px;
}
```

**What the code does**

- **Lines 1-5**: The ruler is 300 pixels of content and nothing else.
- **Lines 7-13**: The card: 300 pixels of content, plus 20 of padding and 5 of border on each side.

The card sticks out past the ruler on the right. It is 350 pixels wide: 300 for the content, 40 for the two paddings, 10 for the two borders.

![In the default box, width counts the content only.](figures/fig-07.jpg)

*In the default box, width counts the content only.*

The fix is one rule at the top of the stylesheet. The universal selector applies it to every element on the page.

```css
/* sizes.css */
* {
  box-sizing: border-box;
}

.ruler {
  width: 300px;
  background-color: gold;
  font-size: 24px;
}

.card {
  width: 300px;
  padding: 20px;
  border: 5px solid darkslateblue;
  background-color: lavender;
  font-size: 24px;
}
```

**What the code does**

- **Lines 1-3**: For every element, width now means the whole box out to the border's edge.
- **Lines 5-15**: The ruler and the card are exactly as they were.

Now the card lines up with the ruler. It is 300 pixels from border to border, and the content inside shrank to 250 to make room for the padding and the border.

![With border-box, the width you write is the width you get.](figures/fig-08.jpg)

*With border-box, the width you write is the width you get.*

Next, margin collapse. This page has two pairs of boxes. In the first pair only the upper box has a margin. In the second pair the lower box has one too.

```html
<!-- collapse.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Margin collapse</title>
    <link rel="stylesheet" href="collapse.css">
  </head>
  <body>
    <div class="pair">
      <div class="box bottom-40">margin-bottom: 40px</div>
      <div class="box">no margin</div>
    </div>
    <div class="pair">
      <div class="box bottom-40">margin-bottom: 40px</div>
      <div class="box top-20">margin-top: 20px</div>
    </div>
  </body>
</html>
```

**What the code does**

- **Lines 9-12**: The first pair. The upper box has a bottom margin of 40, the lower box has none.
- **Lines 13-16**: The second pair. The same upper box, and a lower box with a top margin of 20.

The stylesheet gives each pair a yellow background, so the gap between its two boxes shows up as a yellow stripe.

```css
/* collapse.css */
.pair {
  background-color: gold;
  padding: 10px;
  margin-bottom: 20px;
}

.box {
  background-color: lavender;
  font-size: 22px;
  padding: 8px;
}

.bottom-40 {
  margin-bottom: 40px;
}

.top-20 {
  margin-top: 20px;
}
```

**What the code does**

- **Lines 1-5**: Each pair is a yellow box with a little padding, and a margin to keep the pairs apart.
- **Lines 7-11**: The small lavender boxes.
- **Lines 13-19**: The two margins being tested, each in a class named after what it does.

The yellow stripe is the same height in both pairs: 40 pixels. In the second pair the margins are 40 and 20, and the gap is the larger one, not 60.

![Stacked margins overlap. The larger one sets the gap.](figures/fig-09.jpg)

*Stacked margins overlap. The larger one sets the gap.*

Last, centering with `auto` margins, back on the first page. The margin now has two values: 20 pixels for top and bottom, and `auto` for left and right.

```css
/* styles.css */
* {
  box-sizing: border-box;
}

.card {
  background-color: lavender;
  font-size: 24px;
  width: 300px;
  padding: 20px;
  border: 5px solid darkslateblue;
  margin: 20px auto;
}
```

**What the code does**

- **Lines 1-3**: The border-box rule, where it belongs: first in the file.
- **Lines 5-10**: The card as before.
- **Line 11**: Top and bottom margins of 20. Left and right are auto, so the browser shares the leftover width between them.

Both boxes sit in the middle of the window, with equal space on the left and the right. The gap between them is 20 pixels, since their two margins collapsed into one.

![A width plus auto side margins centers a box.](figures/fig-10.jpg)

*A width plus auto side margins centers a box.*

## Try it yourself

Build one card with a `width` of 240 pixels, 16 pixels of padding, and a 2 pixel border. Without `box-sizing`, work out on paper how wide it is on screen, then put a 240 pixel ruler above it to check. Add the `border-box` rule and work out how wide the content area has become.

## Common mistakes

- Using margin when you mean padding, or the other way around. If the space should have the element's background color, or should be part of what a visitor clicks, it is padding. If it should separate the element from its neighbors, it is margin.
- Leaving out the border style. `border: 5px darkslateblue` draws nothing, because the default style is none. A border always needs thickness, style, and color.
- Adding the two margins of stacked boxes and expecting the sum. Vertical margins overlap, so 40 and 20 give 40. If you need a guaranteed gap, put the margin on one side only, always the same side.

## What's next

- Every element is a box with four layers: content, padding, border, and margin.
- Put `box-sizing: border-box` on every element, so `width` means the whole visible box.
- Margins between stacked boxes collapse to the larger one, and `auto` side margins center a box that has a width.

Every size in this lesson was written in pixels. Pixels are only one of several units in CSS, and most of the others stretch with the text or the window. The next lesson compares them and shows when each one fits.

---

The code from this lesson is in this folder: [`box.html`](box.html), [`collapse.css`](collapse.css), [`collapse.html`](collapse.html), [`sizes.css`](sizes.css), [`sizes.html`](sizes.html), [`styles.css`](styles.css).

← [The cascade, specificity, and inheritance](../../3-css/29-cascade-specificity-inheritance) · [Contents](../../README.md) · [Units and sizing](../../3-css/31-units-and-sizing) →
