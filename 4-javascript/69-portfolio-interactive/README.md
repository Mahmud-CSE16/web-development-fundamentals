# Portfolio project: making it interactive

Lesson 69 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/69-portfolio-interactive)

[![Watch the video: Portfolio project: making it interactive](figures/video.jpg)](https://www.youtube.com/watch?v=lM7ycOBQOiA)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=lM7ycOBQOiA)** · 18 min · available from 16 February 2027, 12:00 UTC

> In this lesson you'll bring your portfolio to life with a theme switch, project cards built from data, a filter, and a contact form that checks its input.

## What you'll learn

- Switch the whole page to a designed dark theme by toggling one class
- Render the project cards from an array of objects
- Filter the cards by tag with one listener on a group of buttons
- Validate the contact form and show each message under its field

## Concept

This project adds behavior to the portfolio you designed in the CSS project. The page and its five stylesheets are given as starters, unchanged, plus two small new stylesheets for the parts this lesson adds. All the new code goes into one file, `app.js`, in four steps, and the page works after every one of them.

```mermaid
flowchart LR
  A([Designed portfolio]) --> B[Theme toggle]
  B --> C[Cards from data]
  C --> D[Tag filter]
  D --> E[Form validation]
  E --> F([Interactive portfolio])
```

*Four steps, and a look at the page after each one.*

All four features follow the pattern from the events lesson: something happens, your code runs, and the page changes. Writing down the event and the change for each feature before typing any code is the plan for the whole file.

| Feature       | Event                       | What the script changes                |
|---------------|-----------------------------|----------------------------------------|
| Theme toggle  | `click` on a button         | One class on the `html` element        |
| Project cards | The page loads              | The children of `.projects`            |
| Tag filter    | `click` on a filter button  | The same children, from a shorter list |
| Contact form  | `submit` on the form        | The text under each field              |

The theme needs almost no JavaScript. A stylesheet named `dark.css` holds rules that all start with `.dark`, such as `.dark body` and `.dark .card`. None of them matches anything until the `html` element has the class `dark`. The script adds or removes that one class, and every rule switches on or off at once, like one light switch for a whole room.

```mermaid
flowchart LR
  A([Click the button]) --> B[Toggle the class dark on html]
  B --> C[Every .dark rule now matches]
  C --> D([The page repaints in the dark palette])
```

*JavaScript flips one class. CSS does the repainting.*

A good dark theme is designed, not inverted. Pure black with pure white text glares, and a brand color that works on white is too dark on a dark page. So each color gets a dark partner chosen for its job.

| Part        | Light       | Dark        |
|-------------|-------------|-------------|
| Page        | `#faf9fd`   | `#14121f`   |
| Text        | `#1d1b2f`   | `#ecebf5`   |
| Cards       | `#ffffff`   | `#1c1a2b`   |
| Brand text  | `#5b4bc4`   | `#b9adff`   |

The three project cards leave the HTML and become data. Each project is an object with the same five properties, and the page draws one card per object. Adding a fourth project later means adding one object to the array, with no HTML to copy. The choice of theme is not saved yet: reloading the page shows the light theme again, until the browser storage lesson.

| `title`     | `tag`        | `image`                       |
|-------------|--------------|-------------------------------|
| Recipe Box  | HTML         | `images/project-recipes.jpg`  |
| Weather Now | CSS          | `images/project-weather.jpg`  |
| Quick Notes | JavaScript   | `images/project-notes.jpg`    |

Each filter button carries the tag it stands for in an attribute named `data-tag`. Any attribute that starts with `data-` is yours to invent, and JavaScript reads it through the `dataset` property: `data-tag` becomes `button.dataset.tag`. One listener on the group of buttons reads the tag of whichever button was clicked and draws the matching cards.

| Button     | `dataset.tag`  | Cards drawn  |
|------------|----------------|--------------|
| All        | `"All"`        | All three    |
| HTML       | `"HTML"`       | Recipe Box   |
| CSS        | `"CSS"`        | Weather Now  |
| JavaScript | `"JavaScript"` | Quick Notes  |

The contact form uses the validation pattern from the forms lesson: stop the form, trim each value, run one check per field, and write the message under the field. The checks are short enough here to write as arrow functions inside one object.

| Field   | Rule                    | Message                                  |
|---------|-------------------------|------------------------------------------|
| Name    | At least 2 characters   | Please enter your name.                  |
| Email   | Fits the email pattern  | Please enter an email, like sam@example.com. |
| Message | At least 10 characters  | Please write at least 10 characters.     |

## Code

This is the starter page: the finished page from the CSS project with five changes. Two more stylesheets and the script in the head, a theme button in the header, filter buttons over an empty project list, and a contact form in place of the email button.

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

- **Lines 3-15**: The head. Lines twelve and thirteen load the two new stylesheets, and line fourteen loads app.js with defer, so it runs after the page is built.
- **Lines 17-27**: The header, with a new button on line twenty-five. Its id is theme-toggle.
- **Lines 29-70**: The hero and the about section, unchanged.
- **Lines 71-82**: The projects section. Four filter buttons, each with a data-tag attribute, and the first has the class active. Under them, the div with the class projects is empty: the three article elements are gone.
- **Lines 83-91**: The testimonial, unchanged.
- **Lines 92-113**: The contact section: the invitation on one side, and a form with novalidate, so the script does the checking. Each field is followed by an empty paragraph for its error, named after the field.
- **Lines 115-124**: The footer.

The five stylesheets are the ones from the CSS project, exactly as you finished them there.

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

- **Lines 1-56**: The base: box sizing, the body's font and colors, images, the type scale, the container, and section spacing.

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

- **Lines 1-128**: The sticky header, the focus ring, the hero, the two buttons, and the framed portrait.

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

- **Lines 1-111**: The about section, the skills card and pills, and the project cards with their image tops, tags, and links.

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

- **Lines 1-84**: The testimonial panel, the dark contact panel, and the footer.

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

- **Lines 1-26**: The one media query: two columns for the hero and about, three for the cards, from 720 pixels.

The first new stylesheet styles what this lesson adds to the page: the theme button, the filter pills, and the form card inside the contact panel.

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

- **Lines 1-16**: The header row may now wrap. On a phone the name and the theme button share the first line, and order moves the menu to a full-width second line.
- **Lines 18-32**: The theme button is a small white pill with a hairline border.
- **Lines 34-68**: The filters are a wrapping row of pills, and the active one is filled indigo. Buttons get the same warm focus ring as links.
- **Lines 70-83**: The contact panel becomes a grid with left-aligned text, and its link turns warm.
- **Lines 85-139**: The form is a white card. Labels sit above full-width fields with rounded corners; a field with the class invalid gets an orange border, its error text is orange, and the status line is green.
- **Lines 141-158**: From 720 pixels the menu returns to the first line, and the contact panel puts the text and the form side by side.

The second new stylesheet is the dark theme. Every rule starts with `.dark`, so it does nothing until the class is on the `html` element.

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

- **Lines 1-3**: color-scheme tells the browser the page is dark, so its own parts, such as scrollbars and form controls, follow.
- **Lines 5-13**: The page and the header get the near-black background and light text.
- **Lines 15-32**: Headings stay bright, and supporting text becomes a soft lavender gray. Menu links get a dark hover.
- **Lines 34-62**: Links, tags, and the eyebrow use a lighter indigo that reads on dark; buttons and pills become dark surfaces with dark borders, and the main button a brighter indigo.
- **Lines 64-87**: The portrait frame, the cards, the skills card, and the pills become dark surfaces. Their shadows go, because shadows do not show on black; borders separate them instead.
- **Lines 89-126**: The panels, the form, its fields and messages, and the footer each get a dark version.

Here is the starter in a browser, before any `app.js`. The header has its new button, the filter pills sit under the projects heading, and the list under them is empty, because nothing has drawn the cards yet.

![The starting point. No cards yet, and the Dark theme button does nothing.](figures/fig-03.jpg)

*The starting point. No cards yet, and the Dark theme button does nothing.*

Step one is the theme toggle. `document.documentElement` is the `html` element, and `classList.toggle` adds the class if it is missing, removes it if it is there, and returns `true` when the class is now present.

```javascript
// app.js
const themeToggle = document.querySelector("#theme-toggle");

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.classList.toggle("dark");
  themeToggle.textContent = isDark ? "Light theme" : "Dark theme";
});
```

**What the code does**

- **Line 1**: Find the button once.
- **Line 3**: Listen for clicks on it.
- **Line 4**: Toggle the class dark on the html element, and keep the answer: true if the page is dark now.
- **Line 5**: Change the button's own label so it always names the theme a click would switch to.

Click the button once. The whole first screen changes to the dark palette, and the button now offers the light theme.

![After step one, and one click on the button.](figures/fig-04.jpg)

*After step one, and one click on the button.*

Step two brings the projects back, from data. Add the `projects` array, a `createCard` function that builds one card, and a `renderProjects` function that takes a tag and draws the matching cards.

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
    tag: "JavaScript",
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
```

**What the code does**

- **Lines 1-6**: Step one, unchanged.
- **Lines 8-30**: The data: three objects, each with a title, a line of text, a tag, the path of an image, and its alt text.
- **Line 32**: The empty div the cards go into.
- **Lines 34-39**: createCard starts with the image: its address and alt text come from the object, and the width and height match the file, as in the HTML project.
- **Lines 41-54**: The tag, the title, the text, and the link, each created and filled with textContent. The class names are the ones the stylesheet already styles.
- **Lines 56-63**: The text goes into a div with the class card-body, and the image and that div go into an article with the class card, exactly the structure the HTML used to have.
- **Lines 66-70**: renderProjects picks the list to show: the whole array for All, otherwise only the projects with that tag. Then it maps each project to a card and replaces whatever the div held.
- **Line 72**: Draw all three when the page loads.

Jump to the projects section. The three cards are back and look exactly as they did when they were written by hand, because the script builds the same elements with the same class names.

![After step two: three cards, made from the array.](figures/fig-05.jpg)

*After step two: three cards, made from the array.*

Step three wires up the filter buttons with one listener on the element that contains them. A click on any button bubbles up to it, and `event.target` is the button that was clicked.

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
    tag: "JavaScript",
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
```

**What the code does**

- **Lines 1-72**: Steps one and two, unchanged.
- **Line 74**: The div that holds the four filter buttons.
- **Line 76**: One listener for all four.
- **Lines 77-78**: The clicked element. matches asks whether it fits a CSS selector; a click in the gap between two buttons is not a button, so the function stops.
- **Lines 79-80**: Move the class active from the button that had it to the one that was clicked.
- **Line 81**: Read the button's data-tag attribute through dataset, and draw the cards for that tag.

Click the CSS button. It is filled now and All is outlined, and the list holds one card, Weather Now, the only project with that tag.

![After step three, and a click on CSS.](figures/fig-06.jpg)

*After step three, and a click on CSS.*

Step four validates the contact form. This is the complete `app.js`: the three checks in one object, a function that validates one field, and the submit listener.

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
    tag: "JavaScript",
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

- **Lines 1-82**: Steps one to three, unchanged.
- **Lines 84-86**: The form, the status paragraph, and the email pattern from the validation lesson.
- **Lines 88-94**: One check per field, written as arrow functions. Each uses the ternary operator: an empty string when the text passes, a message when it does not.
- **Lines 96-101**: validateField looks up the check by the field's name, runs it on the trimmed value, writes the result into the paragraph named after the field, and switches the class invalid on or off.
- **Lines 103-104**: The submit listener stops the form from being sent.
- **Lines 105-106**: Collect the fields into a real array with spread, so map can run validateField on each and give back an array of true and false.
- **Lines 107-110**: If any result is false, clear the status and stop.
- **Lines 111-112**: Otherwise show a thank-you line and empty the form.

Fill the form in wrongly: one letter, an address with no dot after the at sign, and a two-letter message. Each field gets an orange border and its own message.

![After step four: a form that explains what is wrong.](figures/fig-07.jpg)

*After step four: a form that explains what is wrong.*

And filled in correctly, on a phone. The borders are back to normal, the fields are empty, and the status line under the button says thanks.

![A valid message is accepted.](figures/fig-08.jpg)

*A valid message is accepted.*

Last, everything at once in the dark theme. The page from the top on a laptop: the cards the script drew and the filter pills went dark with the rest of the page, because `dark.css` styles them by class.

![The finished interactive portfolio in the dark theme.](figures/fig-09.jpg)

*The finished interactive portfolio in the dark theme.*

And the project cards in the dark theme at two widths. On the phone the theme button shares the first line with the name, and the menu moves to a line of its own.

![The cards in the dark theme, on a phone and on a laptop.](figures/fig-10.jpg)

*The cards in the dark theme, on a phone and on a laptop.*

## Try it yourself

Make it yours. Replace the three objects in `projects` with your own projects and tags, and change the filter buttons in the HTML to match your tags. Then add a fourth project and check that it appears without touching `createCard` or `renderProjects`. Finally, pick your own dark palette in `dark.css`, and check every part of the page in both themes.

## Common mistakes

- Giving a filter button a `data-tag` that is spelled differently from the `tag` in the data, such as `Javascript` against `JavaScript`. The comparison uses three equals signs, so nothing matches and the list goes empty.
- Leaving the three `article` elements in the HTML and also rendering them from the array. It looks right until the data changes, and then the page shows whichever copy ran last.
- Toggling the class on `body` while the CSS rules expect it on `html`, or the other way round. The class is added, nothing changes color, and there is no error to point at it.

## What's next

- One class on the `html` element switches the theme, because every dark rule in the stylesheet starts with that class.
- The cards are drawn from an array, so the filter only chooses a shorter array and renders again.
- Every feature is an event, a small decision, and an update to the page.

The file works, and it is already over a hundred lines doing four different jobs. The next lessons give you tools for organizing code as it grows, starting with classes, a way to describe a kind of object once and make as many as you need.

---

The code from this lesson is in this folder: [`about-projects.css`](about-projects.css), [`app.js`](app.js), [`contact-footer.css`](contact-footer.css), [`dark.css`](dark.css), [`header-hero.css`](header-hero.css), [`index.html`](index.html), [`interactive.css`](interactive.css), [`styles.css`](styles.css), [`wide.css`](wide.css).

← [Rendering data to the page](../../4-javascript/68-rendering-data) · [Contents](../../README.md) · [Classes, this, and inheritance](../../4-javascript/70-classes-this-and-inheritance) →
