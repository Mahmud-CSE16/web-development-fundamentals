# Portfolio project: converting to TypeScript

Lesson 93 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/93-portfolio-in-typescript)

[![Watch the video: Portfolio project: converting to TypeScript](figures/video.jpg)](https://www.youtube.com/watch?v=1jb8veUyEDA)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=1jb8veUyEDA)** · 16 min · available from 4 March 2027, 00:00 UTC

> In this lesson you'll convert your portfolio's script to TypeScript, type the project data, and let the compiler find the mistakes for you.

## What you'll learn

- Convert a working script to TypeScript by renaming it and reading the compiler's list
- Sort a long list of type errors into a few kinds and fix one kind at a time
- Describe the project data with a `Project` interface and a union for the tag
- Type DOM lookups and event handlers so a missing element cannot slip through
- Confirm the result with a clean `tsc` run and a working page

## Concept

Converting a script to TypeScript is not a rewrite. The JavaScript you wrote is already valid TypeScript with the types missing. So the method is a loop: rename the file, ask the compiler what it cannot be sure about, fix one kind of problem, and ask again until the list is empty.

```mermaid
flowchart LR
  A[app.js] --> B[Rename to app.ts]
  B --> C[Run tsc]
  C --> D{Any errors?}
  D -- yes --> E[Fix one kind, run again]
  D -- no --> F([Converted])
```

*The loop. The compiler writes your to-do list.*

A browser cannot run a `.ts` file, so the page never loads `app.ts`. It keeps loading `app.js`. The TypeScript file is the one you edit and check, and the JavaScript file is the same code with the types removed. In this lesson that removal is done by hand, so you can see that nothing else changes.

```mermaid
flowchart LR
  A[app.ts: you edit this] --> B(tsc checks it)
  A --> C[Remove the types]
  C --> D[app.js]
  D --> E([The browser runs it])
```

*One source file, two jobs: checked by tsc, run as plain JavaScript.*

The first run of the compiler on a real script prints a long list, and that is normal. Read it for kinds, not for lines. A script that works with a page almost always produces the same three.

| Error says                                  | What it means                          | The fix                       |
|---------------------------------------------|----------------------------------------|-------------------------------|
| Parameter implicitly has an `any` type      | Nobody said what this parameter is     | Annotate the parameter        |
| Is possibly `null`                          | The element may not be on the page     | Check before using it         |
| Property does not exist on type `Element`   | TypeScript does not know which element | Say which element type it is  |

The project data gets a type of its own. A `Project` is an object with five properties, and one of them, the tag, is not any string. It is one of exactly three strings. A union of string values says that, and from then on a misspelled tag is an error in your editor instead of an empty page.

| Property | Type     | Example                                |
|----------|----------|----------------------------------------|
| `title`  | `string` | `"Recipe Box"`                         |
| `tag`    | `Tag`    | `"HTML"`, `"CSS"` or `"JavaScript"`    |
| `image`  | `string` | `"images/project-recipes.jpg"`         |
| `text` and `alt` | `string` | A sentence, and a description of the picture |

The DOM errors all come from one fact: `querySelector` cannot promise that it found anything. Checking for `null` after every lookup works, but this script looks up eight elements. One small function can do the lookup, do the check, and hand back an element that is guaranteed to exist.

```mermaid
flowchart TD
  A["getElement('#contact-form')"] --> B[querySelector looks]
  B --> C{Found?}
  C -- yes --> D([Return it, typed])
  C -- no --> E([Throw an error naming the selector])
```

*One function owns the null check, so the rest of the script does not repeat it.*

## Code

The starter is the finished portfolio from the JavaScript project: the same page, the same seven stylesheets, and the same script. The page loads `app.js`.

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
    <link rel="stylesheet" href="interactive.css">
    <link rel="stylesheet" href="dark.css">
    <script src="app.js" defer></script>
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
        <button type="button" id="theme-toggle">Dark theme</button>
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
        <div class="filters">
          <button type="button" class="active" data-tag="All">All</button>
          <button type="button" data-tag="HTML">HTML</button>
          <button type="button" data-tag="CSS">CSS</button>
          <button type="button" data-tag="JavaScript">JavaScript</button>
        </div>
        <div class="projects"></div>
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
        <div>
          <h2>Let's build something together</h2>
          <p>Need a website for your business, or a junior developer on your
            team? Send me a line. I reply within a day.</p>
          <p>Prefer email? Write to
            <a href="mailto:alex@example.com">alex@example.com</a>.</p>
        </div>
        <form id="contact-form" novalidate>
          <label for="name">Name</label>
          <input type="text" id="name" name="name">
          <p class="error" id="name-error"></p>
          <label for="email">Email</label>
          <input type="email" id="email" name="email">
          <p class="error" id="email-error"></p>
          <label for="message">Message</label>
          <textarea id="message" name="message" rows="4"></textarea>
          <p class="error" id="message-error"></p>
          <button type="submit" class="button primary">Send message</button>
          <p id="form-status"></p>
        </form>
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

- **Lines 3-15**: The head loads the seven stylesheets and app.js, with defer.
- **Lines 17-27**: The header, with the theme button, id theme-toggle.
- **Lines 71-82**: The projects section: four filter buttons with data-tag attributes, and the empty div the script fills.
- **Lines 92-113**: The contact section with the form the script validates.

The seven stylesheets are unchanged from the JavaScript project. The script never touches them, so this lesson does not either.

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

- **Lines 1-56**: The base: fonts, colors, the type scale, and the container.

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

- **Lines 1-128**: The sticky header, the hero, the buttons, and the framed portrait.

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

- **Lines 1-111**: About, the skills card, and the project cards.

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

- **Lines 1-84**: The testimonial, the contact panel, and the footer.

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

- **Lines 1-26**: Two and three columns from 720 pixels.

```css
/* interactive.css */
/* the theme button */
.site-header .container {
  flex-wrap: wrap;
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
}

.brand {
  margin-right: auto;
}

.site-header nav {
  order: 3;
  width: 100%;
  margin-left: -0.625rem;
}

#theme-toggle {
  padding: 0.375rem 0.875rem;
  font: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  color: #1d1b2f;
  background-color: #ffffff;
  border: 1px solid #dcd8ea;
  border-radius: 999px;
  cursor: pointer;
}

#theme-toggle:hover {
  border-color: #5b4bc4;
}

/* the filter buttons */
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2rem;
}

.filters button {
  padding: 0.5rem 1.125rem;
  font: inherit;
  font-size: 0.9375rem;
  font-weight: 600;
  color: #55526b;
  background-color: #ffffff;
  border: 1px solid #dcd8ea;
  border-radius: 999px;
  cursor: pointer;
}

.filters button:hover {
  color: #5b4bc4;
  border-color: #5b4bc4;
}

.filters button.active {
  color: #ffffff;
  background-color: #5b4bc4;
  border-color: #5b4bc4;
}

button:focus-visible {
  outline: 3px solid #f2a65a;
  outline-offset: 3px;
}

/* the contact form */
.contact {
  display: grid;
  gap: 2.5rem;
  text-align: left;
}

.contact p {
  margin: 0 0 1rem;
}

.contact a {
  color: #f2a65a;
}

#contact-form {
  padding: 1.5rem;
  color: #1d1b2f;
  background-color: #ffffff;
  border-radius: 16px;
}

#contact-form label {
  display: block;
  margin-bottom: 0.375rem;
  font-size: 0.9375rem;
  font-weight: 600;
}

#contact-form input,
#contact-form textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  font: inherit;
  color: #1d1b2f;
  background-color: #faf9fd;
  border: 1px solid #dcd8ea;
  border-radius: 10px;
}

#contact-form input:focus,
#contact-form textarea:focus {
  border-color: #5b4bc4;
  outline: 3px solid #e3defb;
}

#contact-form .invalid {
  border-color: #c2410c;
  background-color: #fff7f2;
}

#contact-form .error {
  min-height: 1.5rem;
  margin: 0.25rem 0 0.75rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: #c2410c;
}

#contact-form .button {
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

#form-status {
  margin: 1rem 0 0;
  font-weight: 600;
  color: #15803d;
}

@media (min-width: 720px) {
  .site-header nav {
    order: 0;
    width: auto;
    margin-left: 0;
  }

  #contact-form {
    padding: 2rem;
  }

  .contact {
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
    padding: 4rem;
  }
}
```

**What the code does**

- **Lines 1-158**: The theme button, the filter pills, and the form card.

```css
/* dark.css */
.dark {
  color-scheme: dark;
}

.dark body {
  color: #ecebf5;
  background-color: #14121f;
}

.dark .site-header {
  background-color: #14121f;
  border-color: #2a2740;
}

.dark .brand,
.dark .learning strong {
  color: #ecebf5;
}

.dark .site-header nav a,
.dark .intro,
.dark .about p,
.dark .section-intro,
.dark .card p,
.dark .social a {
  color: #b5b2c9;
}

.dark .site-header nav a:hover {
  color: #ffffff;
  background-color: #24213a;
}

.dark a,
.dark .tag,
.dark .eyebrow {
  color: #b9adff;
}

.dark .tag,
.dark .eyebrow {
  background-color: #262046;
}

.dark .button.primary {
  color: #ffffff;
  background-color: #6a5ae0;
  box-shadow: 0 8px 24px rgb(106 90 224 / 0.35);
}

.dark .button.secondary,
.dark #theme-toggle,
.dark .filters button {
  color: #ecebf5;
  background-color: #1c1a2b;
  border-color: #353150;
}

.dark .filters button.active {
  background-color: #6a5ae0;
  border-color: #6a5ae0;
}

.dark .portrait {
  border-color: #1c1a2b;
  box-shadow: 16px 16px 0 #2a2350, 0 30px 60px rgb(0 0 0 / 0.4);
}

.dark .card,
.dark .skills-card {
  background-color: #1c1a2b;
  border-color: #2e2a44;
  box-shadow: none;
}

.dark .card:hover {
  border-color: #6a5ae0;
}

.dark .skills li {
  background-color: #24213a;
  border-color: #353150;
}

.dark .skills-card .learning {
  border-color: #2e2a44;
}

.dark .testimonial {
  background-color: #3d3196;
}

.dark .contact {
  background-color: #1c1a2b;
  border: 1px solid #2e2a44;
}

.dark #contact-form {
  color: #ecebf5;
  background-color: #24213a;
}

.dark #contact-form input,
.dark #contact-form textarea {
  color: #ecebf5;
  background-color: #14121f;
  border-color: #3a3654;
}

.dark #contact-form .invalid {
  border-color: #fb8a5c;
  background-color: #2a1a1a;
}

.dark #contact-form .error {
  color: #fdab86;
}

.dark #form-status {
  color: #6ee7a0;
}

.dark .site-footer {
  color: #8f8ba6;
  border-color: #2a2740;
}
```

**What the code does**

- **Lines 1-126**: The dark theme: every rule starts with the class dark.

Here is the script as you finished it, with one change: a mistake is hiding in it, the kind that creeps in when data is edited by hand. Do not look for it yet.

```javascript
// app.js
const themeToggle = document.querySelector("#theme-toggle");

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.classList.toggle("dark");
  themeToggle.textContent = isDark ? "Light theme" : "Dark theme";
});

const projects = [
  {
    title: "Recipe Box",
    text: "A page that collects family recipes, with a photo for every dish.",
    tag: "HTML",
    image: "images/project-recipes.jpg",
    alt: "Recipe Box on a laptop in a kitchen, showing six dishes",
  },
  {
    title: "Weather Now",
    text: "A forecast page that works on any screen, from phone to monitor.",
    tag: "CSS",
    image: "images/project-weather.jpg",
    alt: "Weather Now on a phone and a laptop, showing a sunny week",
  },
  {
    title: "Quick Notes",
    text: "A notes app that remembers what you typed, even after you close it.",
    tag: "Javascript",
    image: "images/project-notes.jpg",
    alt: "Quick Notes on a laptop, showing six colorful sticky notes",
  },
];

const projectList = document.querySelector(".projects");

function createCard(project) {
  const image = document.createElement("img");
  image.src = project.image;
  image.alt = project.alt;
  image.width = 800;
  image.height = 500;

  const tag = document.createElement("p");
  tag.className = "tag";
  tag.textContent = project.tag;

  const title = document.createElement("h3");
  title.textContent = project.title;

  const text = document.createElement("p");
  text.textContent = project.text;

  const link = document.createElement("a");
  link.className = "card-link";
  link.href = "#";
  link.textContent = "View project →";

  const body = document.createElement("div");
  body.className = "card-body";
  body.append(tag, title, text, link);

  const card = document.createElement("article");
  card.className = "card";
  card.append(image, body);
  return card;
}

function renderProjects(tag) {
  const shown =
    tag === "All" ? projects : projects.filter((project) => project.tag === tag);
  projectList.replaceChildren(...shown.map(createCard));
}

renderProjects("All");

const filters = document.querySelector(".filters");

filters.addEventListener("click", (event) => {
  const button = event.target;
  if (!button.matches("button")) return;
  filters.querySelector(".active").classList.remove("active");
  button.classList.add("active");
  renderProjects(button.dataset.tag);
});

const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const checks = {
  name: (text) => (text.length >= 2 ? "" : "Please enter your name."),
  email: (text) =>
    emailPattern.test(text) ? "" : "Please enter an email, like sam@example.com.",
  message: (text) =>
    text.length >= 10 ? "" : "Please write at least 10 characters.",
};

function validateField(field) {
  const message = checks[field.name](field.value.trim());
  document.querySelector(`#${field.name}-error`).textContent = message;
  field.classList.toggle("invalid", message !== "");
  return message === "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = [...form.querySelectorAll("input, textarea")];
  const results = fields.map(validateField);
  if (results.includes(false)) {
    formStatus.textContent = "";
    return;
  }
  formStatus.textContent = "Thanks. Your message is ready to send.";
  form.reset();
});
```

**What the code does**

- **Lines 1-6**: The theme switch: a click toggles the class dark on the html element and relabels the button.
- **Lines 8-30**: The data: three projects with a title, a line of text, a tag, an image path, and alt text.
- **Lines 32-72**: createCard builds one card; renderProjects draws the cards for a tag, and all of them on load.
- **Lines 74-82**: One listener on the filter group moves the active class and redraws the cards.
- **Lines 84-113**: The checks, validateField, and the submit listener for the contact form.

The page works. On a laptop it is the portfolio from the JavaScript project: the header, the hero, and the photo, exactly as before.

![The starting point, the finished portfolio from the JavaScript project.](figures/fig-04.jpg)

*The starting point, the finished portfolio from the JavaScript project.*

Now jump to the projects and click the JavaScript filter. The list goes empty, although Quick Notes is a JavaScript project. No error appeared anywhere. That is the hidden mistake, and JavaScript has no way to tell you about it.

![After clicking JavaScript, nothing is listed, and nothing complains.](figures/fig-05.jpg)

*After clicking JavaScript, nothing is listed, and nothing complains.*

Start the conversion. Copy the script to `app.ts` without changing a character, and run the compiler in strict mode. `--noEmit` means check only, write no files.

```bash
# convert.sh
cp app.js app.ts
npx -y -p typescript@7.0.2 tsc --noEmit --strict app.ts
```

**What the code does**

- **Line 1**: Copy app.js to a new file named app.ts. The contents are identical.
- **Line 2**: Run the TypeScript compiler on it, in strict mode, checking only.
- **Output**: Twenty-six lines, each the file, the line and column, a code, and a sentence. Seven say something implicitly has an any type: project, tag, field, the three text parameters, and the checks lookup. Fifteen say something is possibly null, every one an element the script looked up or something reached through one. Four say a property does not exist: matches, classList, and dataset on an EventTarget, and reset on an Element. Three kinds, and nothing about the filter bug yet.

**Output**

```text
app.ts(3,1): error TS18047: 'themeToggle' is possibly 'null'.
app.ts(5,3): error TS18047: 'themeToggle' is possibly 'null'.
app.ts(34,21): error TS7006: Parameter 'project' implicitly has an 'any' type.
app.ts(66,25): error TS7006: Parameter 'tag' implicitly has an 'any' type.
app.ts(69,3): error TS18047: 'projectList' is possibly 'null'.
app.ts(76,1): error TS18047: 'filters' is possibly 'null'.
app.ts(78,8): error TS18047: 'button' is possibly 'null'.
app.ts(78,15): error TS2339: Property 'matches' does not exist on type 'EventTarget'.
app.ts(79,3): error TS18047: 'filters' is possibly 'null'.
app.ts(79,3): error TS2531: Object is possibly 'null'.
app.ts(80,3): error TS18047: 'button' is possibly 'null'.
app.ts(80,10): error TS2339: Property 'classList' does not exist on type 'EventTarget'.
app.ts(81,18): error TS18047: 'button' is possibly 'null'.
app.ts(81,25): error TS2339: Property 'dataset' does not exist on type 'EventTarget'.
app.ts(89,10): error TS7006: Parameter 'text' implicitly has an 'any' type.
app.ts(90,11): error TS7006: Parameter 'text' implicitly has an 'any' type.
app.ts(92,13): error TS7006: Parameter 'text' implicitly has an 'any' type.
app.ts(96,24): error TS7006: Parameter 'field' implicitly has an 'any' type.
app.ts(97,19): error TS7053: Element implicitly has an 'any' type because expression of type 'any' can't be used to index type '{ name: (text: any) => "" | "Please enter your name."; email: (text: any) => "" | "Please enter an email, like sam@example.com."; message: (text: any) => "" | "Please write at least 10 characters."; }'.
app.ts(98,3): error TS2531: Object is possibly 'null'.
app.ts(103,1): error TS18047: 'form' is possibly 'null'.
app.ts(105,22): error TS18047: 'form' is possibly 'null'.
app.ts(108,5): error TS18047: 'formStatus' is possibly 'null'.
app.ts(111,3): error TS18047: 'formStatus' is possibly 'null'.
app.ts(112,3): error TS18047: 'form' is possibly 'null'.
app.ts(112,8): error TS2339: Property 'reset' does not exist on type 'Element'.
```

Fix the first kind, and describe the data while you are there. `Tag` is a union of the three allowed strings, `Project` is the shape of one entry, the checks object gets an index signature, and every function says what it takes and what it returns. The rest of the file is untouched.

```typescript
// app.ts
const themeToggle = document.querySelector("#theme-toggle");

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.classList.toggle("dark");
  themeToggle.textContent = isDark ? "Light theme" : "Dark theme";
});

