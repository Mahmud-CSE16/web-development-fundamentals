# Custom properties and dark mode

Lesson 46 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/46-custom-properties-and-dark-mode)

[![Watch the video: Custom properties and dark mode](figures/video.jpg)](https://www.youtube.com/watch?v=LpKdJbnYc4A)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=LpKdJbnYc4A)** · 14 min · available from 1 February 2027, 12:00 UTC

> In this lesson you'll store colors and sizes in variables, and use them to add a dark theme that follows the visitor's system setting.

## What you'll learn

- Store a color or a size once in a custom property and use it with `var()`
- Override a custom property for one part of the page
- Add a dark theme that follows the visitor's system setting with `prefers-color-scheme`
- Write both themes in one line per color with `light-dark()`

## Concept

In the portfolio project the accent color was typed four times. To change it you had to find every copy. A `custom property` solves that: you give a value a name once, and every rule that needs the value asks for it by name, the way your phone stores a number once under a contact name.

| Step | You write | Meaning |
|------|-----------|---------|
| Define | `--accent: #5b4bc4;` | The name `--accent` now holds this color |
| Use | `color: var(--accent);` | Put the value of `--accent` here |
| Use with a fallback | `var(--accent, blue)` | If the name is not defined, use `blue` |

A custom property is declared inside a rule, like any other declaration, and it is inherited. Declare it on `:root`, which is the `html` element, and every element on the page can read it, because every element is a descendant of the root.

```mermaid
flowchart TD
  A["The root defines the accent"] --> B[body]
  B --> C[header]
  B --> D[main]
  D --> E[".card"]
  E --> F[".tag reads var(--accent)"]
```

*A value defined on the root is inherited all the way down.*

Because the value is inherited, any element can set its own value for the same name. That element and everything inside it then see the new value, and the rest of the page is unaffected. One card can have a different accent without a single new color rule.

| Where `--accent` is set | Who sees that value |
|-------------------------|---------------------|
| `:root` | The whole page |
| `.featured` | That card and everything inside it |

Name a property for its job, not for its current value. A name such as `--white` becomes a lie the day the background is dark. A name such as `--paper` stays true in every theme.

| Named by look | Named by role | Used for |
|---------------|---------------|----------|
| `--white` | `--paper` | The page background |
| `--black` | `--ink` | Text |
| `--purple` | `--accent` | Links and tags |
| `--light-gray` | `--line` | Borders |

A dark theme is the same rules with different values. Phones and computers have a light or dark setting, and the media feature `prefers-color-scheme` reports it. Inside that media query you redefine the custom properties and nothing else.

```mermaid
flowchart LR
  A{System setting} -- light --> B[":root values"]
  A -- dark --> C["Media query replaces the values"]
  B --> D[The same rules with var]
  C --> D
  D --> E([The page, in that theme])
```

*Two sets of values feed one set of rules.*

Two newer tools make this shorter. `color-scheme: light dark` tells the browser that the page supports both themes, so the parts the browser draws itself, such as form controls and scrollbars, follow the setting. With that in place, `light-dark()` holds both colors in a single value.

| You write | What it does |
|-----------|--------------|
| `color-scheme: light dark` | Says the page supports both themes |
| `@media (prefers-color-scheme: dark)` | Rules for visitors whose system is dark |
| `light-dark(#faf9fd, #14131f)` | The first color in light, the second in dark |

## Code

The page is a compact version of the portfolio: a header, the intro, and the three project cards. It links two stylesheets. The first, `tokens.css`, will hold only the named values. The second card has an extra class, `featured`.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Alex Morgan</title>
    <link rel="stylesheet" href="tokens.css">
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <header>
      <a class="brand" href="#home">Alex Morgan</a>
      <nav>
        <a href="#projects">Projects</a>
        <a href="mailto:alex@example.com">Contact</a>
      </nav>
    </header>
    <main>
      <h1 id="home">Alex Morgan</h1>
      <p class="role">Junior web developer</p>
      <p>I build small, fast websites that work on any screen.</p>
      <h2 id="projects">Projects</h2>
      <div class="projects">
        <article class="card">
          <img src="images/project-recipes.jpg" alt="Recipe Box home page" width="800" height="500">
          <h3>Recipe Box</h3>
          <p class="tag">HTML</p>
        </article>
        <article class="card featured">
          <img src="images/project-weather.jpg" alt="Weather Now home page" width="800" height="500">
          <h3>Weather Now</h3>
          <p class="tag">CSS</p>
        </article>
        <article class="card">
          <img src="images/project-notes.jpg" alt="Quick Notes home page" width="800" height="500">
          <h3>Quick Notes</h3>
          <p class="tag">JavaScript</p>
        </article>
      </div>
    </main>
  </body>
</html>
```

**What the code does**

- **Lines 7-8**: Two stylesheets. The tokens file comes first, so the names exist before the rules that use them.
- **Lines 10-17**: The header: the name as a link, and a nav with two links.
- **Lines 18-22**: The intro: the name, the role, one sentence, then the Projects heading.
- **Lines 23-39**: Three cards, each with an image, a title, and a tag. The middle card also has the class featured.

This is the tokens file. It is a single rule on `:root` with nine custom properties: six colors, one extra accent, and two sizes. A set of named design values like this is often called tokens.

```css
/* tokens.css */
:root {
  --ink: #1d1b2f;
  --paper: #faf9fd;
  --surface: #ffffff;
  --line: #d9d6e8;
  --accent: #5b4bc4;
  --on-accent: #ffffff;
  --warm: #c2410c;
  --space: 1rem;
  --radius: 0.75rem;
}
```

**What the code does**

- **Line 1**: The root selector, the html element, so the whole page inherits what follows.
- **Lines 2-5**: Four neutral colors named by role: ink for text, paper for the page, surface for cards, and line for borders.
- **Lines 6-7**: The accent, and on-accent, the color of text that sits on top of the accent.
- **Line 8**: A second, warm accent for special cases.
- **Lines 9-10**: Custom properties hold any value, not only colors: one spacing unit and one corner radius.

And this is the stylesheet that uses them. There is not a single hex color in its rules. Every color and most sizes are a `var()` that points at a name from the tokens file.

```css
/* styles.css */
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, sans-serif;
  line-height: 1.6;
  color: var(--ink);
  background-color: var(--paper);
}

