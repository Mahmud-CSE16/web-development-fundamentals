# Units and sizing

Lesson 31 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/31-units-and-sizing)

[![Watch the video: Units and sizing](figures/video.jpg)](https://www.youtube.com/watch?v=oeVs4ebCuek)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=oeVs4ebCuek)** · 15 min · available from 25 January 2027, 00:00 UTC

> In this lesson you'll choose between px, rem, em, percent, and viewport units, set limits with clamp, and handle content that overflows its box.

## What you'll learn

- Choose between `px`, `rem`, `em`, percent, and viewport units for a given job
- Size text in `rem` so it respects the reader's own font setting
- Let a box flex with the window while `max-width` keeps it within limits
- Write a size that scales between a floor and a ceiling with `clamp`
- Decide what happens to content that does not fit its box with `overflow`

## Concept

Every length in CSS is a number with a unit, and the unit decides what the number is measured against. A pixel, `px`, is a fixed size. The other units are relative: they are a share of something else, so they change when that something changes.

| Unit        | Measured against                 | Good for                   |
|-------------|----------------------------------|----------------------------|
| `px`        | Nothing, it is fixed             | Borders and fine details   |
| `rem`       | The font size of the page's root | Text sizes and spacing     |
| `em`        | The font size of this element    | Padding that follows the text |
| `%`         | The parent's size                | Widths                     |
| `vw`, `vh`  | The browser window               | Full-screen sections       |

The `rem` is the unit to learn first. One rem is the font size of the root of the page, the `html` element, and browsers set that to 16 pixels unless the reader has chosen something else. A reader who needs larger text can raise it in the browser's settings, and sizes written in rem grow with it. Sizes written in pixels do not.

![Multiply by 16. This holds while the root font size is the default.](figures/fig-01.jpg)

*Multiply by 16. This holds while the root font size is the default.*

The `em` is measured against the font size of the element it is used on. That makes it handy for padding that should grow with a button's text. Used for `font-size` it means "times my parent's size", and inside nested elements that multiplies again at every level. A rem never compounds, because every element measures against the same root.

![An em multiplies at each level. A rem stays where it is.](figures/fig-02.jpg)

*An em multiplies at each level. A rem stays where it is.*

A percentage is a share of the parent, so a width of 50 percent is half of whatever box the element sits in. Viewport units skip the parent and measure the browser window itself, which is called the `viewport`. One `vw` is one percent of the window's width and one `vh` is one percent of its height.

| Written         | Means                                            |
|-----------------|--------------------------------------------------|
| `width: 50%`    | Half the width of the parent                     |
| `width: 50vw`   | Half the width of the window                     |
| `height: 100vh` | The full height of the window                    |
| `height: 100dvh` | The height left over when a phone's toolbars show |

Relative sizes need limits, or a line of text stretches right across a wide monitor. Three properties set them. They do not fix a size; they fence it in, like a speed limit that lets you drive at any speed below it.

| Property     | Says                          | Typical use                 |
|--------------|-------------------------------|-----------------------------|
| `max-width`  | Never wider than this         | A readable column of text   |
| `min-width`  | Never narrower than this      | A button that must fit its label |
| `min-height` | At least this tall, can grow  | A banner with a little text |

The function `clamp` puts a floor, a preferred value, and a ceiling in one declaration. The preferred value is usually a viewport unit, so the size follows the window, and the other two stop it from becoming unreadably small or absurdly large. A thermostat does the same job for a room.

```mermaid
flowchart TD
  A{Is the preferred value below the minimum?} -- yes --> B([Use the minimum])
  A -- no --> C{Is it above the maximum?}
  C -- yes --> D([Use the maximum])
  C -- no --> E([Use the preferred value])
```

*How clamp picks one of its three values.*

When you fix a box's height and its content needs more room, the content does not disappear and the box does not grow. The extra content spills out of the box. This is `overflow`, and the property of the same name decides what happens to the part that does not fit.

| Value     | What happens to the extra content        |
|-----------|------------------------------------------|
| `visible` | Spills out over whatever is next. The default |
| `hidden`  | Cut off at the edge of the box           |
| `auto`    | The box scrolls, but only if it needs to |

## Code

Begin with text sizes. This page has two paragraphs. One is sized in pixels and the other in rem, and both come to the same size at first.

```html
<!-- type.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Text sizes</title>
    <link rel="stylesheet" href="type.css">
  </head>
  <body>
    <p class="fixed">24px, set in pixels</p>
    <p class="scaled">1.5rem, set in rem</p>
  </body>
</html>
```

**What the code does**

- **Line 9**: The first paragraph will be sized with a fixed unit.
- **Line 10**: The second will be sized with a relative one.

The two rules ask for the same size in two different ways, since 1.5 times the default 16 pixels is 24.

```css
/* type.css */
.fixed {
  font-size: 24px;
}

.scaled {
  font-size: 1.5rem;
}
```

**What the code does**

- **Lines 1-3**: Twenty-four pixels, whatever happens elsewhere.
- **Lines 5-7**: One and a half times the root font size.

With the browser's default settings the two lines are the same height. So far the unit seems to make no difference.

![At the default root size, 1.5rem and 24px are equal.](figures/fig-04.jpg)

*At the default root size, 1.5rem and 24px are equal.*

Now imitate a reader who has raised their browser's font size from 16 to 24. A rule on `html` stands in for that setting here; on a real site you leave the root size alone.

```css
/* type.css */
html {
  font-size: 24px;
}

.fixed {
  font-size: 24px;
}

.scaled {
  font-size: 1.5rem;
}
```

**What the code does**

- **Lines 1-3**: The root font size is now 24 pixels, as if the reader had asked for larger text.
- **Lines 5-11**: The two rules from before, unchanged.

The rem line grew to 36 pixels, one and a half times the new root. The pixel line stayed at 24 and ignored the reader's choice.

![A larger root size. Only the rem line follows it.](figures/fig-05.jpg)

*A larger root size. Only the rem line follows it.*

Next, the way em compounds. This page has the same three-level list twice, once in a `div` with the class `with-em` and once in a `div` with the class `with-rem`.

```html
<!-- nest.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Nested sizes</title>
    <link rel="stylesheet" href="nest.css">
  </head>
  <body>
    <div class="with-em">
      <ul><li>Books<ul><li>Fiction<ul><li>Dune</li></ul></li></ul></li></ul>
    </div>
    <div class="with-rem">
      <ul><li>Books<ul><li>Fiction<ul><li>Dune</li></ul></li></ul></li></ul>
    </div>
  </body>
</html>
```

**What the code does**

- **Lines 9-11**: A list inside a list item inside a list: Books, then Fiction inside it, then Dune inside that.
- **Lines 12-14**: Exactly the same lists again, in a second wrapper.

Each wrapper gets one rule, with the same number in it. Only the unit differs.

```css
/* nest.css */
.with-em li {
  font-size: 1.25em;
}

.with-rem li {
  font-size: 1.25rem;
}
```

**What the code does**

- **Lines 1-3**: Every list item in the first wrapper is 1.25 times the size of its parent.
- **Lines 5-7**: Every list item in the second wrapper is 1.25 times the size of the root.

In the first list each level is larger than the one before: 20, then 25, then about 31 pixels. In the second list all three levels are 20 pixels.

![The em list grows at every level. The rem list does not.](figures/fig-06.jpg)

*The em list grows at every level. The rem list does not.*

Now widths. A dashed frame takes 80 percent of the window, and inside it are three bars whose widths are written in three different units.

```html
<!-- widths.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Widths</title>
    <link rel="stylesheet" href="widths.css">
  </head>
  <body>
    <div class="frame">
      <div class="bar fixed">300px</div>
      <div class="bar half">50%</div>
      <div class="bar window">50vw</div>
    </div>
  </body>
</html>
```

**What the code does**

- **Line 9**: The frame, which is the parent of all three bars.
- **Lines 10-12**: Three bars. Each one is labeled with the width it will be given.

The stylesheet removes the browser's gap around the page so the numbers are easy to check, then sets the three widths.

```css
/* widths.css */
* {
  box-sizing: border-box;
}

body {
  margin: 0;
}

.frame {
  width: 80%;
  margin: 0 auto;
  border: 3px dashed gray;
}

.bar {
  background-color: lavender;
  border: 3px solid darkslateblue;
  font-size: 32px;
  padding: 8px;
  margin: 10px 0;
}

.fixed {
  width: 300px;
}

.half {
  width: 50%;
}

.window {
  width: 50vw;
}
```

**What the code does**

- **Lines 1-7**: The border-box rule, and no margin on body.
- **Lines 9-13**: The frame is 80 percent of the window and centered with auto margins.
- **Lines 15-21**: What the bars share: color, border, text size, and spacing.
- **Lines 23-25**: The first bar is 300 pixels wide on every screen.
- **Lines 27-29**: The second is half of its parent, the frame.
- **Lines 31-33**: The third is half of the window, and pays no attention to the frame.

The same page in a phone-sized window and a laptop-sized one. The pixel bar is the same size in both, so it nearly fills the phone and looks small on the laptop. The other two scale, and the `vw` bar is always the wider of them.

![One page at two window widths. Fixed, percent, and viewport widths.](figures/fig-07.jpg)

*One page at two window widths. Fixed, percent, and viewport widths.*

Limits next. This page is a column of text with a tagline written twice, so two ways of sizing it can be compared.

```html
<!-- fluid.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Fluid sizes</title>
    <link rel="stylesheet" href="fluid.css">
  </head>
  <body>
    <main class="column">
      <p class="raw">6vw: Harbor Books</p>
      <p class="safe">clamp: Harbor Books</p>
      <p>Independent bookshop by the water. Open every day, 9 to 6.</p>
    </main>
  </body>
</html>
```

**What the code does**

- **Line 9**: The column that holds everything.
- **Lines 10-11**: The same tagline twice, labeled with how each will be sized.
- **Line 12**: An ordinary paragraph.

The column gets a `max-width`. The first tagline is sized with a bare viewport unit, and the second wraps the same unit in `clamp`.

```css
/* fluid.css */
* {
  box-sizing: border-box;
}

.column {
  max-width: 600px;
  margin: 0 auto;
  padding: 16px;
  background-color: lavender;
  font-size: 1.5rem;
}

.raw {
  font-size: 6vw;
}

.safe {
  font-size: clamp(2rem, 6vw, 3rem);
}
```

**What the code does**

- **Lines 5-11**: The column may be any width up to 600 pixels. Below that it fills the window; above that it stops growing and the auto margins center it.
- **Lines 13-15**: Six percent of the window's width, with no limits.
- **Lines 17-19**: The same six percent, but never below 2 rem, which is 32 pixels, and never above 3 rem, which is 48.

On the phone the bare `vw` line is small and the clamped line is held at its floor. On the laptop the column stops at 600 pixels and sits in the middle, the `vw` line has become huge, and the clamped line is held at its ceiling.

![max-width limits the column, and clamp limits the text.](figures/fig-08.jpg)

*max-width limits the column, and clamp limits the text.*

Last, overflow. Three boxes have the same fixed size and the same text, which is too long for them.

```html
<!-- overflow.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Overflow</title>
    <link rel="stylesheet" href="overflow.css">
  </head>
  <body>
    <div class="note">visible: Dune, War and Peace, Pride and Prejudice, Moby-Dick, Frankenstein, The Odyssey</div>
    <div class="note cut">hidden: Dune, War and Peace, Pride and Prejudice, Moby-Dick, Frankenstein, The Odyssey</div>
    <div class="note scroll">auto: Dune, War and Peace, Pride and Prejudice, Moby-Dick, Frankenstein, <span id="end">The Odyssey</span></div>
  </body>
</html>
```

**What the code does**

- **Line 9**: The first box keeps the default behavior.
- **Line 10**: The second will cut off what does not fit.
- **Line 11**: The third will scroll. Its last word has an id, so the screenshot can scroll to it.

All three boxes have a fixed width and a height of 70 pixels, which is not enough for four lines of text. Two of them also set `overflow`.

```css
/* overflow.css */
.note {
  width: 260px;
  height: 70px;
  padding: 6px;
  border: 3px solid darkslateblue;
  background-color: lavender;
  font-size: 22px;
  margin-bottom: 90px;
}

.cut {
  overflow: hidden;
}

.scroll {
  overflow: auto;
}
```

**What the code does**

- **Lines 1-9**: A fixed width and a fixed height, and a large bottom margin to leave room for whatever spills.
- **Lines 11-13**: Hide anything outside the box.
- **Lines 15-17**: Add scrolling when the content needs it.

The first box lets its last line run out below the bottom border. The second cuts the text off at the border, so the last title is gone. The third has been scrolled to its end, and the last title is there.

![The same text in three boxes, with visible, hidden, and auto overflow.](figures/fig-09.jpg)

*The same text in three boxes, with visible, hidden, and auto overflow.*

## Try it yourself

Make a page with a heading and three paragraphs inside a `main` element. Give `main` a `max-width` of 40rem and auto side margins, and size the heading with `clamp` so it is never below 1.75rem or above 3rem. Drag the browser window from narrow to wide and watch where the column stops growing and where the heading stops growing.

## Common mistakes

- Sizing text in pixels. It looks right on your screen and ignores a reader who has asked their browser for larger text. Use rem for font sizes, and keep pixels for things like a 1 pixel border.
- Fixing the `height` of a box that holds text. Text gets longer on a narrow screen or in another language, and then it spills out. Leave the height alone, or use `min-height` so the box can grow.
- Using `overflow: hidden` to make spilled content go away. The content is still needed; it is only hidden, and the reader has no way to reach it. Find out why the box is too small first.

## What's next

- Use rem for text and spacing, percent for widths inside a parent, and viewport units for sizes that follow the window.
- A relative size plus `max-width` or `clamp` gives a layout that flexes and still has limits.
- Content that does not fit a fixed box overflows; `overflow` chooses between showing, cutting, and scrolling it.

You can now decide how big a box is and how much space it has. The pages still use a handful of named colors, so the next lesson is about color: the different ways to write one, and how to give a box a gradient or an image as its background.

---

The code from this lesson is in this folder: [`fluid.css`](fluid.css), [`fluid.html`](fluid.html), [`nest.css`](nest.css), [`nest.html`](nest.html), [`overflow.css`](overflow.css), [`overflow.html`](overflow.html), [`type.css`](type.css), [`type.html`](type.html), [`widths.css`](widths.css), [`widths.html`](widths.html).

← [The box model](../../3-css/30-box-model) · [Contents](../../README.md) · [Colors and backgrounds](../../3-css/32-colors-and-backgrounds) →