type Tag = "HTML" | "CSS" | "JavaScript";

interface Project {
  title: string;
  text: string;
  tag: Tag;
  image: string;
  alt: string;
}

const projects: Project[] = [
  {
    title: "Recipe Box",
    text: "A page that collects family recipes, with a photo for every dish.",
    tag: "HTML",
    image: "images/project-recipes.jpg",
    alt: "Recipe Box on a laptop in a kitchen, showing six dishes",
  },
  {
    title: "Weather Now",
    text: "A forecast page that works on any screen, from phone to monitor.",
    tag: "CSS",
    image: "images/project-weather.jpg",
    alt: "Weather Now on a phone and a laptop, showing a sunny week",
  },
  {
    title: "Quick Notes",
    text: "A notes app that remembers what you typed, even after you close it.",
    tag: "Javascript",
    image: "images/project-notes.jpg",
    alt: "Quick Notes on a laptop, showing six colorful sticky notes",
  },
];

const projectList = document.querySelector(".projects");

function createCard(project: Project): HTMLElement {
  const image = document.createElement("img");
  image.src = project.image;
  image.alt = project.alt;
  image.width = 800;
  image.height = 500;

  const tag = document.createElement("p");
  tag.className = "tag";
  tag.textContent = project.tag;

  const title = document.createElement("h3");
  title.textContent = project.title;

  const text = document.createElement("p");
  text.textContent = project.text;

  const link = document.createElement("a");
  link.className = "card-link";
  link.href = "#";
  link.textContent = "View project →";

  const body = document.createElement("div");
  body.className = "card-body";
  body.append(tag, title, text, link);

  const card = document.createElement("article");
  card.className = "card";
  card.append(image, body);
  return card;
}

