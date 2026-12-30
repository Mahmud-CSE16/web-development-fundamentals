# Portfolio project: styled and responsive

Lesson 42 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/42-portfolio-styled-and-responsive)

[![Watch the video: Portfolio project: styled and responsive](figures/video.jpg)](https://www.youtube.com/watch?v=m4Q78w_aFoY)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=m4Q78w_aFoY)** · 17 min · available from 30 January 2027, 12:00 UTC

> In this lesson you'll turn your plain portfolio page into a designed one with color, type, a flexbox header, and a grid of cards that works from a phone to a wide screen.

## What you'll learn

- Turn a design into a short list of decisions: a palette, a type scale, and a spacing scale
- Style a sticky header, a hero with two buttons, and a framed portrait
- Build polished cards with image tops, pill tags, and hover and focus states
- Write the phone layout first, then one media query for wide screens

## Concept

This project takes the plain portfolio page from the HTML project and turns it into one Alex would be proud to send to friends, family, and the first client. The HTML stays almost as it was. All the work happens in stylesheets, one per part of the page, in five steps, so you can see the page change after each one.

```mermaid
flowchart LR
  A([Plain HTML page]) --> B[Base styles]
  B --> C[Header and hero]
  C --> D[About and projects]
  D --> E[Testimonial, contact, footer]
  E --> F[Wide screens]
  F --> G([Finished portfolio])
```

*Five steps, and a look at the page after each one.*

A design is a small set of decisions that you make once and then repeat everywhere. The palette comes first: one brand color, one warm accent, and four neutrals. A seventh color, the hairline `#e6e3f0`, draws thin borders. In this lesson every color is written directly as its value; a later lesson gives each one a name, so it can be changed in one place.

| Name      | Value     | Used for                               |
|-----------|-----------|----------------------------------------|
| Ink       | `#1d1b2f` | Headings and body text                 |
| Soft ink  | `#55526b` | Secondary text, such as descriptions   |
| Paper     | `#faf9fd` | The page background                    |
| Surface   | `#ffffff` | Cards and the secondary button         |
| Indigo    | `#5b4bc4` | The brand: links, main button, tags    |
| Warm      | `#f2a65a` | Focus rings, the quote line, contact   |

Type gets the same treatment. Body text is 17 pixels with a line height of 1.6, and each heading level is roughly a quarter larger than the one below it, so the sizes look related instead of random. Spacing follows a scale too: every gap and padding is one of a few steps, `0.5rem`, `1rem`, `1.5rem`, `2rem`, `3rem`, or `4rem`.

| Text          | Size                     | Line height |
|---------------|--------------------------|-------------|
| Body          | `1.0625rem`, 17 px       | 1.6         |
| Card titles   | `1.25rem`, 20 px         | 1.15        |
| The pitch     | up to `1.75rem`, 28 px   | 1.35        |
| Section titles | up to `2.75rem`, 44 px  | 1.15        |
| The name      | up to `4.25rem`, 68 px   | 1.15        |

Each part of the page is a job for one layout tool you already know. Matching the part to the tool first means the CSS afterwards is mostly typing.

| Part of the page | Tool                    | Why                                    |
|------------------|-------------------------|----------------------------------------|
| Header           | Flexbox                 | One row: name at one end, links at the other |
| Hero             | Grid                    | Text and portrait side by side when there is room |
| Skills           | Flexbox with wrap       | Small pills that flow onto new lines   |
| Project cards    | Grid, with flexbox inside | Equal columns; links lined up at the bottom |

The page is written mobile first. The rules in the first four stylesheets describe a phone: one column, everything stacked. The last stylesheet holds one media query at `720px` that rearranges the parts with room to sit side by side.

| Part           | On a phone                  | From 720 px                     |
|----------------|-----------------------------|---------------------------------|
| Hero           | Text, then the portrait     | Text left, portrait right       |
| About          | Story, then the skills card | Story left, skills card right   |
| Project cards  | One column                  | Three columns                   |

## Code

This is the starting point: the page from the HTML project, with two additions in the head. The viewport line makes a phone use its real width, and five `link` elements load five stylesheets, in order, as if they were one long file. None of them exists yet.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Alex Morgan, junior web developer in Lisbon</title>
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="header-hero.css">
    <link rel="stylesheet" href="about-projects.css">
    <link rel="stylesheet" href="contact-footer.css">
    <link rel="stylesheet" href="wide.css">
  </head>
  <body>
    <header class="site-header">
      <div class="container">
        <a class="brand" href="#home">Alex Morgan</a>
        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
    <main>
      <section id="home" class="hero">
        <div class="hero-text">
          <p class="eyebrow">Junior web developer</p>
          <h1>Alex Morgan</h1>
          <p class="pitch">
            I build fast, friendly websites for small businesses.
          </p>
          <p class="intro">I live in Lisbon and work with cafés, studios, and
            shops. You tell me about your business; I give you a site that loads
            quickly and reads well on any phone.</p>
          <p class="actions">
            <a class="button primary" href="#projects">See my work</a>
            <a class="button secondary" href="#contact">Get in touch</a>
          </p>
        </div>
        <img class="portrait" src="images/alex.jpg" width="400" height="400"
             alt="Alex Morgan smiling on a sunny Lisbon street, a yellow tram behind">
      </section>
      <section id="about" class="about">
        <div>
          <h2>About me</h2>
          <p>Before I wrote any code, I spent five years behind the counter of
            a bookshop in Alfama. Customers kept asking for our website. We did
            not have one, so I learned how to build it.</p>
          <p>Now I make sites for places like that bookshop: clear, quick to
            load, and easy for everyone to use, including people who browse with
            a keyboard or a screen reader.</p>
        </div>
        <div class="skills-card">
          <h3>What I work with</h3>
          <ul class="skills">
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>TypeScript</li>
            <li>Git</li>
            <li>Accessibility</li>
          </ul>
          <p class="learning"><strong>Currently learning:</strong> testing
            pages automatically, and a little Node.js.</p>
        </div>
      </section>
      <section id="projects">
        <h2>Selected projects</h2>
        <p class="section-intro">Three sites I built while learning, from a
          family cookbook to a notes app.</p>
        <div class="projects">
          <article class="card">
            <img src="images/project-recipes.jpg"
                 width="800" height="500" loading="lazy"
                 alt="Recipe Box on a laptop in a kitchen, showing six dishes">
            <div class="card-body">
              <p class="tag">HTML</p>
              <h3>Recipe Box</h3>
              <p>A page that collects family recipes, with a photo and a short
                story for every dish.</p>
              <a class="card-link" href="#">View project &rarr;</a>
            </div>
          </article>
          <article class="card">
            <img src="images/project-weather.jpg"
                 width="800" height="500" loading="lazy"
                 alt="Weather Now on a phone and a laptop, showing a sunny week">
            <div class="card-body">
              <p class="tag">CSS</p>
              <h3>Weather Now</h3>
              <p>A forecast page that works on any screen, from a small phone
                to a wide monitor.</p>
              <a class="card-link" href="#">View project &rarr;</a>
            </div>
          </article>
          <article class="card">
            <img src="images/project-notes.jpg"
                 width="800" height="500" loading="lazy"
                 alt="Quick Notes on a laptop, showing six colorful sticky notes">
            <div class="card-body">
              <p class="tag">JavaScript</p>
              <h3>Quick Notes</h3>
              <p>A notes app that remembers what you typed, even after you
                close the tab.</p>
              <a class="card-link" href="#">View project &rarr;</a>
            </div>
          </article>
        </div>
      </section>
      <section class="testimonial">
        <blockquote>
          <p>Alex rebuilt our café's website in two weeks. People finally find
            our menu and opening hours on their phones, and they stopped calling
            to ask.</p>
        </blockquote>
        <p class="quote-author"><strong>Marta Ferreira</strong>, owner of Café
          Azulejo, Lisbon</p>
      </section>
      <section id="contact" class="contact">
        <h2>Let's build something together</h2>
        <p>Need a website for your business, or a junior developer on your
          team? Send me a line. I reply within a day.</p>
        <p>
          <a class="button warm" href="mailto:alex@example.com">alex@example.com</a>
        </p>
      </section>
    </main>
    <footer class="site-footer">
      <div class="container">
        <p>&copy; 2026 Alex Morgan. Built by hand in Lisbon.</p>
        <ul class="social">
          <li><a href="#">GitHub</a></li>
          <li><a href="#">LinkedIn</a></li>
          <li><a href="mailto:alex@example.com">Email</a></li>
        </ul>
      </div>
    </footer>
  </body>
</html>
```

**What the code does**

- **Lines 3-12**: The head. Line five is the viewport line from the responsive lesson. Lines seven to eleven load one stylesheet per part of the page: the base, the header and hero, about and projects, the bottom of the page, and the wide-screen rules.
- **Lines 14-23**: The header, with the container div, the name, and the nav.
- **Lines 25-42**: The hero: the label, the name, the pitch, the intro, two links with button classes, and the portrait.
- **Lines 43-66**: About: the story, and the skills card.
- **Lines 67-109**: The projects: a wrapping div with the class projects, and three article elements with the class card.
- **Lines 110-137**: The testimonial, the contact section, and the footer.

Before any CSS, the browser shows its default styles. Everything works, but the portrait fills the window and nothing looks designed.

![The starting point, with only the browser's default styles.](figures/fig-02.jpg)

*The starting point, with only the browser's default styles.*

Step one is the base that every other rule builds on: predictable box sizes, the font, the two main colors, the type scale, and a container that keeps content to a readable width.

```css
/* styles.css */
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  font-size: 1.0625rem;
  line-height: 1.6;
  color: #1d1b2f;
  background-color: #faf9fd;
}