header,
main {
  max-width: 60rem;
  margin: 0 auto;
  padding: var(--space);
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

nav {
  display: flex;
  gap: var(--space);
}

a {
  color: var(--accent);
}

.brand {
  font-weight: 700;
  color: var(--ink);
  text-decoration: none;
}

h1 {
  margin: 0;
  font-size: 2.25rem;
  line-height: 1.2;
}

.role {
  margin: 0;
  font-weight: 600;
  color: var(--accent);
}

.projects {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space);
}

.card {
  overflow: hidden;
  background-color: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
}

.card img {
  display: block;
  width: 100%;
  height: auto;
}

.card h3 {
  margin: 0.5rem var(--space);
}

.card .tag {
  display: inline-block;
  margin: 0 var(--space) var(--space);
  padding: 0.125rem 0.75rem;
  font-size: 0.875rem;
  color: var(--on-accent);
  background-color: var(--accent);
  border-radius: 999px;
}

.featured {
  --accent: var(--warm);
}
```

**What the code does**

- **Lines 1-11**: The body takes its text color from ink and its background from paper.
- **Lines 13-29**: Layout for the header and the main column. The padding and the gap both use the space property, so the page has one rhythm.
- **Lines 31-39**: Links use the accent. The name in the header uses ink.
- **Lines 41-51**: The heading, and the role in the accent color.
- **Lines 53-64**: The grid of cards. A card's background is surface, its border is line, and its corners use the radius property.
- **Lines 66-84**: Inside a card. The tag has an accent background, and its text color is on-accent, which is defined to be readable on top of it.
- **Lines 86-88**: The featured card sets the accent property for itself. Its value is another custom property, warm. Nothing else in this rule: no color, no background.

The page looks like the portfolio you built: purple links, purple role, purple tags. The exception is the middle card. Its tag is orange, because inside `.featured` the name `--accent` means the warm color.

![The page drawn from the tokens file.](figures/fig-03.jpg)

*The page drawn from the tokens file.*

Here is that card alone. The tag rule is the same for all three cards and asks for `var(--accent)`. This card answers with a different value, and only its own descendants hear it.

![The featured card, with its own value for the accent.](figures/fig-04.jpg)

*The featured card, with its own value for the accent.*

Now the dark theme. The stylesheet is not touched. The tokens file gains one line at the top and a media query that gives seven of the names a new value.

```css
/* tokens.css */
:root {
  color-scheme: light dark;
  --ink: #1d1b2f;
  --paper: #faf9fd;
  --surface: #ffffff;
  --line: #d9d6e8;
  --accent: #5b4bc4;
  --on-accent: #ffffff;
  --warm: #c2410c;
  --space: 1rem;
  --radius: 0.75rem;
}