function renderProjects(tag: string): void {
  const shown =
    tag === "All" ? projects : projects.filter((project) => project.tag === tag);
  projectList.replaceChildren(...shown.map(createCard));
}

renderProjects("All");

const filters = document.querySelector(".filters");

filters.addEventListener("click", (event) => {
  const button = event.target;
  if (!button.matches("button")) return;
  filters.querySelector(".active").classList.remove("active");
  button.classList.add("active");
  renderProjects(button.dataset.tag);
});

const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const checks: { [field: string]: (text: string) => string } = {
  name: (text) => (text.length >= 2 ? "" : "Please enter your name."),
  email: (text) =>
    emailPattern.test(text) ? "" : "Please enter an email, like sam@example.com.",
  message: (text) =>
    text.length >= 10 ? "" : "Please write at least 10 characters.",
};

type Field = HTMLInputElement | HTMLTextAreaElement;

function validateField(field: Field): boolean {
  const message = checks[field.name](field.value.trim());
  document.querySelector(`#${field.name}-error`).textContent = message;
  field.classList.toggle("invalid", message !== "");
  return message === "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = [...form.querySelectorAll("input, textarea")];
  const results = fields.map(validateField);
  if (results.includes(false)) {
    formStatus.textContent = "";
    return;
  }
  formStatus.textContent = "Thanks. Your message is ready to send.";
  form.reset();
});
```

**What the code does**

- **Line 8**: A type named Tag. A value of this type must be exactly one of these three strings.
- **Lines 10-16**: The shape of one project: four plain strings, and a tag that has to be a Tag.
- **Line 18**: The array is a list of Project, so every entry in it is checked against that shape.
- **Line 44**: createCard takes a Project and returns an HTML element.
- **Line 76**: renderProjects takes a string and returns nothing, written as void.
- **Line 98**: The checks object has an index signature: any string key, and every value a function from a string to a string. The three text parameters are typed by it.
- **Lines 106-108**: A Field is an input or a textarea, and validateField takes one and returns a boolean.

Run the same check again. The `any` errors should be gone, and the DOM errors should still be there.

```bash
# check.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict app.ts
```

**What the code does**

- **Line 1**: The same command as before, on the edited file.
- **Output**: The any errors are gone, and two new ones appeared. Line thirty-six: type Javascript, with a small s, is not assignable to type Tag. Did you mean JavaScript? That is the bug behind the empty list. The data said Javascript, the button said JavaScript, and the two never matched. The other new one is on line one hundred eighteen: map hands validateField a plain Element, and validateField now says it needs a Field. The rest are the DOM errors from before.

**Output**

```text
app.ts(3,1): error TS18047: 'themeToggle' is possibly 'null'.
app.ts(5,3): error TS18047: 'themeToggle' is possibly 'null'.
app.ts(36,5): error TS2820: Type '"Javascript"' is not assignable to type 'Tag'. Did you mean '"JavaScript"'?
app.ts(79,3): error TS18047: 'projectList' is possibly 'null'.
app.ts(86,1): error TS18047: 'filters' is possibly 'null'.
app.ts(88,8): error TS18047: 'button' is possibly 'null'.
app.ts(88,15): error TS2339: Property 'matches' does not exist on type 'EventTarget'.
app.ts(89,3): error TS18047: 'filters' is possibly 'null'.
app.ts(89,3): error TS2531: Object is possibly 'null'.
app.ts(90,3): error TS18047: 'button' is possibly 'null'.
app.ts(90,10): error TS2339: Property 'classList' does not exist on type 'EventTarget'.
app.ts(91,18): error TS18047: 'button' is possibly 'null'.
app.ts(91,25): error TS2339: Property 'dataset' does not exist on type 'EventTarget'.
app.ts(110,3): error TS2531: Object is possibly 'null'.
app.ts(115,1): error TS18047: 'form' is possibly 'null'.
app.ts(117,22): error TS18047: 'form' is possibly 'null'.
app.ts(118,30): error TS2345: Argument of type '(field: Field) => boolean' is not assignable to parameter of type '(value: Element, index: number, array: Element[]) => boolean'.
  Types of parameters 'field' and 'value' are incompatible.
    Type 'Element' is not assignable to type 'Field'.
      Type 'Element' is missing the following properties from type 'HTMLTextAreaElement': autocomplete, cols, defaultValue, dirName, and 161 more.