img {
  display: block;
  max-width: 100%;
  height: auto;
}

h1,
h2,
h3 {
  margin: 0 0 1rem;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

h1 {
  font-size: clamp(2.75rem, 7vw, 4.25rem);
}

h2 {
  font-size: clamp(2rem, 4vw, 2.75rem);
}

h3 {
  font-size: 1.25rem;
}

p {
  margin: 0 0 1rem;
}

a {
  color: #5b4bc4;
}

.container,
main {
  max-width: 72rem;
  margin: 0 auto;
  padding: 0 1.5rem;
}

section {
  padding: 3.5rem 0;
}
```

**What the code does**

- **Lines 1-3**: Border-box sizing for every element, so a width includes its padding and border.
- **Lines 5-12**: The body sets what the page inherits: the system font stack, 17-pixel text, a line height of 1.6, ink for text, and paper for the background.
- **Lines 14-18**: Images become blocks and never grow wider than their container. This one rule tames the portrait.
- **Lines 20-38**: Headings share tight line height and slightly tighter letter spacing, which large text needs. The name and section titles use clamp, so they grow with the window between two limits.
- **Lines 40-46**: Paragraphs lose their top margin, so space only ever comes from below, and links take the indigo.
- **Lines 48-56**: The container and main share one rule: at most 72 rem wide, centered, with 1.5 rem of padding on each side. Every section gets 3.5 rem above and below.

The structure is unchanged, but the text is in the system font on an off-white page, the portrait fits, and the content has margins.

![After step one: font, colors, sizes, and page width.](figures/fig-03.jpg)

*After step one: font, colors, sizes, and page width.*

Step two styles the header and the hero. It uses two pseudo-classes, which have their own lesson soon: `:hover` matches an element while the pointer is over it, and `:focus-visible` matches it when it was reached with the keyboard.

```css
/* header-hero.css */
html {
  scroll-padding-top: 5rem;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: #faf9fd;
  border-bottom: 1px solid #e6e3f0;
}

.site-header .container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 4rem;
}

