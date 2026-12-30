# Harbor Books, step 4: TypeScript

![The finished page](screenshot.jpg)

In this step you'll migrate the bookshop app from JavaScript to TypeScript one file at a time.

## What you'll practise

- Turn a JavaScript project into a TypeScript project without changing a line of code
- Migrate one file at a time, in an order that keeps the error list short
- Give the catalog a `Book` interface and check the fetched data at run time
- Type the reading list, including what comes back from `localStorage`
- Finish with typed DOM code, a clean check, and a site that still works

## Learn it

- Written lesson: [Project: converting to TypeScript](https://hexcursion.com/courses/web-development-fundamentals/96-project-convert-to-typescript)
- Video: [watch on YouTube](https://www.youtube.com/watch?v=SsUdkrDQ_5w), available from 5 March 2027, 12:00 UTC

## What changed since the last step

- New: `catalog.ts`
- New: `js/books.ts`
- New: `js/reading-list.ts`
- New: `tsconfig.json`
- Updated: `catalog.js`
- Updated: `js/books.js`
- Updated: `js/reading-list.js`

## Run it

This step loads data or JavaScript modules, which browsers only allow from a server.
In this folder, run:

```bash
npx serve .
```

then open the address it prints and go to `index.html`.

The `.ts` files are the TypeScript source and the `.js` files beside them are what the browser
runs. Check the types with:

```bash
npx -p typescript@7.0.2 tsc --noEmit
```

## Files

- `book.html`
- `books.json`
- `catalog.css`
- `catalog.html`
- `catalog.js`
- `catalog.ts`
- `contact.html`
- `index.html`
- `js/books.js`
- `js/books.ts`
- `js/reading-list.js`
- `js/reading-list.ts`
- `styles.css`
- `tsconfig.json`
- `images/`, `media/`: the pictures this step uses

## Make it yours

Change the words, the colors and the photos, then share it with friends and family. When you are ready, the last part of the course shows you how to put it online.