app.ts(120,5): error TS18047: 'formStatus' is possibly 'null'.
app.ts(123,3): error TS18047: 'formStatus' is possibly 'null'.
app.ts(124,3): error TS18047: 'form' is possibly 'null'.
app.ts(124,8): error TS2339: Property 'reset' does not exist on type 'Element'.
```

Now the DOM. `getElement` does the lookup and the `null` check in one place, and the name in angle brackets says which kind of element you expect back. The filter group's single listener becomes one listener per button, so each handler holds a typed button instead of the untyped `event.target`. The tag is corrected.

```typescript
// app.ts
function getElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (element === null) {
    throw new Error(`Nothing on the page matches ${selector}`);
  }
  return element;
}

const themeToggle = getElement<HTMLButtonElement>("#theme-toggle");

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.classList.toggle("dark");
  themeToggle.textContent = isDark ? "Light theme" : "Dark theme";
});

type Tag = "HTML" | "CSS" | "JavaScript";

interface Project {
  title: string;
  text: string;
  tag: Tag;
  image: string;
  alt: string;
}

const projects: Project[] = [
  {
    title: "Recipe Box",
    text: "A page that collects family recipes, with a photo for every dish.",
    tag: "HTML",
    image: "images/project-recipes.jpg",
    alt: "Recipe Box on a laptop in a kitchen, showing six dishes",
  },
  {
    title: "Weather Now",
    text: "A forecast page that works on any screen, from phone to monitor.",
    tag: "CSS",
    image: "images/project-weather.jpg",
    alt: "Weather Now on a phone and a laptop, showing a sunny week",
  },
  {
    title: "Quick Notes",
    text: "A notes app that remembers what you typed, even after you close it.",
    tag: "JavaScript",
    image: "images/project-notes.jpg",
    alt: "Quick Notes on a laptop, showing six colorful sticky notes",
  },
];