.brand {
  font-size: 1.125rem;
  font-weight: 700;
  color: #1d1b2f;
  text-decoration: none;
  white-space: nowrap;
}

.site-header nav {
  display: flex;
  gap: 0.25rem;
}

.site-header nav a {
  padding: 0.5rem 0.625rem;
  font-size: 0.9375rem;
  font-weight: 500;
  color: #55526b;
  text-decoration: none;
  border-radius: 8px;
}

.site-header nav a:hover {
  color: #1d1b2f;
  background-color: #efecfa;
}

a:focus-visible {
  outline: 3px solid #f2a65a;
  outline-offset: 3px;
}

.hero {
  display: grid;
  gap: 3rem;
  align-items: center;
  padding: 3rem 0 4rem;
}

.eyebrow {
  display: inline-block;
  margin-bottom: 1.25rem;
  padding: 0.25rem 0.875rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: #5b4bc4;
  background-color: #efecfa;
  border-radius: 999px;
}

.pitch {
  max-width: 24ch;
  font-size: clamp(1.375rem, 3vw, 1.75rem);
  font-weight: 500;
  line-height: 1.35;
}

.intro {
  max-width: 34rem;
  color: #55526b;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2rem;
}

.button {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid transparent;
  border-radius: 999px;
}

.button.primary {
  color: #ffffff;
  background-color: #5b4bc4;
  box-shadow: 0 1px 2px rgb(29 27 47 / 0.12), 0 8px 20px rgb(91 75 196 / 0.28);
}

