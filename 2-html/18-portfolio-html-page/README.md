# Portfolio project: your own page

Lesson 18 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/18-portfolio-html-page)

[![Watch the video: Portfolio project: your own page](figures/video.jpg)](https://www.youtube.com/watch?v=2h8KDg2ZXxc)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=2h8KDg2ZXxc)** · 16 min · available from 15 January 2027, 00:00 UTC

> In this lesson you'll build your first real page, a personal portfolio with an introduction, an about section, and a list of projects, using everything from the HTML lessons so far.

## What you'll learn

- Plan a portfolio as regions and sections before typing any HTML
- Write content that reads as real: a pitch, an about story, projects, a testimonial, a contact line
- Build the page in four small steps, checking the browser after each one
- Give images real alt text, a width and a height, and lazy loading below the fold
- Label elements with class names now, so the CSS project can style them later

## Concept

This is the first project of the course: a one-page portfolio, the site that introduces you to the people who might hire you. The example belongs to Alex Morgan, a junior web developer in Lisbon. Before any typing, draw the page as a tree of regions, the way a builder draws the rooms before laying a brick.

```mermaid
flowchart TD
  B[body] --> H[header with the menu]
  B --> M[main]
  B --> F[footer]
  M --> S1[home]
  M --> S2[about]
  M --> S3[projects]
  M --> S4[testimonial]
  M --> S5[contact]
```

*The plan. Three regions in the body, and five sections inside main.*

Each section answers one question a visitor has, in the order they ask it. Four of them get an `id`, because the menu at the top links to them. The testimonial is not in the menu; it sits between the projects and the contact section to give a visitor one more reason to write.

| Section     | Its id      | The visitor's question                 |
|-------------|-------------|----------------------------------------|
| Home        | `home`      | Who is this, and what do they do?      |
| About       | `about`     | Can I trust them? What do they know?   |
| Projects    | `projects`  | Show me what you have built            |
| Testimonial | none        | Has anyone been happy with the work?   |
| Contact     | `contact`   | How do I reach you?                    |

A portfolio is read by real people, so write real content from the first draft. Placeholder text such as "Lorem ipsum" hides problems: a page that works with three made-up words can break with a real sentence. Alex's three projects each get a title, one sentence, and a tag naming the main technology.

| Project     | One sentence                                 | Tag        |
|-------------|----------------------------------------------|------------|
| Recipe Box  | A page that collects family recipes          | HTML       |
| Weather Now | A forecast page that works on any screen     | CSS        |
| Quick Notes | A notes app that remembers what you typed    | JavaScript |

Every piece of content needs an element, and you already know all of them. The choice follows meaning, never looks: the page will be plain until the CSS project, and that is expected.

| Content             | Element      | Why                                    |
|---------------------|--------------|----------------------------------------|
| Your name           | `h1`         | The one main heading of the page       |
| A section title     | `h2`         | One level under the name               |
| A project           | `article`    | It would make sense on its own         |
| The skills          | `ul`         | A list where order does not matter     |
| A client's words    | `blockquote` | A quotation from someone else          |

Images carry a lot of this page: a portrait and three project screenshots. Each one gets the three attributes from the images lesson, and each one has a job.

| Attribute            | Why it is there                                         |
|----------------------|---------------------------------------------------------|
| `alt`                | Describes the picture for anyone who cannot see it      |
| `width` and `height` | Reserve the space, so the text does not jump when it loads |
| `loading="lazy"`     | Waits to download a picture until the visitor scrolls near it |

Many elements also get a `class`, such as `hero`, `card`, `tag`, or `button primary`. A class is a label you choose. It changes nothing on the page today; it is a handle the stylesheet will hold in the CSS project. A `div` with the class `container` is the same idea: a plain box with no meaning, there only so the header and footer content can be kept to a comfortable width later.

Build in small steps and look at the browser after each one. If something breaks, the mistake is in the few lines you just added, not somewhere in a hundred and thirty.

```mermaid
flowchart LR
  A[Regions and headings] --> B[Home and about]
  B --> C[Projects]
  C --> D[Testimonial and contact]
  D --> E([Finished page])
```

*Four steps, with a look at the browser after each.*

## Code

Step one is the plan from the tree, typed out: a `header` with the menu, a `main` with four sections that hold only their headings, and a `footer`. Save it as `index.html` in a new folder, next to an `images` folder with your pictures.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Alex Morgan, junior web developer in Lisbon</title>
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
        <h1>Alex Morgan</h1>
      </section>
      <section id="about" class="about">
        <h2>About me</h2>
      </section>
      <section id="projects">
        <h2>Selected projects</h2>
      </section>
      <section id="contact" class="contact">
        <h2>Let's build something together</h2>
      </section>
    </main>
    <footer class="site-footer">
      <div class="container">
        <p>&copy; 2026 Alex Morgan. Built by hand in Lisbon.</p>
      </div>
    </footer>
  </body>
</html>
```

**What the code does**

- **Lines 1-6**: The document skeleton. The title is what appears on the browser tab and in search results, so it carries the name, the role, and the city.
- **Lines 8-17**: The header. A div with the class container wraps the content, then comes the name as a link back to the top, and a nav with three links. Each address starts with a hash, so it points at an id on this same page.
- **Lines 18-31**: Main holds the four sections. Every section has the id its link is looking for, and for now only a heading.
- **Line 20**: The name is the h1, the one main heading. The section titles are h2.
- **Lines 32-36**: The footer. The ampersand code is the entity for the copyright sign.

That is already a working page. The menu, the name, three section titles, and the footer are in place, and every link has a target.

![Step one. The whole structure, with no content yet.](figures/fig-03.jpg)

*Step one. The whole structure, with no content yet.*

Step two fills the first two sections. Home gets a short label, the name, the one-line pitch, a sentence about the work, two links styled later as buttons, and the portrait. About gets the story and a card of skills.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Alex Morgan, junior web developer in Lisbon</title>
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
      </section>
      <section id="contact" class="contact">
        <h2>Let's build something together</h2>
      </section>
    </main>
    <footer class="site-footer">
      <div class="container">
        <p>&copy; 2026 Alex Morgan. Built by hand in Lisbon.</p>
      </div>
    </footer>
  </body>
</html>
```

**What the code does**

- **Lines 19-21**: The home section. A div groups the text so it can sit beside the portrait later. The first paragraph is a small label, the role.
- **Lines 22-25**: The name, then the pitch: one sentence that says who Alex helps and how.
- **Lines 26-28**: One more sentence of detail. Keep it short; a visitor decides in seconds whether to read on.
- **Lines 29-32**: Two links in a paragraph. The first jumps to the projects, the second to the contact section. The class names button, primary, and secondary are for the stylesheet.
- **Lines 34-35**: The portrait. The alt text describes the actual photo, not the file, and the width and height match the image file, four hundred by four hundred pixels.
- **Lines 37-46**: The about section opens with two short paragraphs inside a div: where Alex comes from, and what that means for a client.
- **Lines 47-59**: A second div, the skills card: a small heading, a list of six skills, and a line about what Alex is learning now. Strong marks the label as important.

The top of the page now introduces a person. With no stylesheet, the portrait shows at its full size of four hundred pixels and everything else is plain text.

![Step two. Home and about filled in, with the browser's default styles.](figures/fig-04.jpg)

*Step two. Home and about filled in, with the browser's default styles.*

Step three is the projects. Each one is an `article` with the class `card`: a screenshot, then a `div` with the tag, the title, one sentence, and a link. A `div` with the class `projects` wraps all three, so the stylesheet can lay them out as a grid.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Alex Morgan, junior web developer in Lisbon</title>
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
      <section id="contact" class="contact">
        <h2>Let's build something together</h2>
      </section>
    </main>
    <footer class="site-footer">
      <div class="container">
        <p>&copy; 2026 Alex Morgan. Built by hand in Lisbon.</p>
      </div>
    </footer>
  </body>
</html>
```

**What the code does**

- **Lines 61-65**: The projects section: its heading, a sentence that introduces the three, and the wrapping div.
- **Lines 66-69**: The first card starts with the screenshot. Width and height again match the file, and loading lazy tells the browser it may wait until the visitor scrolls near it.
- **Lines 70-76**: The card's text: the tag as a short paragraph, the project name as an h3, one sentence, and a link. The href is a hash on its own for now; it becomes the real address once the project is online.
- **Lines 78-89**: The second card has exactly the same shape, with different content.
- **Lines 90-101**: And the third. Copying the first card and changing five things is the right way to write these.

To check the menu as well, this screenshot was taken after clicking the Projects link. The page jumped to the section with the matching `id`.

![Step three. The view after clicking Projects in the menu.](figures/fig-05.jpg)

*Step three. The view after clicking Projects in the menu.*

Step four finishes the page: the testimonial, the contact section with an email link, and links to Alex's profiles in the footer. A link whose address starts with `mailto:` opens the visitor's email program with the address filled in.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Alex Morgan, junior web developer in Lisbon</title>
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

- **Lines 104-112**: The testimonial. The quotation is a blockquote, because the words are someone else's, and the paragraph under it says who said them.
- **Lines 113-120**: The contact section: a heading that invites, one sentence that tells a visitor what to expect, and the email link with the class button warm.
- **Line 118**: The address after mailto and the colon is the email address, and the same address is the link text, so a visitor can also copy it.
- **Lines 124-129**: The footer gains a list of three links: GitHub and LinkedIn, with a hash for now until the real profile addresses go in, and email.

Here is the bottom of the page after clicking Contact in the menu: the end of the testimonial, the contact section, and the footer with its three links.

![Step four. The contact section and the footer.](figures/fig-06.jpg)

*Step four. The contact section and the footer.*

## Try it yourself

Make it yours. Replace Alex's name, pitch, story, and skills with your own, put your own photo in the `images` folder, and rewrite the alt text so it describes your picture. Then add a fourth project card by copying one `article` and changing its image, alt text, tag, title, and sentence. If you have no projects yet, describe the three you want to build.

## Common mistakes

- Alt text that names the file or says "image of". A screen reader already announces that it is an image; "alex.jpg" or "picture" tells the listener nothing. Describe what is in the photo.
- A menu link that does nothing. The text after the hash in `href` must match the `id` exactly, including upper and lower case: `#Projects` does not find `id="projects"`.
- Choosing elements for their default look, such as an `h3` because it is a nice size. The look changes completely with CSS; the meaning is what screen readers and search engines use.

## What's next

- Plan the regions and sections first, write real content, then build in small steps and look at the browser after each one.
- A menu of hash links plus an `id` on every section turns one long page into a site you can move around.
- Images get alt text, a width and a height; class names are labels the stylesheet will use later.

This page lists projects in cards. Some information does not fit cards or lists at all, because it has rows and columns, like prices or opening hours. The next lesson covers the element built for that: the table.

---

The code from this lesson is in this folder: [`index.html`](index.html).

← [Semantic HTML and page structure](../../2-html/17-semantic-html-and-structure) · [Contents](../../README.md) · [Tables](../../2-html/19-tables) →