const projectList = getElement<HTMLElement>(".projects");

function createCard(project: Project): HTMLElement {
  const image = document.createElement("img");
  image.src = project.image;
  image.alt = project.alt;
  image.width = 800;
  image.height = 500;

  const tag = document.createElement("p");
  tag.className = "tag";
  tag.textContent = project.tag;

  const title = document.createElement("h3");
  title.textContent = project.title;

  const text = document.createElement("p");
  text.textContent = project.text;

  const link = document.createElement("a");
  link.className = "card-link";
  link.href = "#";
  link.textContent = "View project →";

  const body = document.createElement("div");
  body.className = "card-body";
  body.append(tag, title, text, link);

  const card = document.createElement("article");
  card.className = "card";
  card.append(image, body);
  return card;
}

function renderProjects(tag: string): void {
  const shown =
    tag === "All" ? projects : projects.filter((project) => project.tag === tag);
  projectList.replaceChildren(...shown.map(createCard));
}

renderProjects("All");

const filterButtons =
  document.querySelectorAll<HTMLButtonElement>(".filters button");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const active = getElement<HTMLButtonElement>(".filters .active");
    active.classList.remove("active");
    button.classList.add("active");
    renderProjects(button.dataset.tag ?? "All");
  });
});

const form = getElement<HTMLFormElement>("#contact-form");
const formStatus = getElement<HTMLElement>("#form-status");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const checks: { [field: string]: (text: string) => string } = {
  name: (text) => (text.length >= 2 ? "" : "Please enter your name."),
  email: (text) =>
    emailPattern.test(text) ? "" : "Please enter an email, like sam@example.com.",
  message: (text) =>
    text.length >= 10 ? "" : "Please write at least 10 characters.",
};