.button.primary:hover {
  background-color: #4a3bb0;
}

.button.secondary {
  color: #1d1b2f;
  background-color: #ffffff;
  border-color: #dcd8ea;
}

.button.secondary:hover {
  color: #5b4bc4;
  border-color: #5b4bc4;
}

.portrait {
  width: 100%;
  max-width: 26rem;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border: 10px solid #ffffff;
  border-radius: 16px;
  box-shadow: 16px 16px 0 #fbe3cb, 0 30px 60px rgb(91 75 196 / 0.18);
}
```

**What the code does**

- **Lines 1-3**: Scroll padding keeps a menu jump from hiding a section heading under the sticky header.
- **Lines 5-11**: The header sticks to the top of the window. A solid paper background hides the page scrolling under it, and a hairline marks its edge.
- **Lines 13-19**: Inside, the container is a flex row: the name at one end, the links at the other, centered on one line at least four rem tall.
- **Lines 21-27**: The name reads as a logo: bold, ink, no underline, and never broken over two lines.
- **Lines 29-46**: The links are quiet gray, with a little padding and rounded corners, so the hover state can show a soft indigo background.
- **Lines 48-51**: Any link reached with the keyboard gets a thick warm outline, set slightly away from it. Never remove focus styles; keyboard users depend on them.
- **Lines 53-58**: The hero is a grid with one column for now, with generous space around it.
- **Lines 60-69**: The eyebrow is a small indigo pill above the name.
- **Lines 71-81**: The pitch is large and narrow, at most 24 characters a line; the intro is softer ink.
- **Lines 83-97**: The two links sit in a wrapping flex row. Every button is a pill with padding and no underline.
- **Lines 99-118**: The primary button is solid indigo with a soft indigo shadow, darker on hover. The secondary button is white with a hairline border that turns indigo on hover.
- **Lines 120-128**: The portrait is a square, cropped with object-fit cover, inside a white frame with rounded corners. Two shadows: a solid warm block offset to the lower right, and a soft indigo glow.

The top of the page now looks designed. This window is narrower than 720 pixels, so it shows the phone layout: the text first, the framed portrait under it.

![After step two: a sticky header and the hero, phone layout.](figures/fig-04.jpg)

*After step two: a sticky header and the hero, phone layout.*

Press the Tab key five times and the keyboard reaches See my work. The warm focus ring shows exactly where you are, which is what a visitor without a mouse needs.

![The primary button, reached with the keyboard.](figures/fig-05.jpg)

*The primary button, reached with the keyboard.*

Step three styles the about section and the project cards. The skills become pills, the skills list sits in a white card, and each project becomes a card with an image top, a pill tag, and a link pinned to its bottom.

```css
/* about-projects.css */
.about {
  display: grid;
  gap: 2rem;
}

.about p {
  max-width: 62ch;
  color: #55526b;
}

.skills-card {
  padding: 2rem;
  background-color: #ffffff;
  border: 1px solid #e6e3f0;
  border-radius: 16px;
  box-shadow: 0 1px 2px rgb(29 27 47 / 0.04), 0 12px 32px rgb(29 27 47 / 0.06);
}

.skills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0 0 1.5rem;
  padding: 0;
  list-style: none;
}

.skills li {
  padding: 0.375rem 0.875rem;
  font-size: 0.9375rem;
  font-weight: 500;
  background-color: #f3f1fa;
  border: 1px solid #e6e3f0;
  border-radius: 999px;
}

.skills-card .learning {
  margin: 0;
  padding-top: 1.25rem;
  font-size: 0.9375rem;
  border-top: 1px solid #e6e3f0;
}

.section-intro {
  max-width: 60ch;
  margin-bottom: 2.5rem;
  font-size: 1.125rem;
  color: #55526b;
}

.projects {
  display: grid;
  gap: 1.5rem;
}

.card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background-color: #ffffff;
  border: 1px solid #e6e3f0;
  border-radius: 16px;
  box-shadow: 0 1px 2px rgb(29 27 47 / 0.04), 0 8px 24px rgb(29 27 47 / 0.06);
}

.card:hover {
  border-color: #cfc8f3;
  box-shadow: 0 2px 4px rgb(29 27 47 / 0.06), 0 20px 40px rgb(91 75 196 / 0.18);
}

