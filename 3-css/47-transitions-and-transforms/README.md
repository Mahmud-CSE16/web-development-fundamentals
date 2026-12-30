# Transitions and transforms

Lesson 47 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/47-transitions-and-transforms)

[![Watch the video: Transitions and transforms](figures/video.jpg)](https://www.youtube.com/watch?v=-GTLolFs8YY)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=-GTLolFs8YY)** · 15 min · available from 2 February 2027, 00:00 UTC

> In this lesson you'll move, scale, and rotate elements and animate the change smoothly, and learn which properties are cheap to animate.

## What you'll learn

- Move, scale, and rotate an element with `transform`
- Animate the change between two states with `transition`
- Choose a duration and an easing curve that feel right
- Pick the properties that are cheap for the browser to animate

## Concept

A `transform` changes how an element is drawn after the page has been laid out. You give it one or more functions, and each function does one thing to the box: slide it, resize it, or turn it.

| Function      | What it does              | Example                    |
|---------------|---------------------------|----------------------------|
| `translate()` | Slides the box            | `translate(24px, -12px)`   |
| `scale()`     | Makes it larger or smaller | `scale(1.25)`             |
| `rotate()`    | Turns it around its center | `rotate(15deg)`           |

The important word is "drawn". The browser first decides where every box goes, and only then applies the transform, like sliding a photo that is already glued into an album page: the empty space it was given stays where it was. Nothing around a transformed element moves.

```mermaid
flowchart LR
  A[Layout gives the box a place] --> B[Transform draws it somewhere else]
  B --> C([Neighbors stay where they were])
```

*A transform never pushes other elements around.*

A `transition` handles the time between two states. Without one, a change is instant: the old value in one frame, the new value in the next. With one, the browser draws the in-between frames for you. You write only the start and the end.

```mermaid
flowchart LR
  A([Start state]) --> B[In-between frames, drawn by the browser]
  B --> C([End state])
```

*You write two states. The transition fills the gap.*

Something has to cause the change. Usually it is a state you already know, such as `:hover` or `:focus-visible`, or a class that JavaScript adds later in the course. The transition is written on the element's normal rule, so it runs in both directions: into the new state and back out of it.

```mermaid
flowchart LR
  A[Resting rule: has the transition] -- pointer enters --> B[Hover rule: new values]
  B -- pointer leaves --> A
```

*One transition line covers the way in and the way out.*

A transition has four parts, written in this order. Only the first two are required.

| Part            | Question it answers         | Example      |
|-----------------|-----------------------------|--------------|
| Property        | Which property to animate?  | `transform`  |
| Duration        | How long does it take?      | `200ms`      |
| Timing function | How is the speed spread out? | `ease-out`  |
| Delay           | How long before it starts?  | `0s`         |

The timing function, also called the easing, decides whether the movement keeps one speed or changes speed along the way. This chart follows a box sliding 200 pixels in 400 milliseconds under three easings. `linear` is a straight line. `ease-out` starts fast and settles gently, which suits anything that responds to a visitor. `ease-in` starts slowly, which suits things that are leaving.

![Same start, same end, same duration. Only the speed along the way differs.](figures/fig-04.jpg)

*Same start, same end, same duration. Only the speed along the way differs.*

Not every property costs the same to animate. To show a frame the browser can run up to three steps: layout (where boxes go), paint (filling in pixels), and composite (stacking finished layers). A change early in the chain forces every later step to run again, sixty times a second.

```mermaid
flowchart LR
  A[Layout] --> B[Paint]
  B --> C[Composite]
  C --> D([Frame on screen])
```

*The earlier a change enters, the more work each frame costs.*

That gives a simple rule. Animate `transform` and `opacity` whenever you can, because the browser can handle them in the last step alone. Animating a size or a position property moves other boxes on every frame, and on a slow phone that shows up as stutter.

| You animate                      | Steps that run again      | Cost    |
|----------------------------------|---------------------------|---------|
| `width`, `height`, `margin`, `top` | Layout, paint, composite | Highest |
| `color`, `background-color`, `box-shadow` | Paint, composite   | Medium  |
| `transform`, `opacity`           | Composite only            | Lowest  |

## Code

Start with transforms alone. This page has four identical boxes, each sitting in a dashed slot that marks the place layout gave it, and one sentence under the row.

```html
<!-- transforms.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Transforms</title>
    <link rel="stylesheet" href="transforms.css">
  </head>
  <body>
    <div class="row">
      <div class="slot"><div class="box">none</div></div>
      <div class="slot"><div class="box move">translate</div></div>
      <div class="slot"><div class="box grow">scale</div></div>
      <div class="slot"><div class="box turn">rotate</div></div>
    </div>
    <p>This sentence is not pushed by any of them.</p>
  </body>
</html>
```

**What the code does**

- **Lines 1-7**: An ordinary page that links one stylesheet.
- **Lines 9-14**: A row of four slots. Each slot holds one box, and three of the boxes carry an extra class naming the transform they will get.
- **Line 15**: A paragraph under the row, to prove that nothing below is pushed.

The stylesheet draws the slots and the boxes, then gives three of the boxes one transform function each.

```css
/* transforms.css */
body { font-family: system-ui, sans-serif; margin: 28px; }
.row { display: flex; gap: 48px; }
.slot { border: 2px dashed #9a94c9; border-radius: 8px; }
.box {
  width: 100px;
  height: 80px;
  display: grid;
  place-items: center;
  border-radius: 6px;
  background: darkslateblue;
  color: white;
}
.move { transform: translate(24px, -12px); }
.grow { transform: scale(1.25); }
.turn { transform: rotate(15deg); }
```

**What the code does**

- **Lines 1-3**: Page font, a flex row with gaps, and a dashed border on every slot so the original place stays visible.
- **Lines 4-12**: Every box is the same size and color, with its label centered.
- **Line 13**: Translate slides the box 24 pixels right and 12 pixels up. A negative vertical value means up.
- **Line 14**: Scale draws it at one and a quarter times its size, growing from the center.
- **Line 15**: Rotate turns it 15 degrees clockwise around its center.

Each box has left its dashed slot, but the slots are still the same size and in the same place, and the sentence has not moved.

![Four boxes, three transforms. The dashed slots show where layout put each box.](figures/fig-06.jpg)

*Four boxes, three transforms. The dashed slots show where layout put each box.*

Now a transition. This is one book card from the shop, written as a link so that it can be hovered and focused.

```html
<!-- card.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Books</title>
    <link rel="stylesheet" href="card.css">
  </head>
  <body>
    <a class="book" href="book.html">
      <img src="images/dune.jpg" alt="Cover of Dune" width="80" height="120">
      <span class="title">Dune</span>
      <span class="author">Frank Herbert</span>
      <span class="price">$12.99</span>
    </a>
  </body>
</html>
```

**What the code does**

- **Lines 1-7**: The same page shell, linking card dot css.
- **Lines 9-14**: The whole card is one link with the class book. Inside it are the cover image and three spans for the title, the author, and the price.

The card's resting rule holds the transition. The hover rule holds only the values to change to.

```css
/* card.css */
body { font-family: system-ui, sans-serif; margin: 32px; background: #f4f3fa; }
.book {
  display: grid;
  gap: 4px;
  width: 150px;
  padding: 16px;
  border-radius: 10px;
  background: white;
  color: #1d1b2f;
  text-decoration: none;
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.2);
  transition: transform 200ms ease-out, box-shadow 200ms ease-out;
}
.book:hover,
.book:focus-visible {
  transform: translateY(-8px) scale(1.03);
  box-shadow: 0 14px 24px rgb(0 0 0 / 0.25);
}
.title { font-weight: 600; }
.price { color: darkslateblue; }
```

**What the code does**

- **Line 1**: The page background is a pale tint so the white card and its shadow show.
- **Lines 2-11**: The card at rest: a small grid, padding, rounded corners, and a thin shadow.
- **Line 12**: The transition. Two properties are listed, transform and box shadow, each taking 200 milliseconds with ease-out. It sits on the resting rule so it also runs on the way back.
- **Lines 14-18**: The end state, for a pointer hovering or a keyboard focus. The card is drawn 8 pixels higher and slightly larger, and the shadow grows as if the card lifted off the page.
- **Lines 19-20**: A heavier title and the brand color on the price.

A screenshot is a still image, so the video shows this transition as frames. This is the start state: the card at rest, with its thin shadow.

![Start state. The card at rest.](figures/fig-07.jpg)

*Start state. The card at rest.*

This is the end state, taken with the pointer over the card. It sits higher, it is a little larger, and the shadow is deeper. In a browser, the card takes 200 milliseconds to get here.

![End state. The same card with the pointer over it.](figures/fig-08.jpg)

*End state. The same card with the pointer over it.*

To see the in-between, this page freezes one slide at five moments. Each row is a still frame 100 milliseconds after the one before, and each box is placed with the `ease-out` distance from the chart.

```html
<!-- frames.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Five frames</title>
    <link rel="stylesheet" href="frames.css">
  </head>
  <body>
    <div class="track"><span>0 ms</span><div class="box" style="transform: translateX(0px)"></div></div>
    <div class="track"><span>100 ms</span><div class="box" style="transform: translateX(76px)"></div></div>
    <div class="track"><span>200 ms</span><div class="box" style="transform: translateX(137px)"></div></div>
    <div class="track"><span>300 ms</span><div class="box" style="transform: translateX(181px)"></div></div>
    <div class="track"><span>400 ms</span><div class="box" style="transform: translateX(200px)"></div></div>
  </body>
</html>
```

**What the code does**

- **Lines 1-7**: The page shell, linking a small stylesheet for the rows.
- **Lines 9-13**: Five rows. Each has a time label and one box, and each box is slid sideways by a different amount: 0, 76, 137, 181, and 200 pixels. Those are the ease-out numbers.

Four short rules lay out the rows: a label of fixed width, then the box.

```css
/* frames.css */
body { font-family: system-ui, sans-serif; margin: 20px 28px; }
.track { display: flex; align-items: center; gap: 16px; margin-block: 8px; }
.track span { width: 64px; }
.box { width: 48px; height: 28px; border-radius: 6px; background: darkslateblue; }
```

The first step is the largest and every step after it is smaller. That shrinking gap is what `ease-out` looks like: a fast start, then a soft landing.

![One 400 ms slide with ease-out, frozen every 100 ms.](figures/fig-09.jpg)

*One 400 ms slide with ease-out, frozen every 100 ms.*

## Try it yourself

Take the card and add `rotate(-2deg)` to the hover transform, then change the duration to `600ms` and feel how slow that is. Change `ease-out` to `linear` and decide which one you prefer. Last, move the `transition` line into the hover rule and watch what happens when the pointer leaves.

## Common mistakes

- Writing the transition on the `:hover` rule. It then exists only while the pointer is over the element, so the card eases in and snaps back. Put it on the resting rule.
- Using `transition: all`. Every property that ever changes on that element will animate, including ones you did not plan for and expensive ones like `width`. List the properties you mean.
- Animating `top`, `left`, `width`, or `margin` to move or resize something. They restart layout on every frame. `translate()` and `scale()` give the same look for far less work.

## What's next

- A transform moves, scales, or rotates how a box is drawn, and never moves its neighbors.
- A transition goes on the resting rule and needs a property and a duration; the easing decides how the speed is spread.
- `transform` and `opacity` are the cheap properties to animate.

A transition always runs between two states and needs something to trigger it. The next lesson covers animations, which can have as many steps as you like, repeat, and start by themselves.

---

The code from this lesson is in this folder: [`card.css`](card.css), [`card.html`](card.html), [`frames.css`](frames.css), [`frames.html`](frames.html), [`transforms.css`](transforms.css), [`transforms.html`](transforms.html).

← [Custom properties and dark mode](../../3-css/46-custom-properties-and-dark-mode) · [Contents](../../README.md) · [Animations](../../3-css/48-animations) →
