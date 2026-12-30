# Git and GitHub

Lesson 97 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/97-git-and-github)

[![Watch the video: Git and GitHub](figures/video.jpg)](https://www.youtube.com/watch?v=lSmZZwRBVM4)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=lSmZZwRBVM4)** · 14 min · available from 9 March 2027, 00:00 UTC

> In this lesson you'll save your work as commits, branch, push to GitHub, and open a pull request.

## What you'll learn

- Explain what a commit is and why Git keeps a history of them
- Save changes with `git add` and `git commit`, and read the history
- Create a branch, work on it, and merge it back
- Tell Git apart from GitHub, and describe what `git push` sends
- Describe the steps of a pull request

## Concept

Without a tool, saving a version of a project means copying the folder: `portfolio-final`, `portfolio-final-2`. `Git` does that job properly. Each time you ask, it records a snapshot of the whole project, called a `commit`, with a message saying what changed. The commits form a history you can read and go back to.

```mermaid
flowchart LR
  A([Add the home page]) --> B([Add the stylesheet])
  B --> C([Add the contact page])
  C --> D([Fix a typo])
```

*A history is a chain of commits, each with a message.*

A change passes through three places before it is history. You edit files in the working folder. You choose which changes belong in the next commit by adding them to the staging area. Then you commit, and Git stores the snapshot in the repository. It is like packing a parcel, then sealing and labeling it.

```mermaid
flowchart LR
  A[Working folder] --> B([git add])
  B --> C[Staging area]
  C --> D([git commit])
  D --> E[Repository]
```

*Edit, choose, save. The staging area is the open parcel.*

Five commands cover the daily work. They all run in a terminal, inside the project folder.

| Command      | What it does                             |
|--------------|------------------------------------------|
| `git init`   | Turns a folder into a repository         |
| `git status` | Shows what changed since the last commit |
| `git add`    | Puts a change in the staging area        |
| `git commit` | Saves the staged changes as a snapshot   |
| `git log`    | Lists the commits, newest first          |

A `branch` is a separate line of commits. You make one to try something without touching the version that works, which lives on a branch usually named `main`. When the work is good, you merge it: the branch's commits become part of `main`.

```mermaid
flowchart LR
  A([Commit 1]) --> B([Commit 2])
  B --> C([main continues])
  B -.-> D([Branch: contact page])
  D -.-> E([Merge into main])
  C --> E
```

*A branch leaves main, collects commits, and is merged back.*

Git and GitHub are two different things. Git is a program on your computer, and everything so far works with no internet. `GitHub` is a website that keeps a copy of your repository online. GitLab and Bitbucket are other sites that do the same job.

| Question | Git | GitHub |
|---|---|---|
| What it is | A program | A website |
| Where it runs | Your computer | The internet |
| What it holds | Your repository | A copy of it, called a remote |
| Needs an account | No | Yes |

Two commands move commits between the copies. `git push` uploads commits you made to the remote. `git pull` downloads commits someone else pushed. This figure is a diagram, because this lesson cannot reach the internet.

```mermaid
sequenceDiagram
  participant Y as Your computer
  participant G as GitHub
  participant T as A teammate
  Y->>G: git push
  G-->>T: git pull
  T->>G: git push
  G-->>Y: git pull
```

*The remote sits in the middle. Nobody copies files by hand.*

On a team, nobody commits straight to `main`. You push a branch and open a `pull request` on GitHub: a page that shows your changes and asks for them to be merged. Someone reviews it, and one button merges it.

```mermaid
flowchart TD
  A[Make a branch] --> B[Commit your work]
  B --> C[Push the branch]
  C --> D[Open a pull request]
  D --> E{Review passes?}
  E -- yes --> F([Merged into main])
  E -- no --> B
```

*A pull request is a request to merge, with a review in the middle.*

## Code

The project is the start of Alex Morgan's portfolio: one small page in a folder named `portfolio`.

```html
<!-- portfolio/index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Alex Morgan</title>
  </head>
  <body>
    <h1>Alex Morgan</h1>
    <p>Junior web developer</p>
  </body>
</html>
```

**What the code does**

- **Lines 1-6**: The usual start of a page: the doctype, the language, the character set, and the title.
- **Lines 7-10**: The body has a heading with the name and a paragraph with the role. That is the whole project so far.

This is the page Git is about to track.

![The project before the first commit.](figures/fig-06.jpg)

*The project before the first commit.*

Turn the folder into a repository and tell Git who is making the commits. On your own computer you add `--global` to the two `git config` lines and run them once, ever.

```bash
# init.sh
cd portfolio
git init -q -b main
git config user.name "Alex Morgan"
git config user.email "alex@example.com"
git branch --show-current
git status --short
```

**What the code does**

- **Line 1**: Go into the project folder. Every Git command acts on the folder you are in.
- **Line 2**: Create the repository, and name the first branch main. The q option keeps Git quiet.
- **Lines 3-4**: Record a name and an email. Git writes them into every commit, so a history says who made each change.
- **Line 5**: Ask which branch we are on.
- **Line 6**: Ask for the status in its short form.
- **Output**: Two lines. The branch is main. Then two question marks and index dot html: the question marks mean Git sees the file but is not tracking it yet.

**Output**

```text
main
?? index.html
```

Now the first commit: stage the file, then save it with a message. The first line fixes the commit's date so that this lesson prints the same thing on every run. You do not need it.

```bash
# commit.sh
export GIT_AUTHOR_DATE="2026-01-05T10:00:00Z" GIT_COMMITTER_DATE="2026-01-05T10:00:00Z"
cd portfolio
git add index.html
git status --short
git commit -q -m "Add the portfolio home page"
git log --format=%s
```

**What the code does**

- **Line 1**: Pin the date, for this lesson only.
- **Lines 2-3**: Go into the project and put index dot html in the staging area.
- **Line 4**: Check the status while the parcel is still open.
- **Line 5**: Commit. The m option carries the message, in quotes.
- **Line 6**: Print the history, showing only the message of each commit.
- **Output**: The first line is the status after git add: a capital A, for added and staged. The second line is the history, and it holds one commit, with our message.

**Output**

```text
A  index.html
Add the portfolio home page
```

Alex adds a stylesheet and links it from the page, so one file is new and one is changed.

```css
/* portfolio/styles.css */
body {
  font-family: system-ui, sans-serif;
}
```

```html
<!-- portfolio/index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Alex Morgan</title>
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <h1>Alex Morgan</h1>
    <p>Junior web developer</p>
  </body>
</html>
```

**What the code does**

- **Lines 1-5**: Unchanged.
- **Line 6**: The one new line. It links the stylesheet.
- **Lines 7-12**: Unchanged.

Ask Git what changed, then commit both files together. `git add .` stages everything in the folder.

```bash
# second.sh
export GIT_AUTHOR_DATE="2026-01-05T11:00:00Z" GIT_COMMITTER_DATE="2026-01-05T11:00:00Z"
cd portfolio
git status --short
git diff --stat
git add .
git commit -q -m "Add a stylesheet"
git log --format=%s
```

**What the code does**

- **Lines 1-2**: Pin the date and go into the project.
- **Line 3**: The status, before staging anything.
- **Line 4**: A summary of what changed inside tracked files.
- **Lines 5-6**: Stage everything, then commit with a message.
- **Line 7**: Print the history again.
- **Output**: The status shows M for modified next to index dot html, and question marks next to the new stylesheet. The summary says one file changed, one line added. The last two lines are the history, newest first.

**Output**

```text
 M index.html
?? styles.css
 index.html | 1 +
 1 file changed, 1 insertion(+)
Add a stylesheet
Add the portfolio home page
```

Next, a contact page that Alex is not sure about yet. The file is new and uncommitted.

```html
<!-- portfolio/contact.html -->
<!doctype html>
<title>Contact Alex</title>
<p>Email me at alex@example.com.</p>
```

Commit it on a branch, then go back to `main` and list the folder.

```bash
# branch.sh
export GIT_AUTHOR_DATE="2026-01-05T12:00:00Z" GIT_COMMITTER_DATE="2026-01-05T12:00:00Z"
cd portfolio
git switch -q -c contact-page
git add contact.html
git commit -q -m "Add a contact page"
git switch -q main
git branch --show-current
ls
```

**What the code does**

- **Lines 1-2**: Pin the date and go into the project.
- **Line 3**: Create a branch named contact-page and switch to it. The c option means create.
- **Lines 4-5**: Stage the new page and commit it. This commit lands on the branch, not on main.
- **Line 6**: Switch back to main.
- **Lines 7-8**: Print the branch we are on, and list the files in the folder.
- **Output**: We are on main, and the folder holds two files. The contact page is gone from the folder, because main has no commit that contains it. It is safe on the branch.

**Output**

```text
main
index.html
styles.css
```

Alex decides to keep the page. Merging brings the branch's commit into `main`.

```bash
# merge.sh
cd portfolio
git merge -q contact-page
ls
git log --format=%s
```

**What the code does**

- **Lines 1-2**: From main, merge the branch named contact-page.
- **Lines 3-4**: List the folder and print the history.
- **Output**: Three files now, with the contact page back. And the history of main has three commits, the newest on top.

**Output**

```text
contact.html
index.html
styles.css
Add a contact page
Add a stylesheet
Add the portfolio home page
```

The last step needs the internet and a GitHub account, so these commands are shown and not run. After creating an empty repository on GitHub, you tell Git its address and push. Replace `your-name` with your account name.

```bash
# push.sh
git remote add origin https://github.com/your-name/portfolio.git
git push -u origin main
```

## Try it yourself

Make a folder with one HTML file and run `git init` in it. Commit the file, change one line, and run `git status` and `git diff` before committing again. Then create a branch, add a second file there, switch back to `main`, and check that the file is not in the folder.

## Common mistakes

- Writing messages like "update" or "fix". In three months the message is all you have. Say what changed: "Add a contact page".
- Committing things that do not belong, such as `node_modules` or a file with a password. List them in a file named `.gitignore` and Git skips them.
- Thinking a commit is online. A commit lives on your computer until you run `git push`.

## What's next

- A commit is a snapshot with a message; `git add` chooses what goes in, `git commit` saves it.
- A branch is a separate line of commits that you merge back when the work is good.
- Git is the program on your computer; GitHub holds a copy, and `git push` sends commits to it.

Your project now has a history and a home online. The next lesson takes the portfolio from a repository to a real address that anyone can open in a browser.

---

← [Project: converting to TypeScript](../../5-typescript/96-project-convert-to-typescript) · [Contents](../../README.md) · [Deploying a website](../../6-going-pro/98-deploying-a-website) →
