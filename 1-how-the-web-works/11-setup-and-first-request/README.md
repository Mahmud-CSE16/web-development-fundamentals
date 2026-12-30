# Setup and your first request

Lesson 11 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/11-setup-and-first-request)

[![Watch the video: Setup and your first request](figures/video.jpg)](https://www.youtube.com/watch?v=d3EZb1RB-Pk)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=d3EZb1RB-Pk)** · 16 min · available from 8 January 2027, 00:00 UTC

> In this lesson you'll install an editor and Node, open the browser's developer tools, run a local server, and trace one request from click to page.

## What you'll learn

- Install a code editor and Node, and check that both work
- Open a project folder in the editor and use its terminal
- Serve a folder of pages from your own machine
- Open the browser's developer tools and find the Elements, Console, and Network tabs
- Trace one click from the request to the finished page

## Concept

You need three tools, and all three are free. An editor is where you write files. A browser shows them and lets you inspect what it did. Node runs programs on your machine, starting with a small server. It is a kitchen: a knife, a stove, and a spoon for tasting.

| Tool    | Its job                      | Get it from              |
|---------|------------------------------|--------------------------|
| VS Code | Write and organize files     | code.visualstudio.com    |
| Node    | Run a server and other tools | nodejs.org, the LTS installer |
| Browser | Show and inspect pages       | Chrome, Edge, or Firefox, already installed |

`VS Code` is the editor this course uses. After installing it, choose File, then Open Folder, and pick an empty folder for your project. Always open the folder, not a single file, because a website is a folder of files that refer to each other. The window has three areas you will use constantly. This is a table of them, not a screenshot.

| Area     | Where it is        | What you do there                 |
|----------|--------------------|-----------------------------------|
| Explorer | Left side          | Create, rename, and open files    |
| Editor   | Center             | Type, and save with Ctrl+S or Cmd+S |
| Terminal | Bottom, from the Terminal menu | Run commands in the project folder |

`Node` installs like any other program: download the LTS installer, which is the stable release, and click through it. Then prove it worked. Open a new terminal and ask Node for its version. A terminal that was already open before the install will not know about Node yet, and that is the most common reason this step fails.

```mermaid
flowchart TD
  A[Run the Node installer] --> B[Open a new terminal]
  B --> C[Type node --version]
  C --> D{A version number appears?}
  D -- yes --> E([Node is ready])
  D -- no --> F[Close every terminal, or restart]
  F --> B
```

*Check every install the moment you finish it.*

You could open an HTML file by double-clicking it, and for a while that works. The address then starts with `file://`, and no HTTP happens at all. A local server gives your pages a real `http://` address, so the browser treats them the way it will treat the published site, and the features that need HTTP work from day one.

| How you open the page | Address starts with | What happens                 |
|-----------------------|---------------------|------------------------------|
| Double-click the file | `file://`           | No request, some features blocked |
| Through a local server | `http://localhost` | A real request and response  |

A local server is the same client and server pair from the start of this course, with both ends on your machine. The name `localhost` always means this computer, and the port number picks which program on it. Nothing leaves your machine, so it works with no internet connection.

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as server.js
  B->>S: GET /hours.html
  Note over S: reads hours.html from the folder
  S-->>B: 200 OK, the HTML
  Note over B: builds the DOM and paints
```

*Both ends of the conversation run on your own computer.*

The last tool is already inside your browser. Press F12, or Cmd+Option+I on a Mac, and the `developer tools` open beside the page. They show what the browser did with your files. Three tabs cover most of your first months. This is also a table, since the tools cannot be captured in this lesson's screenshots.

| Tab      | What it shows                               | You open it when               |
|----------|---------------------------------------------|--------------------------------|
| Elements | The DOM tree and the CSS on each node       | The page looks wrong           |
| Console  | Messages and errors from the page           | Something does nothing         |
| Network  | Every request: status, type, size, time     | Something does not load        |

With these in place you can watch the whole first part of the course happen in one click. Every stage has a place where you can see it, and knowing where to look is most of debugging.

| Stage               | Lesson it came from      | Where you see it            |
|---------------------|--------------------------|-----------------------------|
| The address         | URLs                     | The address bar             |
| Request and method  | HTTP                     | Network tab, server log     |
| Status code         | Status codes             | Network tab, Status column  |
| Headers and body    | Headers, caching         | Network tab, click the row  |
| The page            | Rendering                | Elements tab and the window |

## Code

Start with the check. In the VS Code terminal, this prints the version of Node that is installed. Yours may be newer than the one shown, and that is fine.

```bash
# check.sh
node --version
```

**Output**

```text
v26.13.1
```

Now the project. Make a folder named `first-site`, open it in VS Code, and create this file in it. It is a home page with one link.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
  </head>
  <body>
    <h1>Harbor Books</h1>
    <p>Independent bookshop by the water.</p>
    <p><a href="hours.html">Opening hours</a></p>
  </body>
</html>
```

**What the code does**

- **Lines 1-2**: Every page starts by saying it is an HTML document and which language it is in.
- **Lines 3-5**: The head holds the title shown on the browser tab.
- **Lines 6-8**: The body has a heading and a line of text.
- **Line 9**: A link. The text Opening hours is what you click, and hours dot html is the address the click will request.

The second file is the page the link points to. It has the same shape, with a link back to the home page.

```html
<!-- hours.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Opening hours</title>
  </head>
  <body>
    <h1>Opening hours</h1>
    <p>Open every day, 9 to 6.</p>
    <p>12 Quay Street</p>
    <p><a href="index.html">Back to the home page</a></p>
  </body>
</html>
```

**What the code does**

- **Lines 1-5**: The same opening, with a different title for the tab.
- **Lines 6-9**: A heading, the hours, and the address of the shop.
- **Line 10**: A link back to index dot html.

The third file is the server. Type it or copy it, and do not worry about understanding each line yet. It turns the path of a request into a file name, checks that the file exists, prints one line about the request, and answers.

```javascript
// server.js
const http = require("node:http");
const fs = require("node:fs");

const server = http.createServer((request, response) => {
  const file = request.url === "/" ? "/index.html" : request.url;
  const found = fs.existsSync("." + file);
  console.log(request.method, request.url, found ? 200 : 404);
  response.sendDate = false;
  if (found) {
    response.setHeader("Content-Type", "text/html");
    response.end(fs.readFileSync("." + file));
  } else {
    response.statusCode = 404;
    response.end("Not found\n");
  }
});

server.listen(8911, () => console.log("Serving on http://localhost:8911"));
```

**What the code does**

- **Lines 1-2**: Borrow Node's HTTP tools and its tools for reading files.
- **Lines 4-5**: For every request, work out which file is wanted. A bare slash means the home page, index dot html.
- **Lines 6-7**: Check whether that file exists in this folder, and print the method, the path, and the status that is about to be sent.
- **Line 8**: Leave out the date so the output here never changes.
- **Lines 9-11**: If the file exists, label the answer as HTML and send the file's contents.
- **Lines 12-15**: If it does not, answer 404.
- **Line 18**: Listen on port 8911 and print the address to open.

In the VS Code terminal you would type `node server.js` and leave it running, then open `http://localhost:8911` in the browser. This is what the browser shows.

![The home page, served from your own machine.](figures/fig-03.jpg)

*The home page, served from your own machine.*

Before clicking, make the same request by hand so you can read every part of it. This is the request the link will send.

```bash
# trace.sh
node server.js &
sleep 2
curl -s -i http://localhost:8911/hours.html
kill $!
```

**What the code does**

- **Lines 1-2**: Start the server in the background and wait for it. In your own terminal you would leave it running in one tab and type the next line in a second tab.
- **Line 3**: Request hours dot html and show the response headers.
- **Line 4**: Stop the server.
- **Output**: Read it top to bottom. The server announces its address. It logs the request: GET, the path, 200. Then the response: the status line, the content type, the length in bytes, a blank line, and the HTML of the page, exactly as you typed it.

**Output**

```text
Serving on http://localhost:8911
GET /hours.html 200
HTTP/1.1 200 OK
Content-Type: text/html
Connection: keep-alive
Keep-Alive: timeout=5
Content-Length: 258

<!doctype html>
<html lang="en">
  <head>
    <title>Opening hours</title>
  </head>
  <body>
    <h1>Opening hours</h1>
    <p>Open every day, 9 to 6.</p>
    <p>12 Quay Street</p>
    <p><a href="index.html">Back to the home page</a></p>
  </body>
</html>
```

Now the click. This screenshot was taken after clicking Opening hours on the home page. The browser sent that same request, received that same text, and rendered it.

![The page the click requested, after the browser rendered the response.](figures/fig-04.jpg)

*The page the click requested, after the browser rendered the response.*

The server's terminal is a record of everything the browser asked for. These three requests stand for a visit to the home page, the click, and a mistyped address.

```bash
# visit.sh
node server.js &
sleep 2
curl -s -o /dev/null http://localhost:8911/
curl -s -o /dev/null http://localhost:8911/hours.html
curl -s -o /dev/null http://localhost:8911/hour.html
kill $!
```

**What the code does**

- **Lines 1-2**: Start the server and wait.
- **Line 3**: Request the home page and discard the body, since the server's log is what matters here.
- **Line 4**: Request the hours page, as the click does.
- **Line 5**: Request a name with a missing letter.
- **Line 6**: Stop the server.
- **Output**: One line per request. The home page and the hours page answered 200. The misspelled name answered 404, and the log shows the exact path that was asked for, which is how you find the typo.

**Output**

```text
Serving on http://localhost:8911
GET / 200
GET /hours.html 200
GET /hour.html 404
```

## Try it yourself

Build the three files in a `first-site` folder and run `node server.js` in the VS Code terminal. Open `http://localhost:8911`, press F12, choose the Network tab, and click the link. Find the row for `hours.html` and read its status. Then add a third page of your own, link to it from the home page, and watch its request appear in both the Network tab and the terminal.

## Common mistakes

- Opening a single file in VS Code when you meant to open the folder. The Explorer stays empty and the terminal starts in the wrong place, so `node server.js` cannot find the file.
- Closing the terminal that runs the server. The server stops with it, and the browser reports that the site cannot be reached. Start it again, and stop it on purpose with Ctrl+C.
- Editing a file and forgetting to save. The server sends what is on disk, not what is on your screen. A dot on the file's tab in VS Code means unsaved changes.

## What's next

- An editor, a browser, and Node are the whole toolkit, and you check each install the moment it finishes.
- A local server gives your pages a real `http://localhost` address, with a real request and response behind every click.
- The Network tab and the server's log show the same request from the two ends.

That closes the first part of the course. You can follow a page from the address bar to the pixels, and you have the tools to watch it happen. The next part starts writing: a complete HTML document by hand, with an explanation of every required line.

---

The code from this lesson is in this folder: [`hours.html`](hours.html), [`index.html`](index.html), [`server.js`](server.js).

← [How browsers render a page](../../1-how-the-web-works/10-how-browsers-render-a-page) · [Contents](../../README.md) · [Your first HTML page](../../2-html/12-first-html-page) →