@media (prefers-color-scheme: dark) {
  :root {
    --ink: #eceaf7;
    --paper: #14131f;
    --surface: #1f1d2e;
    --line: #3a3750;
    --accent: #a99bff;
    --on-accent: #14131f;
    --warm: #fb923c;
  }
}
```

**What the code does**

- **Line 2**: The page declares that it supports a light and a dark theme, so browser-drawn parts such as scrollbars follow the visitor's setting.
- **Lines 3-11**: The light values, exactly as before. They are the default.
- **Line 14**: The media query matches when the visitor's system is set to dark.
- **Lines 15-23**: Inside it, the same root rule redefines the seven colors. Ink becomes light and paper becomes dark. The accent becomes a lighter purple, because the original is too dim on a dark background, and on-accent flips to dark text.

This is the same page with the system set to dark. The background is near black, the text is light, the cards are a slightly lighter surface, and the accents are brighter. Not one rule in `styles.css` changed.

![The dark theme, from seven redefined values.](figures/fig-05.jpg)

*The dark theme, from seven redefined values.*

A visitor whose system is set to light still gets the original page. The media query does not match, so the default values stay in force.

![The light theme is unchanged.](figures/fig-06.jpg)

*The light theme is unchanged.*

The same two themes can be written without the media query. With `color-scheme` declared, `light-dark()` takes the light color first and the dark color second, so each name is defined once with both of its values side by side.

```css
/* tokens.css */
:root {
  color-scheme: light dark;
  --ink: light-dark(#1d1b2f, #eceaf7);
  --paper: light-dark(#faf9fd, #14131f);
  --surface: light-dark(#ffffff, #1f1d2e);
  --line: light-dark(#d9d6e8, #3a3750);
  --accent: light-dark(#5b4bc4, #a99bff);
  --on-accent: light-dark(#ffffff, #14131f);
  --warm: light-dark(#c2410c, #fb923c);
  --space: 1rem;
  --radius: 0.75rem;
}
```

**What the code does**

- **Line 2**: This line is required. Without a declared color scheme, light-dark always returns its first color.
- **Lines 3-9**: Each color name holds a pair: the light value, a comma, the dark value. The browser picks one according to the visitor's setting.
- **Lines 10-11**: The sizes are the same in both themes, so they stay as plain values.

Dark again, from the shorter file. The result is the same picture as the media query version, including the orange tag on the featured card, whose warm color is now a pair as well.

![The dark theme again, written with light-dark().](figures/fig-07.jpg)

*The dark theme again, written with light-dark().*

## Try it yourself

In the tokens file, change the light value of `--accent` to a color of your own and reload: count how many things on the page changed from that one edit. Then add a property `--radius-small` and use it for the tags. Finally, switch your computer or phone between light and dark and watch the page follow without a reload.

## Common mistakes

- Misspelling a name, or changing its capitalization. `--Accent` and `--accent` are different properties, and a `var()` that points at a name which does not exist fails silently: the declaration is ignored and you get an inherited or default value, with no error.
- Inverting every color to make the dark theme. Pure white text on pure black is harsh, and a brand color that works on white is often too dim on dark. Choose the dark values on purpose, and check that the text is still easy to read.
- Using `light-dark()` without `color-scheme`. The function needs to know which schemes the page supports. Without `color-scheme: light dark` on the root it always returns the light color.

## What's next

- A custom property is a name for a value: define it with two dashes on `:root`, read it with `var()`.
- It is inherited, so any element can redefine it for itself and its descendants.
- A dark theme redefines the values, not the rules, either inside `prefers-color-scheme: dark` or with `light-dark()`.

Switching between light and dark happens in an instant, and so does every hover color you have written. The next lesson makes changes like these happen smoothly over time, and moves, scales, and rotates elements while it does.

---

The code from this lesson is in this folder: [`index.html`](index.html), [`styles.css`](styles.css), [`tokens.css`](tokens.css).

← [Styling forms, links, and lists](../../3-css/45-styling-forms-links-and-lists) · [Contents](../../README.md) · [Transitions and transforms](../../3-css/47-transitions-and-transforms) →
