# Node and npm

Lesson 80 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/80-node-and-npm)

[![Watch the video: Node and npm](figures/video.jpg)](https://www.youtube.com/watch?v=NPSLw1DqsbU)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=NPSLw1DqsbU)** · 12 min · available from 22 February 2027, 00:00 UTC

> In this lesson you'll run JavaScript outside the browser and install other people's code with npm.

## What you'll learn

- Say what Node has that a browser does not, and the other way around
- Read and write files from a script with a built-in Node module
- Describe a project in a `package.json` file and run a script from it
- Explain what `npm install` downloads and where it puts it
- Read a version range such as `^3.10.1`

## Concept

Node is the JavaScript engine from the Chrome browser, packaged to run without a page. The language is the same one you have been writing: variables, functions, arrays, modules, promises. What changes is the surroundings. A browser gives your code a page to work on. Node gives it the computer.

| Your code can use     | In a browser | In Node |
|-----------------------|--------------|---------|
| `document`, the page  | Yes          | No      |
| `localStorage`        | Yes          | No      |
| Files on the disk     | No           | Yes     |
| `console.log`, `fetch` | Yes         | Yes     |

That is why Node matters even if you only build websites. Almost every tool a web developer runs in the terminal is a JavaScript program running on Node, and so are many web servers.

```mermaid
flowchart LR
  A[Node] --> B[Your own scripts]
  A --> C[Developer tools]
  A --> D[Web servers]
```

*Three things people run on Node.*

Node comes with built-in modules for the things a browser forbids. You import them the way you import your own modules, with a name that starts with `node:`. Nothing has to be installed.

| Module        | What it gives you                 |
|---------------|-----------------------------------|
| `node:fs`     | Reading and writing files         |
| `node:path`   | Joining and splitting file paths  |
| `node:http`   | A web server                      |

A `package` is a folder of code that someone else wrote and published under a name and a version number. The `npm` registry is the public library where packages are kept, and the `npm` command, installed together with Node, is the librarian that fetches them for you.

```mermaid
flowchart LR
  A[An author publishes] --> B([npm registry])
  B --> C[You run npm install]
  C --> D[Your project]
```

*Packages go up to the registry once and come down to many projects.*

Every project that uses npm has a file named `package.json` in its top folder. It is the project's identity card: what it is called, which commands it offers, and which packages it needs.

| Field             | What it records                              |
|-------------------|----------------------------------------------|
| `name`, `version` | What the project is called and its version   |
| `type`            | `module` means files use `import` and `export` |
| `scripts`         | Short names for commands you run often       |
| `devDependencies` | Packages needed while developing             |

`npm install` reads that file and does three things. It downloads each listed package from the registry, unpacks them into a folder called `node_modules`, and writes the exact versions it chose into `package-lock.json`. This lesson cannot run it, because lessons are built with no network, so this is a diagram.

```mermaid
flowchart LR
  A["package.json"] --> B(npm install)
  R([npm registry]) --> B
  B --> C["node_modules"]
  B --> D["package-lock.json"]
```

*A diagram of npm install: one file read, one folder and one file written.*

A version has three numbers: major, minor, and patch. A fix raises the patch number, a new feature raises the minor number, and a change that can break your code raises the major number. In `package.json` a symbol in front of the version says how much newer a version npm may pick.

| Written as  | npm may install              |
|-------------|------------------------------|
| `3.10.1`    | Exactly that version         |
| `~3.10.1`   | Newer patches: 3.10.2, 3.10.9 |
| `^3.10.1`   | Newer minors too: 3.11.0, 3.20.4 |

Two of those files belong in your project and one does not. `node_modules` can hold thousands of files and can always be rebuilt, so it is never shared. The other two are what a teammate needs to get an identical setup with one command.

| File or folder      | Written by | Share it with the project? |
|---------------------|------------|----------------------------|
| `package.json`      | You        | Yes                        |
| `package-lock.json` | npm        | Yes                        |
| `node_modules`      | npm        | No, rebuild with `npm install` |

## Code

First, proof of where this code is running. Save the file and run it with `node where.js`.

```javascript
// where.js
console.log("Node version:", process.version);
console.log("document is", typeof document);
console.log("process is", typeof process);
```

**Output**

```text
Node version: v26.13.1
document is undefined
process is object
```

Now a small project. This is its `package.json`, written by hand. The command `npm init -y` creates a similar file for you, filled in from the folder name.

```json
// package.json
{
  "name": "harbor-tools",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "report": "node report.js"
  }
}
```

**What the code does**

- **Lines 2-3**: The project's name and its version.
- **Line 4**: type module tells Node that the JavaScript files in this folder use import and export.
- **Lines 5-7**: One script. The name report on the left stands for the command on the right.

The project has one data file, the Harbor Books catalog.

```json
// books.json
[
  { "id": "dune", "title": "Dune", "author": "Frank Herbert", "price": 12.99 },
  { "id": "war-and-peace", "title": "War and Peace", "author": "Leo Tolstoy", "price": 14.50 },
  { "id": "pride-and-prejudice", "title": "Pride and Prejudice", "author": "Jane Austen", "price": 9.99 },
  { "id": "moby-dick", "title": "Moby-Dick", "author": "Herman Melville", "price": 11.25 },
  { "id": "frankenstein", "title": "Frankenstein", "author": "Mary Shelley", "price": 8.75 },
  { "id": "the-odyssey", "title": "The Odyssey", "author": "Homer", "price": 10.00 }
]
```

**What the code does**

- **Lines 1-8**: An array of six objects, one per book, each with an id, a title, an author, and a price. JSON keys are always in double quotes.

This script does something no page script can do: it reads that file from the disk, and writes a new file next to it.

```javascript
// report.js
import { readFileSync, writeFileSync } from "node:fs";

const books = JSON.parse(readFileSync("books.json", "utf8"));

let cents = 0;
const lines = [];
for (const book of books) {
  cents += Math.round(book.price * 100);
  lines.push(`${book.title} by ${book.author}`);
}

writeFileSync("titles.txt", lines.join("\n") + "\n");
console.log("Books read:", books.length);
console.log("Stock value:", (cents / 100).toFixed(2));
console.log("Wrote titles.txt");
```

**What the code does**

- **Line 1**: Import two functions from the built-in file system module. The name starts with node and a colon.
- **Line 3**: Read books.json as text, and parse the text into an array.
- **Lines 5-10**: Add up the prices in cents, and build one line of text per book.
- **Line 12**: Join the lines and write them to a new file, titles.txt.
- **Lines 13-15**: Print a short summary.
- **Output**: Six books were read from the disk, their prices add up to 67.48, and a new file now exists in the folder.

**Output**

```text
Books read: 6
Stock value: 67.48
Wrote titles.txt
```

The script can also be started through npm, using the name from `package.json`. The second command prints the file the script wrote.

```bash
# run.sh
npm run report
cat titles.txt
```

**Output**

```text

> harbor-tools@1.0.0 report
> node report.js

Books read: 6
Stock value: 67.48
Wrote titles.txt
Dune by Frank Herbert
War and Peace by Leo Tolstoy
Pride and Prejudice by Jane Austen
Moby-Dick by Herman Melville
Frankenstein by Mary Shelley
The Odyssey by Homer
```

Installing a package is one command. This one adds the code formatter Prettier at an exact version, and `--save-dev` records it as a tool for development. It needs the internet, so it is shown here and not run.

```bash
# install.sh
npm install --save-dev prettier@3.10.1
```

After that command, npm has edited `package.json` by itself. The file gained one section.

```json
// package.json
{
  "name": "harbor-tools",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "report": "node report.js"
  },
  "devDependencies": {
    "prettier": "^3.10.1"
  }
}
```

**What the code does**

- **Lines 1-7**: Everything you wrote is unchanged.
- **Lines 8-10**: The new section. It lists Prettier with a caret in front of the version, so a later npm install may pick a newer 3 release. The lock file records the exact one.

## Try it yourself

Add a second script to `package.json` named `titles` that runs a new file, `titles.js`. In that file, read `titles.txt` with `readFileSync`, split the text into lines, and print how many titles are longer than ten characters. Run it with `npm run titles`.

## Common mistakes

- Using `document` or `localStorage` in a Node script. They belong to the browser, and Node stops with a `ReferenceError` saying the name is not defined.
- Sharing or committing the `node_modules` folder. It is huge and specific to your computer. Share `package.json` and `package-lock.json`, and let `npm install` rebuild it.
- Running `npm install` in the wrong folder. npm works on the `package.json` in the current folder, so check where your terminal is before you install.

## What's next

- Node runs the same JavaScript outside the browser, with files and the system in place of a page.
- `package.json` describes a project: its name, its scripts, and the packages it needs.
- `npm install` downloads packages into `node_modules` and records exact versions in `package-lock.json`.

You can now run scripts and install tools. The next lesson installs three that almost every modern project uses: a development server and build tool, a linter that finds mistakes, and a formatter that tidies code.

---

The code from this lesson is in this folder: [`books.json`](books.json), [`package.json`](package.json), [`report.js`](report.js), [`where.js`](where.js).

← [Debugging JavaScript](../../4-javascript/79-debugging-javascript) · [Contents](../../README.md) · [Vite, ESLint, and Prettier](../../4-javascript/81-vite-eslint-prettier) →