.card img {
  width: 100%;
  aspect-ratio: 8 / 5;
  object-fit: cover;
}

.card-body {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  padding: 1.5rem;
}

.tag {
  align-self: flex-start;
  margin-bottom: 0.75rem;
  padding: 0.125rem 0.625rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #5b4bc4;
  background-color: #efecfa;
  border-radius: 999px;
}

.card h3 {
  margin-bottom: 0.5rem;
}

.card p {
  color: #55526b;
}

.card-link {
  margin-top: auto;
  font-weight: 600;
  text-decoration: none;
}

.card-link:hover {
  text-decoration: underline;
}
```

**What the code does**

- **Lines 1-9**: About is a one-column grid for now. Its paragraphs stop at 62 characters a line and use soft ink.
- **Lines 11-17**: The skills card: white surface, a hairline border, 16-pixel corners, and two layered shadows, one tight and one wide and faint.
- **Lines 19-35**: The skills list is a wrapping flex row with no bullets and no indent, and each skill is a pale pill.
- **Lines 37-49**: A hairline separates the currently learning line, and the sentence under the projects heading gets a slightly larger size.
- **Lines 51-54**: The projects wrapper is a grid with a gap. No columns are defined, so it has one: the phone layout.
- **Lines 56-69**: The card: white, a hairline border, rounded corners, and soft shadows. Overflow hidden clips the image to the corners. On hover the border tints indigo and the shadow grows.
- **Lines 71-82**: The image fills the card's width at an eight by five shape, cropped by object-fit cover. The card body is a flex column that grows to fill the card.
- **Lines 84-93**: The tag is a small indigo pill. Align-self keeps it as wide as its word instead of the full card.
- **Lines 95-111**: The title, the softer description, and the link. Margin-top auto pushes the link to the bottom of the card, so links line up even when descriptions have different lengths.

Jump to the about section. The story runs in soft ink, and the six skills sit as pills in a white card with the learning note under a hairline.

![After step three: the about section, phone layout.](figures/fig-06.jpg)

*After step three: the about section, phone layout.*

Here is one card with the pointer over it. The image is clipped by the rounded corners, the tag is a pill, the link sits at the bottom, and the hover state shows as an indigo border and a deeper shadow.

![The Recipe Box card, hovered.](figures/fig-07.jpg)

*The Recipe Box card, hovered.*

Step four styles the bottom of the page: the testimonial on an indigo panel, the contact section on an ink panel with the warm button, and a quiet footer.

```css
/* contact-footer.css */
.testimonial {
  margin: 2rem 0;
  padding: 2.5rem 1.5rem;
  color: #ffffff;
  background-color: #5b4bc4;
  border-radius: 16px;
}

.testimonial blockquote {
  max-width: 48ch;
  margin: 0;
  padding-left: 1.5rem;
  font-size: clamp(1.25rem, 2.5vw, 1.625rem);
  font-weight: 500;
  line-height: 1.45;
  border-left: 4px solid #f2a65a;
}

.quote-author {
  margin: 1.5rem 0 0;
  padding-left: 1.75rem;
  color: #dcd6fb;
}

.contact {
  margin: 4rem 0;
  padding: 3rem 1.5rem;
  text-align: center;
  color: #ffffff;
  background-color: #1d1b2f;
  border-radius: 16px;
}

.contact p {
  max-width: 46ch;
  margin: 0 auto 2rem;
  color: #c9c6da;
}

.button.warm {
  color: #1d1b2f;
  background-color: #f2a65a;
}

.button.warm:hover {
  background-color: #f5b979;
}

.site-footer {
  padding: 2rem 0;
  font-size: 0.9375rem;
  color: #6b6880;
  border-top: 1px solid #e6e3f0;
}

