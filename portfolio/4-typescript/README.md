# Your portfolio website, step 4: TypeScript

![The finished page](screenshot.jpg)

In this step you'll convert your portfolio's script to TypeScript, type the project data, and let the compiler find the mistakes for you.

## What you'll practise

- Convert a working script to TypeScript by renaming it and reading the compiler's list
- Sort a long list of type errors into a few kinds and fix one kind at a time
- Describe the project data with a `Project` interface and a union for the tag
- Type DOM lookups and event handlers so a missing element cannot slip through
- Confirm the result with a clean `tsc` run and a working page

## Learn it

- Written lesson: [Portfolio project: converting to TypeScript](https://hexcursion.com/courses/web-development-fundamentals/93-portfolio-in-typescript)
- Video: [watch on YouTube](https://www.youtube.com/watch?v=1jb8veUyEDA), available from 4 March 2027, 00:00 UTC

## What changed since the last step

- New: `app.ts`
- Updated: `app.js`

## Run it

Open `index.html` in your browser. That's it.

The `.ts` files are the TypeScript source and the `.js` files beside them are what the browser
runs. Check the types with:

```bash
npx -p typescript@7.0.2 tsc --noEmit
```

## Files

- `about-projects.css`
- `app.js`
- `app.ts`
- `contact-footer.css`
- `dark.css`
- `header-hero.css`
- `index.html`
- `interactive.css`
- `styles.css`
- `wide.css`
- `images/`, `media/`: the pictures this step uses

## Make it yours

Change the words, the colors and the photos, then share it with friends and family. When you are ready, the last part of the course shows you how to put it online.
