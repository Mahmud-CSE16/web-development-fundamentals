# Vite, ESLint, and Prettier

Lesson 81 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/81-vite-eslint-prettier)

[![Watch the video: Vite, ESLint, and Prettier](figures/video.jpg)](https://www.youtube.com/watch?v=TeL_EhCySdc)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=TeL_EhCySdc)** · 14 min · available from 22 February 2027, 12:00 UTC

> In this lesson you'll set up the tools a real project uses: a development server and build, a linter, and a formatter.

## What you'll learn

- Say what a development server, a build, a linter, and a formatter each do
- Add Vite, ESLint, and Prettier to a project's `package.json` at exact versions
- Read the configuration file of each tool
- Tell a change a formatter makes from a problem a linter reports
- Run each tool through an npm script

## Concept

A project that grows past a few files picks up three chores. Someone has to serve the files while you work and package them for visitors. Someone has to catch the small mistakes before they become bugs. And someone has to keep the code laid out the same way in every file. Three tools take one chore each, and these are the versions this course pins.

| Tool     | Its job                          | Version   |
|----------|----------------------------------|-----------|
| Vite     | Development server and build     | 8.4.0     |
| ESLint   | Linter: finds likely mistakes    | 10.16.0   |
| Prettier | Formatter: tidies the layout     | 3.10.1    |

All three are npm packages, installed as development tools the way the previous lesson showed. Installing needs the internet, and these lessons are built without it. So this lesson shows configuration files, code before and after, and diagrams. It does not show live tool output, apart from one screenshot of the page itself.

```mermaid
flowchart LR
  A["package.json"] --> B(npm install)
  B --> C[vite]
  B --> D[eslint]
  B --> E[prettier]
```

*A diagram: one install puts all three tools in node_modules.*

Vite has two modes. The first is a `development server`: a small web server on your own computer that serves the project while you work. It watches your files, and when you save one, it updates the open page for you: a style change is swapped in place, and a script change reloads the page automatically.

```mermaid
sequenceDiagram
  participant Y as You
  participant V as Vite dev server
  participant B as Browser
  B->>V: Request the page
  V-->>B: The page and its modules
  Y->>V: Save a file
  V-->>B: The update
```

*A diagram of the development server. Saving updates the open page.*

The second mode is the `build`. Files that are comfortable to write are not the best files to send to visitors. The build starts at `index.html`, follows every `import`, joins the modules into a few files, strips out spaces and comments, and writes the result into a folder named `dist`. That folder is what goes on a web server.

```mermaid
flowchart LR
  A["index.html"] --> D(vite build)
  B["src/main.js"] --> D
  C["src/greeting.js"] --> D
  D --> E["dist/index.html"]
  D --> F["dist/assets/index-HASH.js"]
```

*A diagram of the build. Many source files in, a few compact files out.*

A `linter` reads your code without running it and reports patterns that are usually mistakes. Each pattern is a named `rule` that you switch on in a configuration file. These are the four rules this lesson uses.

| Rule             | What it reports                               |
|------------------|-----------------------------------------------|
| `no-unused-vars` | A variable that is created and never used     |
| `no-var`         | `var`, where `let` or `const` belongs         |
| `prefer-const`   | `let` on a variable that never changes        |
| `eqeqeq`         | Two equals signs where three are safer        |

A `formatter` does something different. It ignores what the code means and rewrites only how it is laid out: indentation, spaces, quotes, semicolons, where lines break. It never changes what the program does, which is why you can let it rewrite a file without reading the result.

| Question                   | ESLint                  | Prettier          |
|----------------------------|-------------------------|-------------------|
| What does it look at?      | Likely mistakes         | Layout            |
| Does it rewrite the file?  | Only for some rules     | Yes, all of it    |
| Can a fix change behavior? | Yes, so you review it   | No                |

You start each tool through an npm script, so nobody has to remember the real commands. Most editors can also run the linter and the formatter every time you save a file.

| You type         | It runs            | What happens                         |
|------------------|--------------------|--------------------------------------|
| `npm run dev`    | `vite`             | Starts the development server        |
| `npm run build`  | `vite build`       | Writes the `dist` folder             |
| `npm run lint`   | `eslint .`         | Lists problems in every file         |
| `npm run format` | `prettier --write .` | Rewrites every file's layout       |

## Code

The project starts with its `package.json`. The versions have no caret in front, so `npm install` fetches exactly these.

```json
// package.json
{
  "name": "harbor-books",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "format": "prettier --write ."
  },
  "devDependencies": {
    "eslint": "10.16.0",
    "prettier": "3.10.1",
    "vite": "8.4.0"
  }
}
```

**What the code does**

- **Lines 1-4**: The project's name, a flag that stops it from being published to the registry by accident, and the module type.
- **Lines 5-10**: Four scripts, one per job. The dot after eslint and after prettier means this whole folder.
- **Lines 11-15**: The three tools as development dependencies, each at one exact version.

A Vite project keeps `index.html` in the top folder and the JavaScript in `src`. The page loads one script, as a module.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <script type="module" src="/src/main.js"></script>
  </head>
  <body>
    <h1>Harbor Books</h1>
    <p id="status">Loading</p>
  </body>
</html>
```

**What the code does**

- **Lines 3-6**: The head. The script tag has type module, and its address starts with a slash, which means the top of the site.
- **Lines 7-10**: A heading and a paragraph with the id status, holding placeholder text.

One small module exports a function.

```javascript
// src/greeting.js
export function greeting(name) {
  return `Welcome to ${name}.`;
}
```

The entry file imports it and writes the result into the page.

```javascript
// src/main.js
import { greeting } from "./greeting.js";

document.querySelector("#status").textContent = greeting("Harbor Books");
```

This is that page in a browser, served as plain files. Vite's development server shows the same page at an address such as `localhost:5173`, and updates it when you save.

![The page the tooling serves, a heading and a line written by two modules.](figures/fig-04.jpg)

*The page the tooling serves, a heading and a line written by two modules.*

Vite needs no configuration for a project laid out this way. When you want to change a default, you write a `vite.config.js`. This one only states the defaults out loud.

```javascript
// vite.config.js
import { defineConfig } from "vite";

export default defineConfig({
  server: { port: 5173 },
  build: { outDir: "dist" },
});
```

**What the code does**

- **Line 1**: Import a helper from the vite package.
- **Line 3**: Export the configuration object as the file's default export, which is where Vite looks for it.
- **Line 4**: The development server listens on port 5173.
- **Line 5**: The build writes into a folder named dist.

Now the other two tools, on one deliberately untidy file. It runs, and it prints the cart's total in cents.

```javascript
// cart.js
var cart=[{title:"Dune",cents:1299},{title:'Frankenstein',cents:875}]
let discount = 0
function total(items){
let sum=0
    for(const item of items){sum+=item.cents}
  if(sum == 0) return "empty"
  return sum
}
console.log( total(cart) )
```

**What the code does**

- **Line 1**: An array on one long line, with two kinds of quotes and no spaces.
- **Line 2**: A variable that nothing uses.
- **Lines 3-8**: A function with uneven indentation and no semicolons.
- **Line 6**: A comparison with two equals signs.
- **Line 9**: Print the total.
- **Output**: Untidy code still runs. The total is 2174 cents.

**Output**

```text
2174
```

Prettier's configuration is a small JSON file. These two settings are its defaults, written out: end statements with a semicolon, and use double quotes.

```json
// .prettierrc.json
{
  "semi": true,
  "singleQuote": false
}
```

This is the same file after `npm run format`. Every change is layout. I produced this version by running Prettier 3.10.1 on the file above outside the lesson.

```javascript
// cart.js
var cart = [
  { title: "Dune", cents: 1299 },
  { title: "Frankenstein", cents: 875 },
];
let discount = 0;
function total(items) {
  let sum = 0;
  for (const item of items) {
    sum += item.cents;
  }
  if (sum == 0) return "empty";
  return sum;
}
console.log(total(cart));
```

**What the code does**

- **Lines 1-4**: The array is split over lines, one object per line, and both titles use double quotes now.
- **Line 5**: A semicolon was added. The unused variable is still here.
- **Lines 6-13**: The function is indented evenly, and the loop body got its own line.
- **Line 11**: The two equals signs are untouched. A formatter does not judge the code.
- **Line 14**: The extra spaces inside the parentheses are gone.

ESLint's configuration is a JavaScript file that exports an array. Each object in the array is one block of settings.

```javascript
// eslint.config.js
export default [
  { ignores: ["dist/"] },
  {
    files: ["**/*.js"],
    rules: {
      "no-unused-vars": "error",
      "no-var": "error",
      "prefer-const": "error",
      eqeqeq: "error",
    },
  },
];
```

**What the code does**

- **Line 1**: The file's default export is an array.
- **Line 2**: The first block tells ESLint to skip the dist folder, because built files are not yours to fix.
- **Lines 3-4**: The second block applies to every JavaScript file in every folder.
- **Lines 5-10**: Four rules, each set to error, the level that makes the lint command fail.

`npm run lint` on the formatted file reports four problems. This table is what ESLint 10.16.0 printed when I ran it outside the lesson, one row per problem.

| Line | Rule             | Message                                  |
|------|------------------|------------------------------------------|
| 1    | `no-var`         | Unexpected var, use let or const instead |
| 5    | `no-unused-vars` | 'discount' is assigned a value but never used |
| 5    | `prefer-const`   | 'discount' is never reassigned. Use 'const' instead |
| 11   | `eqeqeq`         | Expected '===' and instead saw '=='      |

Fixing them is your decision, one at a time. Here `var` becomes `const`, the unused variable is deleted, and the comparison gets its third equals sign.

```javascript
// cart.js
const cart = [
  { title: "Dune", cents: 1299 },
  { title: "Frankenstein", cents: 875 },
];
function total(items) {
  let sum = 0;
  for (const item of items) {
    sum += item.cents;
  }
  if (sum === 0) return "empty";
  return sum;
}
console.log(total(cart));
```

**What the code does**

- **Line 1**: const in place of var.
- **Line 5**: The line that declared discount is gone, so the function starts here.
- **Line 10**: Three equals signs.
- **Output**: The same total as the untidy file. Formatting and these lint fixes changed how the code reads, not what it does.

**Output**

```text
2174
```

## Try it yourself

In a new folder, create the `package.json` from this lesson and run `npm install`. Add the `index.html` and the two files in `src`, then run `npm run dev` and open the address it prints. Change the text in `greeting.js`, save, and watch the page update without touching the browser.

## Common mistakes

- Expecting the formatter to find bugs. Prettier made the untidy file readable and left all four problems in it. Layout and correctness are separate jobs.
- Editing files inside `dist`. The next build overwrites the folder. Change the source files and build again.
- Installing the tools without exact versions on a team. Two people with different Prettier versions reformat each other's files back and forth. Pin the version and share the lock file.

## What's next

- Vite serves the project while you work and builds a compact `dist` folder for visitors.
- ESLint reports likely mistakes by named rules; Prettier rewrites layout and never changes behavior.
- Each tool has one configuration file and one npm script.

You now have every piece of the JavaScript part of this course: the language, the page, data from a server, storage, and the tools. The next lesson puts them together in one project, the bookshop's catalog, with search and a saved reading list.

---

The code from this lesson is in this folder: [`.prettierrc.json`](.prettierrc.json), [`cart.js`](cart.js), [`eslint.config.js`](eslint.config.js), [`index.html`](index.html), [`package.json`](package.json), [`vite.config.js`](vite.config.js).

← [Node and npm](../../4-javascript/80-node-and-npm) · [Contents](../../README.md) · [Project: an interactive web app](../../4-javascript/82-project-interactive-app) →