type Field = HTMLInputElement | HTMLTextAreaElement;

function validateField(field: Field): boolean {
  const message = checks[field.name](field.value.trim());
  getElement<HTMLElement>(`#${field.name}-error`).textContent = message;
  field.classList.toggle("invalid", message !== "");
  return message === "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = [...form.querySelectorAll<Field>("input, textarea")];
  const results = fields.map(validateField);
  if (results.includes(false)) {
    formStatus.textContent = "";
    return;
  }
  formStatus.textContent = "Thanks. Your message is ready to send.";
  form.reset();
});
```

**What the code does**

- **Lines 1-7**: getElement is a generic function. T is the element type the caller asks for. It throws an error naming the selector if nothing was found, and otherwise returns the element as a T, never null.
- **Line 9**: The theme button is looked up as an HTML button element, so both null errors on it are gone.
- **Line 44**: The spelling fix the compiler asked for: JavaScript with a capital S.
- **Line 50**: The project list, through getElement.
- **Lines 92-102**: querySelectorAll with HTML button element in angle brackets gives typed buttons, which have classList and dataset. Each button gets its own listener. A data attribute can be missing, so the tag is string or undefined, and the two question marks supply All in that case.
- **Lines 104-105**: The form and the status paragraph, each with its own element type. A form element has reset.
- **Line 120**: The error paragraph, through getElement.
- **Line 127**: querySelectorAll with Field in angle brackets returns fields, so map can hand each one to validateField.

One more run. This time the command is not expected to fail.

```bash
# check-clean.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict app.ts
```

**Output**

```text
(no output)
```

The compiler printed nothing, and for `tsc` nothing means no errors. Last step: the page needs JavaScript. This is `app.ts` with the types removed by hand: the `Tag`, `Project`, and `Field` declarations, every annotation after a colon, and every pair of angle brackets. No other line changed.

```javascript
// app.js
function getElement(selector) {
  const element = document.querySelector(selector);
  if (element === null) {
    throw new Error(`Nothing on the page matches ${selector}`);
  }
  return element;
}

