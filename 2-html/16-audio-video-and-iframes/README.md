# Audio, video, and iframes

Lesson 16 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/16-audio-video-and-iframes)

[![Watch the video: Audio, video, and iframes](figures/video.jpg)](https://www.youtube.com/watch?v=9L_5FG7UU3s)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=9L_5FG7UU3s)** · 14 min · available from 14 January 2027, 00:00 UTC

> In this lesson you'll embed audio, video with captions, and content from other sites, and know what each one costs your page.

## What you'll learn

- Add a sound file and a video file that a visitor can play
- Give a video a poster image and captions
- Explain why browsers block video that starts by itself with sound
- Place one page inside another with an `iframe`
- Name what each kind of embed costs a page, and how to keep that cost down

## Concept

Sound and video are added with the `audio` and `video` elements. They take a `src` path like an image does, but they are not void elements: each has a closing tag. Neither is usable until you add the `controls` attribute, which asks the browser to draw its own play button, timeline, and volume.

| Attribute  | What it does                                     |
|------------|--------------------------------------------------|
| `controls` | Draws the play button, timeline, and volume      |
| `width`, `height` | Reserve the space for a video, as for an image |
| `poster`   | Names an image to show until the video is played |

Media files are heavy. This chart compares four files used in this lesson, and the clips are only a few seconds long. Real footage runs for minutes, so a video is usually the heaviest thing a page can load.

![Measured from this lesson's own files.](figures/fig-01.jpg)

*Measured from this lesson's own files.*

Because of that weight, the `preload` attribute lets you say how much to download before anyone presses play. Most visitors never play a given clip, so downloading less is usually right.

| Value      | What is downloaded before play          |
|------------|-----------------------------------------|
| `none`     | Nothing                                 |
| `metadata` | Only the length and the picture size    |
| `auto`     | Whatever the browser decides, maybe all |

Instead of one `src`, a media element can hold several `source` elements, each naming the same clip in a different format. The browser plays the first one it understands. Any text you put inside the element is shown only by a browser too old to know the element at all.

```mermaid
flowchart TD
  A[Browser reads the video element] --> B{Can it play this source?}
  B -- yes --> C([Play it])
  B -- no --> D[Ask the same about the next source]
```

*Sources are tried in the order you wrote them.*

Captions are the alt text of video. They help people who cannot hear, and everyone watching with the sound off. A `track` element points at a caption file, a plain text file in a format called WebVTT that lists time ranges and the words to show during each. These are the two entries in this lesson's caption file.

| From | To   | Words on screen           |
|------|------|---------------------------|
| 0:00 | 0:02 | Welcome to Harbor Books.  |
| 0:02 | 0:04 | Come in and look around.  |

A video can be told to start without being asked. Browsers refuse to do that with sound, because nobody wants a page that starts talking. They allow it only when the video is also silent.

| Attribute  | Effect                                           |
|------------|--------------------------------------------------|
| `autoplay` | Starts by itself, but only if the video is muted |
| `muted`    | Starts with the sound off                        |
| `loop`     | Starts again when it reaches the end             |

An `iframe` is a window in your page that shows a different page. Maps, videos hosted on a video site, and payment forms are usually embedded this way. The page inside is complete and separate: it brings its own HTML, its own images, and its own scripts.

```mermaid
flowchart TD
  A[Your page] --> B[iframe]
  B --> C[Another complete page]
  C --> D[Its own HTML]
  C --> E[Its own images]
  C --> F[Its own scripts]
```

*An iframe loads a whole second page inside the first.*

Every embed is paid for by the visitor in download time. Each has one attribute that keeps the cost down. An iframe from another site adds a second cost: that site decides what appears in your page.

| Embed  | What it costs           | Keeps it cheap         |
|--------|-------------------------|------------------------|
| Audio  | One media file          | `preload="none"`       |
| Video  | The heaviest file there | `poster` and `preload` |
| Iframe | A whole second page     | `loading="lazy"`       |

## Code

Start with sound, and with the usual first attempt. This page has an `audio` element with a path to a real file, and nothing else.

```html
<!-- listen.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Listen</title>
  </head>
  <body>
    <h1>A welcome from the shop</h1>
    <audio src="media/welcome.mp3"></audio>
    <p>Three seconds, recorded at the counter.</p>
  </body>
</html>
```

**What the code does**

- **Line 9**: The audio element with its src and a closing tag. There is no controls attribute.
- **Line 10**: A paragraph after it.

The file is found, and there is nothing to see. Without `controls` an audio element takes up no space at all, so the paragraph sits directly under the heading.

![An audio element without controls is invisible.](figures/fig-04.jpg)

*An audio element without controls is invisible.*

One word fixes it. This version adds `controls`, and sets `preload` to `none` so the sound file is not fetched until someone presses play.

```html
<!-- listen.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Listen</title>
  </head>
  <body>
    <h1>A welcome from the shop</h1>
    <audio controls preload="none" src="media/welcome.mp3"></audio>
    <p>Three seconds, recorded at the counter.</p>
  </body>
</html>
```

**What the code does**

- **Line 9**: The same element with two more attributes. Controls has no value: writing the name is enough to switch it on.

The browser drew a complete player: play button, time, timeline, and volume. The time reads zero because, with `preload` set to `none`, the browser has not yet asked how long the clip is.

![The same page with the controls attribute added.](figures/fig-05.jpg)

*The same page with the controls attribute added.*

Now video. This element has a poster image, one source, a caption track, and a line of fallback text.

```html
<!-- tour.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Shop tour</title>
  </head>
  <body>
    <h1>Shop tour</h1>
    <video controls width="480" height="270" preload="metadata"
      poster="images/shop-tour-poster.jpg">
      <source src="media/shop-tour.mp4" type="video/mp4">
      <track kind="captions" src="media/shop-tour.vtt"
        srclang="en" label="English" default>
      Your browser cannot play this video.
    </video>
  </body>
</html>
```

**What the code does**

- **Line 9**: The video element, with controls, a size, and preload set to metadata.
- **Line 10**: The poster, an image to show before the video is played.
- **Line 11**: One source: the path to the file and its type, so the browser can tell whether it can play it without downloading it.
- **Lines 12-13**: The caption track. Kind says these are captions, src is the caption file, srclang and label name the language, and default turns the captions on.
- **Line 14**: Fallback text, shown only by a browser that does not know the video element.

Before anyone presses play, the browser shows the poster with the controls over it. The time reads four seconds, which it learned from the metadata without fetching the whole clip.

![The video before it is played, showing its poster image.](figures/fig-06.jpg)

*The video before it is played, showing its poster image.*

This is the same page about one second after a click on the video. The poster is gone, the clip is playing, and the first line of the caption file is on screen.

![The video playing, with the first caption shown.](figures/fig-07.jpg)

*The video playing, with the first caption shown.*

Last, an iframe. On a real site its `src` is usually a full URL to a map or a video service. Here it points at a second small page of our own, because this lesson's browser cannot reach the internet.

```html
<!-- hours.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Opening hours</title>
  </head>
  <body>
    <h2>Opening hours</h2>
    <p>Every day, 9 to 6.</p>
  </body>
</html>
```

**What the code does**

- **Lines 1-11**: A complete page of its own, with a doctype, a head, and a body. It works when opened directly.

The page that embeds it needs four attributes on the `iframe`: where the inner page is, a title, and a size.

```html
<!-- visit.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Visit Harbor Books</title>
  </head>
  <body>
    <h1>Visit Harbor Books</h1>
    <p>12 Quay Street.</p>
    <iframe src="hours.html" title="Opening hours"
      width="420" height="130" loading="lazy"></iframe>
    <p>Email hello@harborbooks.example.</p>
  </body>
</html>
```

**What the code does**

- **Line 10**: The iframe. Src is a relative path to the other page, and title names the frame for a screen reader.
- **Line 11**: Width and height set the size of the window onto that page. Loading set to lazy delays the inner page until the frame is nearly in view. The closing tag is required.

The bordered box is the iframe. Everything inside it comes from `hours.html`, and everything outside it comes from `visit.html`.

![One page shown inside another, in a bordered frame.](figures/fig-08.jpg)

*One page shown inside another, in a bordered frame.*

## Try it yourself

Record a few seconds of sound or video on your phone and copy the file next to a new HTML page. Add it with `controls`, then remove `controls` and reload to see the difference. Finally, write a second small page and show it inside the first with an `iframe` that has a `title`.

## Common mistakes

- Forgetting `controls`. The audio is invisible and the video is a still picture nobody can start. The file loaded correctly, so nothing looks broken in the code.
- Making a video play by itself with sound. The browser blocks it, and visitors who do hear it leave. Let people press play.
- Leaving the `title` off an `iframe`. A screen reader then announces only "frame", and the listener has to enter it to find out what it holds.

## What's next

- `audio` and `video` need `controls` to be usable, and a video should have a `poster`, a size, and captions in a `track`.
- Media is heavy: use `preload` to delay the download, and never start sound without being asked.
- An `iframe` loads a whole second page, so give it a `title`, a size, and `loading="lazy"`.

You now have every kind of content a page can hold: text, links, images, sound, video, and other pages. The next lesson is about arranging it, with elements that say which part of a page is the header, the navigation, the main content, and the footer.

---

The code from this lesson is in this folder: [`hours.html`](hours.html), [`listen.html`](listen.html), [`tour.html`](tour.html), [`visit.html`](visit.html).

← [Images](../../2-html/15-images) · [Contents](../../README.md) · [Semantic HTML and page structure](../../2-html/17-semantic-html-and-structure) →
