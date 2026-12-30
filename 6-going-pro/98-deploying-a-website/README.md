# Deploying a website

Lesson 98 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/98-deploying-a-website)

[![Watch the video: Deploying a website](figures/video.jpg)](https://www.youtube.com/watch?v=CZQ8XsyW5Q4)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=CZQ8XsyW5Q4)** · 14 min · available from 9 March 2027, 12:00 UTC

> In this lesson you'll put your portfolio on the internet with a domain and HTTPS, and see every idea from the first part of the course at work.

## What you'll learn

- Explain what deploying means and what a host does
- Compare the common kinds of static hosting
- Describe how a push to a repository becomes a live site
- Connect a domain name to a host with DNS records
- Trace a visitor's request to your site from name to pixels

## Concept

Until now your site has lived on your own computer, and only you could open it. To `deploy` a site is to copy its files to a server: a computer that is always on, always connected, and has a public address. The company that runs that server for you is called a `host`.

```mermaid
flowchart LR
  A[Files on your computer] --> B[The host's server]
  B --> C([Visitor in Lisbon])
  B --> D([Visitor in Tokyo])
```

*Deploying copies your files to a computer that anyone can reach.*

The portfolio is a `static site`. That means it is only files: HTML, CSS, JavaScript, and images. The server does not compute anything. It hands each file over exactly as it is stored, which makes static sites the simplest kind to host.

| Question | Static site | Site with a backend |
|---|---|---|
| What the server does | Sends stored files | Runs a program per request |
| Where data is saved | Nowhere on the server | In a database |
| Example | A portfolio | A shop with accounts |

Static hosting comes in a few kinds. This table names common examples of each so that you recognize them. It is not a ranking, and their plans and prices change, so compare them yourself when you choose.

| Kind | How files get there | Common examples |
|---|---|---|
| Git-based static host | You push to a repository | GitHub Pages, Netlify, Vercel, Cloudflare Pages |
| Object storage | You upload to a storage bucket | Amazon S3, Google Cloud Storage |
| Traditional web hosting | You upload with a file transfer tool | Shared hosting plans |
| Your own server | You install a web server on it | A rented virtual machine |

The first kind fits what you learned in the last lesson. You connect the host to your repository once. After that, every `git push` to `main` is a deployment: the host fetches the new commit, runs your build command if you have one, and publishes the result. A build is the step that turns TypeScript into JavaScript the browser can run.

```mermaid
flowchart LR
  A[git push] --> B[Host fetches the commit]
  B --> C[Runs the build]
  C --> D[Publishes the files]
  D --> E([Site is live])
```

*With a Git-based host, pushing is deploying. This is a diagram, not a recording.*

A new site gets an address under the host's own name, something like `alexmorgan.host.example`. For an address of your own you rent a domain from a registrar, as the DNS lesson described, and then add DNS records that point the name at the host. The host tells you exactly which records to add.

| Record | What you point | Points to |
|---|---|---|
| `A` | `alexmorgan.example` | The host's IP address |
| `CNAME` | `www.alexmorgan.example` | The host's name for your site |

DNS answers are cached, so a new record is not seen everywhere at once. Each resolver keeps the old answer until its time to live runs out. A domain that works for you and not for a friend an hour later is usually this, not a mistake.

```mermaid
flowchart TD
  A[You add the record] --> B{Resolver has an old answer?}
  B -- no --> C([Sees the new address now])
  B -- yes --> D[Waits for the TTL to run out]
  D --> C
```

*Why a new domain can take minutes or hours to work everywhere.*

The last piece is HTTPS. A site needs a certificate, and most static hosts request one for your domain and renew it without being asked. Once it is issued, visitors get the padlock, and requests for `http` are redirected to `https`.

```mermaid
sequenceDiagram
  participant H as Host
  participant C as Certificate authority
  participant V as Visitor
  H->>C: Certificate for alexmorgan.example, please
  C-->>H: Prove you control that name
  H->>C: Proof
  C-->>H: Certificate
  V->>H: https request
  H-->>V: Certificate, then the page
```

*The host gets the certificate for you. Simplified.*

Now every idea from the first part of the course is at work on your own site. A visitor types the name. DNS turns it into an address. TLS secures the connection. HTTP asks for the page, and the browser renders what comes back.

```mermaid
sequenceDiagram
  participant V as Visitor's browser
  participant D as DNS resolver
  participant H as Host
  V->>D: Where is alexmorgan.example?
  D-->>V: 192.0.2.40
  V->>H: TLS handshake
  H-->>V: Certificate, connection locked
  V->>H: GET /
  H-->>V: 200 OK, index.html
  V->>H: GET /styles.css
  H-->>V: 200 OK, styles.css
```

*One visit to the deployed portfolio, from name to page.*

## Code

A real deployment cannot happen inside this lesson, so here is everything up to that point, for real. These are the files to deploy: a short version of Alex Morgan's portfolio.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Alex Morgan</title>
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
      <section id="home">
        <img class="portrait" src="images/alex.jpg" alt="Portrait of Alex Morgan" width="400" height="400">
        <h1>Alex Morgan</h1>
        <p class="role">Junior web developer</p>
      </section>
      <section id="projects" class="projects">
        <article class="card">
          <img src="images/project-recipes.jpg" alt="Recipe Box home page" width="800" height="500">
          <h2>Recipe Box</h2>
        </article>
        <article class="card">
          <img src="images/project-weather.jpg" alt="Weather Now home page" width="800" height="500">
          <h2>Weather Now</h2>
        </article>
        <article class="card">
          <img src="images/project-notes.jpg" alt="Quick Notes home page" width="800" height="500">
          <h2>Quick Notes</h2>
        </article>
      </section>
    </main>
  </body>
</html>
```

**What the code does**

- **Lines 1-7**: The head. Note the stylesheet link: it is a relative path, so it works on any domain the site is served from.
- **Lines 9-15**: The header, with the name and two links.
- **Lines 17-21**: The intro: the portrait, the name, and the role. The image path is relative too.
- **Lines 22-35**: The three project cards, each an image and a title.

```css
/* styles.css */
body {
  margin: 0 auto;
  padding: 1rem;
  max-width: 60rem;
  font-family: system-ui, sans-serif;
  color: #1d1b2f;
  background-color: #faf9fd;
}

header {
  display: flex;
  justify-content: space-between;
}

a {
  color: #5b4bc4;
}

nav a {
  margin-left: 1rem;
}

.brand {
  font-weight: 700;
}

#home {
  text-align: center;
}