const themeToggle = getElement("#theme-toggle");

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.classList.toggle("dark");
  themeToggle.textContent = isDark ? "Light theme" : "Dark theme";
});

const projects = [
  {
    title: "Recipe Box",
    text: "A page that collects family recipes, with a photo for every dish.",
    tag: "HTML",
    image: "images/project-recipes.jpg",
    alt: "Recipe Box on a laptop in a kitchen, showing six dishes",
  },
  {
    title: "Weather Now",
    text: "A forecast page that works on any screen, from phone to monitor.",
    tag: "CSS",
    image: "images/project-weather.jpg",
    alt: "Weather Now on a phone and a laptop, showing a sunny week",
  },
  {
    title: "Quick Notes",
    text: "A notes app that remembers what you typed, even after you close it.",
    tag: "JavaScript",
    image: "images/project-notes.jpg",
    alt: "Quick Notes on a laptop, showing six colorful sticky notes",
  },
];

const projectList = getElement(".projects");

function createCard(project) {
  const image = document.createElement("img");
  image.src = project.image;
  image.alt = project.alt;
  image.width = 800;
  image.height = 500;

  const tag = document.createElement("p");
  tag.className = "tag";
  tag.textContent = project.tag;

  const title = document.createElement("h3");
  title.textContent = project.title;

  const text = document.createElement("p");
  text.textContent = project.text;

  const link = document.createElement("a");
  link.className = "card-link";
  link.href = "#";
  link.textContent = "View project →";

  const body = document.createElement("div");
  body.className = "card-body";
  body.append(tag, title, text, link);

  const card = document.createElement("article");
  card.className = "card";
  card.append(image, body);
  return card;
}

