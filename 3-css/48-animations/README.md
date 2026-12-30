# Animations

Lesson 48 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/48-animations)

[![Watch the video: Animations](figures/video.jpg)](https://www.youtube.com/watch?v=zpkwIP9BMMs)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=zpkwIP9BMMs)** · 15 min · available from 2 February 2027, 12:00 UTC

> In this lesson you'll write keyframe animations, control their timing, and respect visitors who ask for less motion.

## What you'll learn

- Write a keyframe animation with `@keyframes` and attach it to an element
- Control its length, speed curve, repeats, and what shows before and after it
- Tell when to reach for an animation and when a transition is enough
- Reduce or remove motion for visitors who ask for less of it

## Concept

A transition needs two states and something to trigger the change. An animation needs neither. It can start as soon as the page loads, pass through as many steps as you like, and repeat.

| Question            | Transition              | Animation                 |
|---------------------|-------------------------|---------------------------|
| What starts it?     | A change, such as hover | Nothing; it starts itself |
| How many steps?     | Two: start and end      | As many as you write      |
| Can it repeat?      | No                      | Yes, even forever         |

You describe an animation in two places. The first is an `@keyframes` block: a name, and a list of snapshots at percentages of the total time. It works like a flip book in which you draw only the important pages. The browser draws every page in between.

```mermaid
flowchart LR
  A["0%: invisible, 16px low"] --> B["60%: visible, 4px high"]
  B --> C["100%: resting place"]
```

*Three keyframes for a notice that rises into place.*

The second place is the element. A set of `animation` properties says which keyframes to play and how. Only the name and the duration are required; without a duration the animation takes zero seconds and you see nothing.

| Property                    | What it sets                     | Example    |
|-----------------------------|----------------------------------|------------|
| `animation-name`            | Which keyframes to play          | `arrive`   |
| `animation-duration`        | How long one run takes           | `600ms`    |
| `animation-timing-function` | The easing between keyframes     | `ease-out` |
| `animation-delay`           | The wait before it starts        | `200ms`    |
| `animation-iteration-count` | How many runs                    | `infinite` |
| `animation-fill-mode`       | What shows before and after      | `both`     |

The fill mode is the one that surprises people. By default the keyframes apply only while the animation is running. During a delay the element shows its normal styles, and when the animation ends it returns to them. `animation-fill-mode` extends the first keyframe backward over the delay, the last keyframe forward past the end, or both.

| Fill mode   | During the delay  | After the end     |
|-------------|-------------------|-------------------|
| `none`      | Normal styles     | Normal styles     |
| `backwards` | First keyframe    | Normal styles     |
| `forwards`  | Normal styles     | Last keyframe     |
| `both`      | First keyframe    | Last keyframe     |

In practice you write all of this as one line with the `animation` shorthand, for example `animation: arrive 600ms ease-out both`. The first time value is the duration and a second one would be the delay. One more property is worth knowing: `animation-direction: alternate` plays every second run backward, which makes a smooth back-and-forth.

Motion is not harmless for everyone. For people with certain inner-ear and balance conditions, large movement on a screen can cause dizziness or nausea. Operating systems have a setting to ask for less motion, and the browser passes that request to your CSS through a media query, `prefers-reduced-motion`.

```mermaid
flowchart LR
  A[System setting: reduce motion] --> B{Media query matches?}
  B -- yes --> C[Calmer rules apply]
  B -- no --> D[Full motion]
```

*The setting lives in the operating system. Your stylesheet answers it.*

Reducing motion does not mean deleting every effect. The aim is to remove movement across the screen and keep anything that carries information.

| Kind of motion                 | With reduced motion             |
|--------------------------------|---------------------------------|
| Slides, zooms, spins, parallax | Remove, or show the end state   |
| Fades and color changes        | Usually fine to keep            |
| A loading indicator            | Keep the message; stop the spin |

## Code

This page has three things on it: a notice that should rise into place when the page loads, a loading row with a spinner, and a line of text that reports the motion setting. It links two stylesheets, and the second one is written at the end of the lesson.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Books</title>
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="reduced.css">
  </head>
  <body>
    <p class="notice">New this week: Dune is back in stock.</p>
    <p class="loading"><span class="spinner"></span> Loading the catalog</p>
    <p class="motion">Motion on this page: </p>
  </body>
</html>
```

**What the code does**

- **Lines 1-8**: The page shell. It links styles dot css, and a second file, reduced dot css, that does not exist yet. A browser skips a stylesheet it cannot find.
- **Line 10**: The notice.
- **Line 11**: The loading row: an empty span that becomes the spinner, followed by the words that say what is happening.
- **Line 12**: A sentence with no ending. CSS will add the last word.

The stylesheet holds two animations. Each one is a `@keyframes` block followed by a rule that plays it.

```css
/* styles.css */
body { font-family: system-ui, sans-serif; margin: 28px; }
.notice {
  padding: 12px 16px;
  border-left: 4px solid darkslateblue;
  border-radius: 6px;
  background: #efedfa;
  animation: arrive 600ms ease-out both;
}
@keyframes arrive {
  0% { opacity: 0; transform: translateY(16px); }
  60% { opacity: 1; transform: translateY(-4px); }
  100% { opacity: 1; transform: none; }
}
.loading { display: flex; align-items: center; gap: 10px; }
.spinner {
  width: 24px;
  height: 24px;
  border: 4px solid #d8d5ee;
  border-top-color: darkslateblue;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
.motion::after { content: "full"; }
```

**What the code does**

- **Lines 2-6**: The notice at rest: padding, an accent bar on the left, a pale background. This is the finished look, and the animation only leads up to it.
- **Line 7**: Play the keyframes named arrive, over 600 milliseconds, with ease-out. The word both is the fill mode: hold the first keyframe before the start and the last one after the end.
- **Lines 9-13**: The keyframes. At 0 percent the notice is invisible and 16 pixels low. At 60 percent it is fully visible and 4 pixels above its place. At 100 percent it settles.
- **Lines 15-22**: The spinner is a circle with a pale border and one dark edge. It plays spin for one second, at a constant speed, forever.
- **Lines 23-25**: One keyframe is enough. The word to means 100 percent, and the start is taken from the element's normal style, which is no rotation.
- **Line 26**: The motion line ends with the word full.

A still image cannot show movement, and the preview browser skips animations, so this screenshot shows the page after the notice has arrived. The spinner is frozen at its starting angle.

![The page at rest. The motion line reads "full".](figures/fig-03.jpg)

*The page at rest. The motion line reads "full".*

To see the steps, this second page switches the animations off and sets each copy by hand to the values of one keyframe.

```html
<!-- frames.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Frames</title>
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="frames.css">
  </head>
  <body>
    <div class="strip" id="arrive">
      <div class="slot">0%<p class="notice" style="opacity: 0; transform: translateY(16px)">Dune</p></div>
      <div class="slot">60%<p class="notice" style="opacity: 1; transform: translateY(-4px)">Dune</p></div>
      <div class="slot">100%<p class="notice" style="opacity: 1; transform: none">Dune</p></div>
    </div>
    <div class="strip" id="spin">
      <div class="slot">0%<span class="spinner" style="transform: rotate(0deg)"></span></div>
      <div class="slot">25%<span class="spinner" style="transform: rotate(90deg)"></span></div>
      <div class="slot">50%<span class="spinner" style="transform: rotate(180deg)"></span></div>
      <div class="slot">75%<span class="spinner" style="transform: rotate(270deg)"></span></div>
    </div>
  </body>
</html>
```

**What the code does**

- **Lines 1-8**: The same stylesheet as the real page, plus a small one for this strip.
- **Lines 10-14**: Three copies of the notice. Each carries the exact values of one keyframe of arrive: 0, 60, and 100 percent.
- **Lines 15-20**: Four copies of the spinner. Spin goes from 0 to 360 degrees at a constant speed, so a quarter of the time is a quarter turn: 0, 90, 180, and 270 degrees.

```css
/* frames.css */
.notice, .spinner { animation: none; }
.strip { display: flex; gap: 20px; margin-bottom: 20px; }
.slot { width: 120px; padding: 8px; border: 2px dashed #9a94c9; border-radius: 8px; }
.spinner { display: block; margin: 10px 0; }
```

Three frames of `arrive`. The first slot looks empty because the notice there has an opacity of zero. In the second it has overshot its place by a few pixels, and in the third it has settled.

![The notice at 0, 60, and 100 percent of its animation.](figures/fig-04.jpg)

*The notice at 0, 60, and 100 percent of its animation.*

Four frames of `spin`, a quarter of a second apart. The dark edge goes from the top to the right, the bottom, and the left, and the next frame would be the first one again.

![The spinner at 0, 25, 50, and 75 percent of one turn.](figures/fig-05.jpg)

*The spinner at 0, 25, 50, and 75 percent of one turn.*

The last file answers visitors who asked for less motion. The browser that takes these screenshots is set to ask for reduced motion, so it shows what such a visitor gets.

```css
/* reduced.css */
@media (prefers-reduced-motion: reduce) {
  .notice { animation: none; }
  .spinner { animation: none; }
  .motion::after { content: "reduced"; }
}
```

**What the code does**

- **Line 1**: Everything inside applies only when the visitor's system asks for reduced motion.
- **Line 2**: The notice no longer rises. With no animation it shows its normal styles, which are the finished look.
- **Line 3**: The spinner stops turning. The words Loading the catalog still say what is happening.
- **Line 4**: The motion line now ends with the word reduced, so the screenshot can prove the rules applied.

The page looks the same as before, which is the point: nothing was lost except the movement. The one visible change is the last word, which now reads "reduced".

![The same page for a visitor who asked for reduced motion.](figures/fig-06.jpg)

*The same page for a visitor who asked for reduced motion.*

## Try it yourself

Write a `pulse` animation for the notice's accent bar or for a small "New" badge: scale from 1 to 1.15 and back, over one second, repeating forever with `alternate`. Then add a reduced-motion rule that turns it off. Find the motion setting on your own computer or phone, switch it on, and reload the page to check that your rule works.

## Common mistakes

- Hiding the element in its normal rule and counting on the animation to reveal it. When the animation is removed for reduced motion, or fails to run, the element stays invisible. Make the normal rule the finished look and let the keyframes start from hidden.
- Leaving out the fill mode on a delayed entrance. The element shows at full strength during the delay, then vanishes and fades in. `both` or `backwards` holds the first keyframe while it waits.
- Looping decoration forever next to text. Constant movement at the edge of vision pulls the eye away from reading. Keep `infinite` for things that mean "still working".

## What's next

- `@keyframes` names a list of snapshots; the `animation` property plays them on an element and needs at least a name and a duration.
- The fill mode decides what shows before the start and after the end.
- Wrap calmer rules in `@media (prefers-reduced-motion: reduce)`, and never make motion the only way to see content.

You have now used most of the CSS that has been stable for years. The next lesson looks at the newer parts of the language, such as nesting and cascade layers, and at how to check whether a feature is safe to use yet.

---

The code from this lesson is in this folder: [`frames.css`](frames.css), [`frames.html`](frames.html), [`index.html`](index.html), [`reduced.css`](reduced.css), [`styles.css`](styles.css).

← [Transitions and transforms](../../3-css/47-transitions-and-transforms) · [Contents](../../README.md) · [Modern CSS](../../3-css/49-modern-css) →
