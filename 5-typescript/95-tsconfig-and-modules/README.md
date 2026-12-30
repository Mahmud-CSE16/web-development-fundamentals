# tsconfig and modules

Lesson 95 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/95-tsconfig-and-modules)

[![Watch the video: tsconfig and modules](figures/video.jpg)](https://www.youtube.com/watch?v=FytSds1TTck)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=FytSds1TTck)** · 14 min · available from 5 March 2027, 00:00 UTC

> In this lesson you'll configure a TypeScript project, and use libraries that ship their own types or need them installed.

## What you'll learn

- Put a project's compiler options in `tsconfig.json` and run `tsc` with no arguments
- Choose the handful of options a small project needs
- Let `tsc` write the JavaScript files into an output folder
- Share types and functions between `.ts` files with `export`, `import`, and `import type`
- Find out where a library's types come from, and what to do when they are missing

## Concept

So far every check was one long command: the flags, then one file name. That does not scale. A project has many files, and everyone working on it must use the same options. A file named `tsconfig.json` in the project folder holds the options once. Run `tsc` there with no arguments, and it reads the file and checks the whole project.

```mermaid
flowchart LR
  A[tsconfig.json] --> B(tsc)
  C[Every file in src] --> B
  B --> D([One list of errors])
```

*The options and the file list come from the config, not from what you type.*

The file is a JSON object. Its `compilerOptions` hold the settings, and `include` says which folders belong to the project. There are more than a hundred options, and a small project needs about six of them.

| Option                 | What it decides                                        |
|------------------------|--------------------------------------------------------|
| `strict`               | Turns on the full set of checks                        |
| `target`               | Which version of JavaScript to write                   |
| `module`               | How `import` and `export` appear in the output         |
| `rootDir` and `outDir` | Where the source files are, and where the output goes  |
| `verbatimModuleSyntax` | Type imports must be marked, so they can be removed    |
| `include`              | Which folders are part of the project                  |

Until now `tsc` only checked. It has a second job: writing the JavaScript. With an `outDir` set and no `--noEmit`, every `.ts` file under `src` gets a `.js` twin in the output folder, with the types removed. That folder is what a browser loads. Nobody edits it by hand.

```mermaid
flowchart LR
  A[src/catalog.ts] --> C(tsc)
  B[src/main.ts] --> C
  C --> D[dist/catalog.js]
  C --> E[dist/main.js]
  D --> F([The browser or Node])
  E --> F
```

*You write src. The compiler writes dist.*

Modules work in TypeScript the way they do in JavaScript: `export` in one file, `import` in another. One thing is new. A type can be exported too, but it will not exist when the code runs. So an import of a type is written `import type`, which tells every tool that this line can be deleted along with the other types.

| You write                                   | What it is         | In the JavaScript output   |
|---------------------------------------------|--------------------|----------------------------|
| `export interface Book`                     | A type export      | Removed                    |
| `import type { Book } from "./catalog.ts"`  | A type-only import | Removed                    |
| `import { books } from "./catalog.ts"`      | A real import      | Kept, as `./catalog.js`    |

Code you install from npm is JavaScript, so where do its types come from? There are three cases. Many libraries, such as Vite, include their types in the package. Older JavaScript libraries, such as lodash, do not, and volunteers publish the types separately in a package whose name starts with `@types/`. If neither exists, you describe the few functions you use yourself.

```mermaid
flowchart TD
  A[You import a library] --> B{Types inside the package?}
  B -- yes --> C([Nothing to do])
  B -- no --> D{"Is there an @types package?"}
  D -- yes --> E([Install it as a dev dependency])
  D -- no --> F([Write a small declaration file])
```

*Three places a library's types can come from.*

In all three cases the types live in a `declaration file`, a file ending in `.d.ts`. It contains no code that runs. It only states what the JavaScript next to it offers: the names, the parameters, and the return types. It is the label on the parcel again, written for the compiler.

| File         | Holds                                    | Read by               |
|--------------|------------------------------------------|-----------------------|
| `index.js`   | The code that runs                       | Node or the browser   |
| `index.d.ts` | Only types: names, parameters, results   | `tsc` and your editor |

## Code

A project with two source files in a folder named `src`. The first is a module: it exports a type, a list, and a function.

```typescript
// src/catalog.ts
export interface Book {
  title: string;
  price: number;
}

export const books: Book[] = [
  { title: "War and Peace", price: 14.5 },
  { title: "Moby-Dick", price: 11.25 },
  { title: "Frankenstein", price: 8.75 },
];

export function totalPrice(list: Book[]): number {
  let total = 0;
  for (const book of list) {
    total = total + book.price;
  }
  return total;
}
```

**What the code does**

- **Lines 1-4**: An interface with the word export in front, so other files may use it.
- **Lines 6-10**: An exported list of three books, typed as a Book array.
- **Lines 12-18**: An exported function that adds up the prices of whatever list it is given.

The second file uses the first. The list and the function are real values, so they arrive through a normal `import`. `Book` is only a type, so it arrives through `import type`. Node can run this file directly, which is why the path ends in `.ts`.

```typescript
// src/main.ts
import { books, totalPrice } from "./catalog.ts";
import type { Book } from "./catalog.ts";

const cheapest: Book = books[2];

console.log(`${books.length} books, total ${totalPrice(books)}`);
console.log(`Cheapest: ${cheapest.title}`);
```

**What the code does**

- **Line 1**: Import two values from the catalog module. The path names the real file, catalog.ts.
- **Line 2**: Import the Book type. The word type marks the whole line as removable.
- **Line 4**: Use the type in an annotation, and take the third book from the list.
- **Lines 6-7**: Print the number of books with the total, then the title of the cheapest.
- **Output**: Node removed the types, followed the import to the second file, and ran both. Three books, thirty-four point five, and Frankenstein.

**Output**

```text
3 books, total 34.5
Cheapest: Frankenstein
```

Now the configuration. This file is real: the commands in this lesson read it. It sits in the project folder, next to `src`.

```json
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "target": "es2022",
    "module": "esnext",
    "verbatimModuleSyntax": true,
    "rewriteRelativeImportExtensions": true,
    "rootDir": "src",
    "outDir": "dist"
  },
  "include": ["src"]
}
```

**What the code does**

- **Line 2**: Everything inside compilerOptions is a setting for the compiler.
- **Line 3**: strict, so you never have to type the flag again.
- **Lines 4-5**: Write JavaScript in the 2022 version of the language, and keep import and export as they are.
- **Line 6**: Type imports must be marked with the word type. The compiler reports an error if you forget.
- **Line 7**: In the output, a path ending in .ts is rewritten to end in .js, because that is the file that will exist there.
- **Lines 8-9**: The sources are in src. The JavaScript goes into a folder named dist.
- **Line 11**: Only the src folder belongs to the project.

Run `tsc` with nothing after it. It finds `tsconfig.json`, checks both files, and writes the JavaScript. The other three commands list the output folder, print one of the files, and run it.

```bash
# build.sh
npx -y -p typescript@7.0.2 tsc
ls dist
cat dist/main.js
node dist/main.js
```

**What the code does**

- **Line 1**: No flags and no file names. Everything comes from the config file.
- **Line 2**: List what the compiler wrote into dist.
- **Line 3**: Print the JavaScript version of main.
- **Line 4**: Run that JavaScript with Node.
- **Output**: tsc itself printed nothing, so there were no errors. The first two lines are the folder: one js file for each ts file. Then the contents of main.js. The type import is gone, the annotation on cheapest is gone, and the path now says catalog.js. The last two lines are the program's output, the same as before.

**Output**

```text
catalog.js
main.js
import { books, totalPrice } from "./catalog.js";
const cheapest = books[2];
console.log(`${books.length} books, total ${totalPrice(books)}`);
console.log(`Cheapest: ${cheapest.title}`);
3 books, total 34.5
Cheapest: Frankenstein
```

Now a library. This one is pretend: three lines of plain JavaScript, placed in `node_modules` by hand, as if `npm install tiny-slug` had downloaded it. It turns a title into a `slug`, the lowercase, dash-separated form used in web addresses.

```javascript
// node_modules/tiny-slug/index.js
export function slugify(text) {
  return text.toLowerCase().replaceAll(" ", "-");
}
```

Every package has a `package.json`. This one names the package and its main file, and it mentions no types anywhere.

```json
// node_modules/tiny-slug/package.json
{
  "name": "tiny-slug",
  "version": "1.0.0",
  "type": "module",
  "main": "index.js"
}
```

**What the code does**

- **Lines 2-3**: The name you import it by, and its version.
- **Lines 4-5**: It uses import and export, and index.js is the file you get when you import the package.

A third source file imports the library by its package name and uses it on every title. Node has no problem with it.

```typescript
// src/slugs.ts
import { slugify } from "tiny-slug";
import { books } from "./catalog.ts";

for (const book of books) {
  console.log(slugify(book.title));
}
```

**What the code does**

- **Line 1**: Import slugify from the package. A bare name with no dot or slash means: look in node_modules.
- **Line 2**: Import the book list from our own module.
- **Lines 4-6**: Print the slug of each title.
- **Output**: Three slugs, lowercase with dashes. The JavaScript works.

**Output**

```text
war-and-peace
moby-dick
frankenstein
```

The compiler sees it differently. Check the project again, without writing files this time.

```bash
# check.sh
npx -y -p typescript@7.0.2 tsc --noEmit
```

**Output**

```text
src/slugs.ts(1,25): error TS7016: Could not find a declaration file for module 'tiny-slug'. 'node_modules/tiny-slug/index.js' implicitly has an 'any' type.
  Try `npm i --save-dev @types/tiny-slug` if it exists or add a new declaration (.d.ts) file containing `declare module 'tiny-slug';`
```

The error names the problem and both cures: install `@types/tiny-slug` if it exists, or add a declaration file. For a real library the first cure is one command. It needs the internet, so it is shown here with a real package name and not run.

```bash
# install-types.sh
npm install --save-dev @types/lodash
```

That command would put declaration files into `node_modules/@types`, and the error would be gone. Our pretend library has no such package, so take the error's second suggestion and write a declaration file in `src`. `declare module` says: here is what the package with this name offers.

```typescript
// src/tiny-slug.d.ts
declare module "tiny-slug" {
  export function slugify(text: string): string;
}
```

Check once more. The message is printed only if the compiler found nothing.

```bash
# check-again.sh
npx -y -p typescript@7.0.2 tsc --noEmit && echo "tsc: no errors"
```

**Output**

```text
tsc: no errors
```

## Try it yourself

Add a fourth file, `src/cheap.ts`, that imports `books` and the `Book` type from the catalog and prints the titles that cost less than 12. Run it with Node, then run `tsc` and look for `cheap.js` in `dist`. Finally, call `slugify(1984)` in it and read what the compiler says now that the library has types.

## Common mistakes

- Running `tsc src/main.ts` inside a project. A file name on the command line and a `tsconfig.json` do not mix: `tsc` stops and says the config will not be loaded. In a project, run it with no file names.
- Importing a type with a plain `import`. The type does not exist at run time, so Node stops and says the module does not provide that export. Write `import type`.
- Editing a file in `dist`. The next run of `tsc` overwrites it. Change the `.ts` file in `src` and build again.

## What's next

- `tsconfig.json` holds a project's compiler options. Run `tsc` with no arguments and it checks every file the config includes.
- With `outDir` set, `tsc` writes a `.js` file for each `.ts` file. You edit `src`, and the output folder is generated.
- A library's types come from a `.d.ts` file: inside the package, in an `@types` package, or written by you.

You now have every piece: types for your data, checks for outside data, typed DOM code, a project configuration, and modules. The next lesson uses all of them at once, and moves the Harbor Books app from JavaScript to TypeScript one file at a time.

---

The code from this lesson is in this folder: [`tsconfig.json`](tsconfig.json).

← [Typing API data](../../5-typescript/94-typing-api-data) · [Contents](../../README.md) · [Project: converting to TypeScript](../../5-typescript/96-project-convert-to-typescript) →