.portrait {
  width: 8rem;
  height: auto;
  border-radius: 50%;
}

.role {
  color: #5b4bc4;
}

.projects {
  display: grid;
  gap: 1rem;
}

.card {
  overflow: hidden;
  background-color: #ffffff;
  border-radius: 0.75rem;
  box-shadow: 0 2px 10px rgb(29 27 47 / 0.12);
}

.card img {
  display: block;
  width: 100%;
  height: auto;
}

.card h2 {
  margin: 0.75rem 1rem;
  font-size: 1.125rem;
}

@media (min-width: 720px) {
  .projects {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

**What the code does**

- **Lines 1-8**: The page: centered, limited in width, with the portfolio's font and colors.
- **Lines 10-25**: The header is a flex row with the name at one end and the links at the other.
- **Lines 27-39**: The intro is centered, and the portrait is a small circle.
- **Lines 41-61**: The projects are a grid of white cards with rounded corners.
- **Lines 63-67**: From 720 pixels up, the cards sit three in a row.

This is a real browser showing those two files. The address bar shows the name the site would have once deployed; the page itself is exactly what a visitor would get.

![The portfolio as a visitor would see it once it is live.](figures/fig-06.jpg)

*The portfolio as a visitor would see it once it is live.*

A static host is not mysterious. This small program does the same job on your machine: it knows which files it has, sends them with the right content type, and answers `404` for anything else.

```javascript
// host.js
const http = require("node:http");
const fs = require("node:fs");

const files = {
  "/": ["index.html", "text/html"],
  "/styles.css": ["styles.css", "text/css"],
};

const server = http.createServer((request, response) => {
  const found = files[request.url];
  response.sendDate = false;
  if (found) {
    response.setHeader("Content-Type", found[1]);
    response.end(fs.readFileSync(found[0]));
  } else {
    response.statusCode = 404;
    response.setHeader("Content-Type", "text/plain");
    response.end("Not found\n");
  }
});

server.listen(8998);
```

**What the code does**

- **Lines 1-2**: Borrow Node's HTTP tools and its file tools.
- **Lines 4-7**: The list of what this host has. Each path maps to a file name and a content type. A bare slash means index dot html, which is the rule every host follows.
- **Lines 9-10**: For every request, look the path up in the list.
- **Lines 12-14**: If it is there, label the answer with its content type and send the file's bytes, unchanged.
- **Lines 15-19**: If it is not, answer with status 404.
- **Line 22**: Listen on port 8998.

Ask it for three things: the home page, the stylesheet, and the stylesheet again with a capital S. The `-w` option makes `curl` print only the status code and the content type.

```bash
# visit.sh
node host.js &
sleep 2
curl -s -o /dev/null -w "%{http_code} %{content_type}\n" http://localhost:8998/
curl -s -o /dev/null -w "%{http_code} %{content_type}\n" http://localhost:8998/styles.css
curl -s -o /dev/null -w "%{http_code} %{content_type}\n" http://localhost:8998/Styles.css
kill $!
```

**What the code does**

- **Lines 1-2**: Start the host in the background and give it two seconds.
- **Line 3**: Request the home page, throw the body away, and print the status and the content type.
- **Line 4**: The same for the stylesheet.
- **Line 5**: And for Styles dot css with a capital S.
- **Line 6**: Stop the host.
- **Output**: Two hundred and HTML for the home page. Two hundred and CSS for the stylesheet. And four oh four for the capital S, because to this server that is a different name.

**Output**

```text
200 text/html
200 text/css
404 text/plain
```

That last line is the most common surprise after a first deployment. Windows and macOS usually treat `Styles.css` and `styles.css` as the same file, and most hosts do not. A link that works on your laptop can be a `404` once live. Here is the browser asking for a page that was never uploaded.

![A real 404 from a real server. The file is not there.](figures/fig-07.jpg)

*A real 404 from a real server. The file is not there.*

With a Git-based host, the deployment itself is the push you already know. These commands are shown and not run, because they need the internet.

```bash
# deploy.sh
git add .
git commit -m "Add the projects section"
git push
```

## Try it yourself

Before deploying your portfolio, check it the way a host would see it. Confirm the home page is named `index.html`, in lowercase. Open every link and image path in your HTML and check that its spelling and capital letters match the file name exactly. Then make sure no path starts with a drive letter or a folder that exists only on your computer.

## Common mistakes

- Naming the home page something other than `index.html`. A host answers a request for `/` with that file, and without it visitors get a `404` at your front door.
- Using paths that only work on your computer, such as `C:\Users\alex\site\styles.css`, or paths whose capital letters do not match the file names.
- Expecting a new domain to work everywhere at once. DNS answers are cached, so give a new record time before you change anything else.

## What's next

- Deploying copies your files to a host: a server that is always on and has a public address.
- With a Git-based host, a push to `main` is a deployment, and the host builds and publishes for you.
- A domain reaches the host through DNS records, HTTPS comes from a certificate the host obtains, and a visit is DNS, TLS, then HTTP.

The site is live, so the next question is how fast it arrives. The next lesson measures a page, explains the numbers that describe its speed, and fixes the usual causes of a slow one.

---

The code from this lesson is in this folder: [`host.js`](host.js), [`index.html`](index.html), [`styles.css`](styles.css).

← [Git and GitHub](../../6-going-pro/97-git-and-github) · [Contents](../../README.md) · [Web performance](../../6-going-pro/99-web-performance) →