function renderProjects(tag) {
  const shown =
    tag === "All" ? projects : projects.filter((project) => project.tag === tag);
  projectList.replaceChildren(...shown.map(createCard));
}

renderProjects("All");

const filterButtons = document.querySelectorAll(".filters button");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const active = getElement(".filters .active");
    active.classList.remove("active");
    button.classList.add("active");
    renderProjects(button.dataset.tag ?? "All");
  });
});

const form = getElement("#contact-form");
const formStatus = getElement("#form-status");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const checks = {
  name: (text) => (text.length >= 2 ? "" : "Please enter your name."),
  email: (text) =>
    emailPattern.test(text) ? "" : "Please enter an email, like sam@example.com.",
  message: (text) =>
    text.length >= 10 ? "" : "Please write at least 10 characters.",
};

function validateField(field) {
  const message = checks[field.name](field.value.trim());
  getElement(`#${field.name}-error`).textContent = message;
  field.classList.toggle("invalid", message !== "");
  return message === "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = [...form.querySelectorAll("input, textarea")];
  const results = fields.map(validateField);
  if (results.includes(false)) {
    formStatus.textContent = "";
    return;
  }
  formStatus.textContent = "Thanks. Your message is ready to send.";
  form.reset();
});
```

**What the code does**

- **Lines 1-7**: getElement without its type parameter. The null check stays, because it is ordinary JavaScript that runs in the browser.
- **Lines 16-38**: The data, with no annotation, and the corrected tag on Quick Notes.
- **Lines 82-91**: The buttons, without angle brackets. The two question marks stay; they are JavaScript too.
- **Lines 97-110**: The checks and validateField with bare names.

Click the JavaScript filter again, on the new script. Quick Notes is listed, and its pill now says JavaScript with a capital S.

![The same click after the conversion. The filter finds Quick Notes.](figures/fig-06.jpg)

*The same click after the conversion. The filter finds Quick Notes.*

The rest of the page behaves as it did before. One click on the theme button switches to the dark theme, on a phone and on a laptop.

![The dark theme, switched on by the typed click handler.](figures/fig-07.jpg)

*The dark theme, switched on by the typed click handler.*

And the form still answers. A name and an email address without an at sign get their messages, and the empty message box gets its own.

![The contact form, checked by the typed submit handler.](figures/fig-08.jpg)

*The contact form, checked by the typed submit handler.*

## Try it yourself

Add a fourth project to the array in `app.ts`, and give it the tag `"TypeScript"`. Run the check and read the error. Then fix it properly: add `"TypeScript"` to the `Tag` union and add a fourth filter button to the page. Finish by removing the types by hand into `app.js` and clicking your new button.

## Common mistakes

- Silencing the list with `any`. Writing `project: any` makes the error go away and the checking with it. The misspelled tag would never have been found.
- Fixing errors from the top of the list, one line at a time. Sort them into kinds first. Most of the twenty-six here disappeared with a few annotations and one small function.
- Editing `app.ts` and reloading the page. The browser loads `app.js`. Until the JavaScript file is updated, the page runs the old code.

## What's next

- Converting is a loop: rename the file, run `tsc`, fix one kind of error, and run it again until it prints nothing.
- A type for your data, with a union for values that come from a fixed set, turns a silent mistake into a compiler error.
- A lookup function that checks for `null` once gives the rest of the script elements it can trust.

Every value in this script was written by you, in the same file as its type. Data that arrives from somewhere else, such as a server, is a different matter, because the compiler never sees it. The next lesson types the result of a `fetch` call and shows what a type can and cannot promise about it.

---

The code from this lesson is in this folder: [`about-projects.css`](about-projects.css), [`app.js`](app.js), [`app.ts`](app.ts), [`contact-footer.css`](contact-footer.css), [`dark.css`](dark.css), [`header-hero.css`](header-hero.css), [`index.html`](index.html), [`interactive.css`](interactive.css), [`styles.css`](styles.css), [`wide.css`](wide.css).

← [Typing the DOM](../../5-typescript/92-typing-the-dom) · [Contents](../../README.md) · [Typing API data](../../5-typescript/94-typing-api-data) →