.site-footer .container {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.site-footer p {
  margin: 0;
}

.social {
  display: flex;
  gap: 1.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.social a {
  font-weight: 500;
  color: #55526b;
  text-decoration: none;
}

.social a:hover {
  color: #5b4bc4;
}
```

**What the code does**

- **Lines 1-7**: The testimonial is a panel: white text on indigo, with rounded corners.
- **Lines 9-23**: The quotation is larger, at most 48 characters a line, with a warm line down its left side. The name under it is lighter indigo, lined up with the quote.
- **Lines 25-38**: Contact is the darkest panel on the page, ink with centered white text, so the eye lands on it last. Its paragraph is a soft gray and kept narrow.
- **Lines 40-47**: The warm button: ink text on the warm accent, a little lighter on hover. It is the only warm button on the page.
- **Lines 49-66**: The footer: smaller, softer text above a hairline, laid out as a wrapping flex row.
- **Lines 68-84**: The profile links lose their bullets and sit in a row, turning indigo on hover.

Jump to Contact. The quote sits on indigo with its warm line, the contact panel is dark with one warm button, and the footer closes the page quietly.

![After step four: testimonial, contact, and footer, phone layout.](figures/fig-08.jpg)

*After step four: testimonial, contact, and footer, phone layout.*

Step five is the wide screen. Every rule so far is the phone layout, and it stays true everywhere unless this one media query says otherwise.

```css
/* wide.css */
@media (min-width: 720px) {
  section {
    padding: 4.5rem 0;
  }

  .hero {
    grid-template-columns: 7fr 5fr;
    gap: 4rem;
    padding: 5rem 0 6rem;
  }

  .about {
    grid-template-columns: 3fr 2fr;
    gap: 4rem;
    align-items: start;
  }

  .projects {
    grid-template-columns: repeat(3, 1fr);
  }

  .testimonial,
  .contact {
    padding: 4rem;
  }
}
```

**What the code does**

- **Line 1**: Everything inside applies only when the window is at least 720 pixels wide.
- **Lines 2-4**: Sections get more room above and below.
- **Lines 6-10**: The hero gets two columns, seven parts text to five parts portrait, with more space around it.
- **Lines 12-16**: About becomes two columns too: the story on the left, the skills card on the right, both starting at the top.
- **Lines 18-20**: Three equal columns of cards. This line is the whole difference between the phone cards and the desktop cards.
- **Lines 22-25**: The two panels get more padding on every side.

The same files at two widths. At 390 pixels the hero is stacked; at 1280 pixels the text and the framed portrait sit side by side.

![One page, two widths: a phone on the left and a laptop on the right.](figures/fig-09.jpg)

*One page, two widths: a phone on the left and a laptop on the right.*

The projects at the same two widths: one column of cards on the phone, three columns on the laptop, with the View project links lined up along the bottom.

![The cards: one column on a phone, three on a wide screen.](figures/fig-10.jpg)

*The cards: one column on a phone, three on a wide screen.*

And the page from the top on a laptop: the sticky header, the hero, the about section with its skills card, and the project cards.

![The finished portfolio on a wide screen, from the top.](figures/fig-11.jpg)

*The finished portfolio on a wide screen, from the top.*

The bottom of the same page, after clicking Contact: the end of the project cards, the testimonial panel, the contact panel, and the footer.

![The bottom of the finished portfolio on a wide screen.](figures/fig-12.jpg)

*The bottom of the finished portfolio on a wide screen.*

## Try it yourself

Make the portfolio yours. Replace the content with your own, then choose your own brand color and change it in every place the indigo `#5b4bc4` appears: count them first, because you will meet this problem again. Then narrow the browser window slowly from wide to phone size and check that nothing is cut off and no horizontal scrollbar appears at any width.

## Common mistakes

- Writing the desktop layout first and then undoing it for phones. You end up with more rules and more overrides. Start with one column, then add the wide layout inside `min-width` media queries.
- Removing the focus outline because it looks untidy. Keyboard users then cannot see where they are. Style it with `:focus-visible` instead of deleting it.
- Choosing sizes and colors one rule at a time. A page with eleven slightly different grays and spacings looks unplanned even when every rule is fine on its own. Pick from the palette and the scales.

## What's next

- Decide the palette, the type scale, and the spacing scale first; the CSS then repeats those few decisions.
- Polish comes from small details: layered soft shadows, rounded corners, pill tags, and visible hover and focus states.
- Write the phone layout as the default and put the wide-screen changes in one `min-width` media query.

Your cards change when the whole window gets wider. The next lesson makes a component respond to the space it is actually given, wherever it is placed, and makes type and spacing scale smoothly instead of jumping at a breakpoint.

---

The code from this lesson is in this folder: [`about-projects.css`](about-projects.css), [`contact-footer.css`](contact-footer.css), [`header-hero.css`](header-hero.css), [`index.html`](index.html), [`styles.css`](styles.css), [`wide.css`](wide.css).

← [Responsive design](../../3-css/41-responsive-design) · [Contents](../../README.md) · [Container queries and fluid layout](../../3-css/43-container-queries-and-fluid-layout) →
