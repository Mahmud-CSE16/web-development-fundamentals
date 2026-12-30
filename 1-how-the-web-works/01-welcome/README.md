# Welcome and course overview

Lesson 1 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/01-welcome)

[![Watch the video: Welcome and course overview](figures/video.jpg)](https://www.youtube.com/watch?v=_jbO6jZeGO4)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=_jbO6jZeGO4)** · 11 min · available from 3 January 2027, 00:00 UTC

> In this lesson you'll see what you'll be able to build by the end, how the six parts of the course fit together, and how to work through each lesson so it sticks.

## What you'll learn

- Know what you will be able to build by the end of this course
- Tell apart the three languages every web page is made of
- See how the course is organized into six parts
- Learn how to work through a lesson so it sticks

## Concept

Welcome. You use websites every day, and you have decided to find out how they are made. That is the whole requirement for starting. This course begins before the first line of code, with what happens when you open a page, and ends with a site of your own on the internet.

```mermaid
flowchart LR
  A([You, today]) --> B[How the web works]
  B --> C[Build pages]
  C --> D[Make them interactive]
  D --> E([Your site, live])
```

*The whole journey, from visitor to builder.*

You do not need any programming experience, and you do not need to be good at math. Building for the web is a craft, and a craft is learned by doing small things repeatedly. If you can follow a recipe and notice when a step went wrong, you have what this course needs.


| You need                                | You do not need              |
|-----------------------------------------|------------------------------|
| A computer you can install software on  | Any programming experience   |
| A web browser                           | Math beyond arithmetic       |
| Twenty minutes a day                    | A design background          |

A web page is made of three languages, and each one has a single job. The easiest way to remember them is a house. The frame decides what rooms exist, the paint and furniture decide how it looks, and the wiring decides what happens when you flip a switch.

| Language   | Its job            | In a house          |
|------------|--------------------|---------------------|
| HTML       | Structure, content | Frame and rooms     |
| CSS        | Appearance, layout | Paint and furniture |
| JavaScript | Behavior           | Wiring and switches |

The browser reads all three and combines them into the page you see. They are separate on purpose, so you can change the look without touching the content, and change the behavior without touching the look.

```mermaid
flowchart LR
  A[HTML] --> D(Browser)
  B[CSS] --> D
  C[JavaScript] --> D
  D --> E([The page you see])
```

*Three languages go in, one page comes out.*

There is a fourth language in this course, `TypeScript`. It is JavaScript with a safety net: it checks your code for a whole category of mistakes before the code ever runs. Most professional teams use it, so you will learn it once JavaScript feels comfortable.

The course has six parts. Each part is complete in itself and ends with something you built, so you can stop after any part and still have a real skill.

```mermaid
flowchart LR
  A([How the web works]) --> B([HTML])
  B --> C([CSS])
  C --> D([JavaScript])
  D --> E([TypeScript])
  E --> F([Going pro])
```

*Six parts, in the order a page is built.*

Here is what each part gives you. The lesson counts tell you where the work is: JavaScript is the longest because it is the first real programming language you learn.

| Part              | You come out able to                      | Lessons |
|-------------------|-------------------------------------------|---------|
| How the web works | Explain what happens when a page loads    | 11      |
| HTML              | Build a multi-page site by hand           | 15      |
| CSS               | Style it for phones and wide screens      | 25      |
| JavaScript        | Make pages respond and load data          | 31      |
| TypeScript        | Catch mistakes before the code runs       | 14      |
| Going pro         | Publish, speed up, and secure a site      | 6       |

You learn by building, and the middle four parts each contain two projects. The first is your own portfolio, a personal site with your name on it. The second is the website of a small bookshop, built the way you would build a site for a client.

| Project   | Whose site       | When                    | What it trains              |
|-----------|------------------|-------------------------|-----------------------------|
| Portfolio | Yours            | Middle of each part     | Using each idea right away  |
| Bookshop  | A client's       | End of each part        | Putting a whole part to work |

Both projects grow as you go. Each part adds one layer to them, in the same order a page is built, and in the final part you put your portfolio on the internet.

```mermaid
flowchart LR
  A[HTML: the pages] --> B[CSS: the design]
  B --> C[JavaScript: the behavior]
  C --> D[TypeScript: safer code]
  D --> E([Your portfolio, live])
```

*Every part adds one layer to both projects.*

Every lesson has the same shape, so you always know where you are. The code you see was actually run, and the output shown is what it produced.

```mermaid
flowchart LR
  A[What you'll learn] --> B[Concept]
  B --> C[Code]
  C --> D[Try it yourself]
  D --> E[Common mistakes]
  E --> F[Recap]
```

*Every lesson follows this shape.*

To get the most out of a lesson, watch or read it once without touching the keyboard. Then type the code yourself and compare your result with the lesson's. Then do the exercise. One lesson a day is a good pace.

```mermaid
flowchart LR
  A[Watch or read once] --> B[Type the code yourself]
  B --> C[Compare with the lesson]
  C --> D[Do the exercise]
  D --> E[Next lesson tomorrow]
```

*The daily loop that makes the course stick.*

## Code

You do not need to understand this yet. It is a complete web page in a single file, with all three languages in it, so you can see where you are heading. By the end of the JavaScript part you will be able to write every line.

```html
<!-- preview.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <style>
      h1 { color: darkslateblue; }
    </style>
  </head>
  <body>
    <h1>Harbor Books</h1>
    <p>Open every day, 9 to 6.</p>
    <button onclick="alert('Welcome in')">Say hello</button>
  </body>
</html>
```

**What the code does**

- **Lines 1-2**: The first two lines tell the browser this is an HTML document written in English.
- **Lines 3-8**: The head holds information about the page. The title appears on the browser tab, and the style part is CSS: one rule that colors the heading.
- **Lines 9-13**: The body is what a visitor sees. A heading, a paragraph, and a button, all written in HTML.
- **Line 12**: The button carries one small piece of JavaScript: when someone clicks it, show a message.

This is that file opened in a real browser. Fifteen lines of text became a heading, a sentence, and a button you can click.

![The same fifteen lines, as a browser shows them.](figures/fig-07.jpg)

*The same fifteen lines, as a browser shows them.*

## Try it yourself

Open any website you use often. Look at one page and sort what you see into three lists: things that are content, things that are appearance, and things that happen when you click or type. You have just separated HTML, CSS, and JavaScript by eye.

## Common mistakes

- Watching without typing. Reading code trains you to recognize it; typing it trains you to produce it. Type every example, even the short ones.
- Skipping ahead to JavaScript because it sounds like the real programming. JavaScript changes HTML and CSS, so without those two there is nothing for it to work on.
- Trying to memorize every tag and property. Nobody does. Working developers look things up all day; what they remember is what is possible and where to find it.

## What's next

- A web page is three languages with three jobs: HTML for structure, CSS for appearance, JavaScript for behavior.
- The course has six parts, and the middle four each contain two projects: your own portfolio, then a bookshop site.
- Type every example and do every exercise; one lesson a day is enough.

You know where the course is going. Before writing any page, it helps to know the road a page travels to reach a screen, so the next lesson follows a message across the internet.

---

The code from this lesson is in this folder: [`preview.html`](preview.html).

[Contents](../../README.md) · [How the internet works](../../1-how-the-web-works/02-how-the-internet-works) →
