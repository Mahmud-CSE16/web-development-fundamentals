# Classes, this, and inheritance

Lesson 70 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/70-classes-this-and-inheritance)

[![Watch the video: Classes, this, and inheritance](figures/video.jpg)](https://www.youtube.com/watch?v=7GyeYzmqAXU)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=7GyeYzmqAXU)** · 16 min · available from 17 February 2027, 00:00 UTC

> In this lesson you'll define a class, create objects from it, extend it, and understand what this refers to.

## What you'll learn

- Define a class with a constructor and methods, and create objects from it with `new`
- Say what `this` refers to in a method call, and spot the call that loses it
- Add getters, setters, and static members to a class
- Extend a class with `extends` and `super`
- Describe the prototype that sits underneath every class

## Concept

So far every object was written out by hand, property by property. That is fine for one object and tiresome for fifty that all have the same shape and the same behavior. A `class` describes that shape once, like a cookie cutter, and `new` presses out one object from it. Each object made this way is called an `instance` of the class.

```mermaid
flowchart LR
  A[class Book] -->|new| B([dune])
  A -->|new| C([frankenstein])
  A -->|new| D([any other book])
```

*One class, as many instances as you ask for.*

A class has a special function named `constructor` that runs once for every `new`. Inside it, the word `this` means the new, empty object being built, and the constructor's job is to put the starting properties on it. Functions written in the class after the constructor are its `methods`, and every instance can call them.

| Part | Written as | Job |
|------|------------|-----|
| The class | `class Book { }` | Holds everything below |
| The constructor | `constructor(title) { }` | Sets up each new object |
| A property | `this.title = title` | Data stored on the object |
| A method | `label() { }` | Behavior every instance shares |
| An instance | `new Book("Dune")` | One object made from the class |

In a method, `this` is decided at the moment of the call, not where the method was written. The rule is short: `this` is the object to the left of the dot. If you copy a method into a variable and call it with nothing to the left, `this` is `undefined`, and that is the most common bug in code that uses classes.

| The call | `this` inside the method |
|----------|--------------------------|
| `dune.label()` | `dune` |
| `frankenstein.label()` | `frankenstein` |
| `const f = dune.label; f()` | `undefined` |

Three extras make a class nicer to use. A `getter` is a method that is read like a property, and a `setter` is a method that runs when that property is assigned, which gives you a place to check the new value. A `static` member belongs to the class itself and not to any instance, for things that concern all books and no book in particular.

| Feature | Written as | Used as |
|---------|------------|---------|
| Getter | `get label() { }` | `dune.label` |
| Setter | `set price(value) { }` | `dune.price = 10` |
| Static | `static cheaper(a, b) { }` | `Book.cheaper(a, b)` |

`Inheritance` builds one class on top of another. Writing `class Audiobook extends Book` says that an audiobook is a book with something added, so it receives every method of `Book` without repeating them. Inside the new class, `super` refers to the class it extends: `super(...)` runs the parent's constructor, and `super.label()` calls the parent's version of a method.

```mermaid
flowchart TD
  A["Book: title, author, price, label()"] --> B["Audiobook: adds minutes, changes label()"]
  A --> C["Ebook: adds a file size"]
```

*A child class has everything the parent has, plus its own additions.*

Classes are a tidy way of writing something JavaScript has always had. Methods are not copied into each instance. They are stored once, on an object called the `prototype`, and every instance holds a hidden link to it. When you call a method, JavaScript looks on the object first, then follows the link, then the next link, until it finds the name.

```mermaid
flowchart LR
  A([an audiobook]) --> B["Audiobook.prototype"]
  B --> C["Book.prototype"]
  C --> D["Object.prototype"]
```

*The prototype chain, searched from left to right.*

## Code

Start with a class for the books at Harbor Books. It has a constructor that stores three values and one method that describes the book in a sentence.

```javascript
// book.js
class Book {
  constructor(title, author, price) {
    this.title = title;
    this.author = author;
    this.price = price;
  }

  label() {
    return `${this.title} by ${this.author}, $${this.price.toFixed(2)}`;
  }
}

const dune = new Book("Dune", "Frank Herbert", 12.99);
const frankenstein = new Book("Frankenstein", "Mary Shelley", 8.75);

console.log(dune.label());
console.log(frankenstein.label());
console.log(dune);
console.log(dune instanceof Book);
```

**What the code does**

- **Line 1**: The word class, then the name. Class names start with a capital letter by convention.
- **Lines 2-6**: The constructor receives three values and stores each one on this, the object being built.
- **Lines 8-10**: A method. No function keyword and no comma after it. It reads the properties through this.
- **Lines 13-14**: new creates an empty object, runs the constructor with it as this, and gives the object back. Two calls, two separate instances.
- **Lines 16-17**: The same method, called on two different objects.
- **Line 18**: Print a whole instance.
- **Line 19**: instanceof asks whether an object was made from a class.
- **Output**: Each label uses its own object's data. The third line shows that an instance is an ordinary object with three properties and the class name in front; the method is not listed among them.

**Output**

```text
Dune by Frank Herbert, $12.99
Frankenstein by Mary Shelley, $8.75
Book { title: 'Dune', author: 'Frank Herbert', price: 12.99 }
true
```

Now look at `this` alone. The method here returns whatever `this` is, so you can see it change from call to call, and see it disappear.

```javascript
// this.js
class Book {
  constructor(title) {
    this.title = title;
  }

  whoAmI() {
    return this;
  }
}

const dune = new Book("Dune");
const frankenstein = new Book("Frankenstein");

console.log(dune.whoAmI() === dune);
console.log(frankenstein.whoAmI() === frankenstein);

const loose = dune.whoAmI;
console.log(loose());
```

**What the code does**

- **Lines 1-9**: A small class whose one method returns this.
- **Lines 11-12**: Two instances.
- **Line 14**: dune is to the left of the dot, so this is dune.
- **Line 15**: The same method, with frankenstein to the left of the dot.
- **Line 17**: Copy the method into a variable. No parentheses, so it is not called here.
- **Line 18**: Call it with nothing to the left of the dot.
- **Output**: True, true, and then undefined. It is the same function all three times; only the call changed.

**Output**

```text
true
true
undefined
```

This bug usually shows up on a page. The class here counts the books on a reading list and writes the number into a paragraph, and the last line hands its method straight to `addEventListener`.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Reading list</title>
    <script src="app.js" defer></script>
  </head>
  <body>
    <h1>Reading list</h1>
    <button id="add">Add a book</button>
    <p id="count">Books on your list: 0</p>
  </body>
</html>
```

**What the code does**

- **Lines 3-7**: The head loads app.js with defer.
- **Line 9**: A heading.
- **Line 10**: The button the visitor clicks.
- **Line 11**: The paragraph the class will rewrite.

The script defines the class, makes one reading list, and connects its `add` method to the button.

```javascript
// app.js
class ReadingList {
  constructor(output) {
    this.count = 0;
    this.output = output;
  }

  add() {
    this.count += 1;
    this.output.textContent = `Books on your list: ${this.count}`;
  }
}

const list = new ReadingList(document.querySelector("#count"));
const button = document.querySelector("#add");

button.addEventListener("click", list.add);
```

**What the code does**

- **Lines 1-5**: The constructor stores a count that starts at zero, and the element to write into.
- **Lines 7-10**: add raises the count and rewrites the paragraph. Both lines depend on this being the reading list.
- **Lines 13-14**: One instance, and the button.
- **Line 16**: The mistake. list.add without parentheses passes the bare function. When the click comes, the browser calls it with no list to the left of a dot.

The button was clicked three times. The paragraph still says zero, and the console shows the error: inside `add`, `this` was not the reading list, so `this.output` was `undefined`.

![A method handed over without its object loses this.](figures/fig-04.jpg)

*A method handed over without its object loses this.*

The fix is to pass a small arrow function that makes the call with the dot in it. An arrow function has no `this` of its own, so nothing gets in the way.

```javascript
// app.js
class ReadingList {
  constructor(output) {
    this.count = 0;
    this.output = output;
  }

  add() {
    this.count += 1;
    this.output.textContent = `Books on your list: ${this.count}`;
  }
}

const list = new ReadingList(document.querySelector("#count"));
const button = document.querySelector("#add");

button.addEventListener("click", () => list.add());
```

**What the code does**

- **Lines 1-14**: The class and the two constants, unchanged.
- **Line 16**: The listener is now an arrow function. When the click comes it runs list.add(), with list to the left of the dot.

The same three clicks. The paragraph counts to three and the console is empty.

![Called through the object, the method works.](figures/fig-05.jpg)

*Called through the object, the method works.*

Back to books, for the three extras. The price is now kept in `#price`. A name that starts with a hash sign is private: only code inside the class can read or change it, so every change from outside has to go through the setter.

```javascript
// extras.js
class Book {
  #price;
  static shop = "Harbor Books";

  constructor(title, price) {
    this.title = title;
    this.price = price;
  }

  get price() {
    return this.#price;
  }

  set price(value) {
    if (value < 0) {
      console.log(`Refused: ${value} is not a price`);
      return;
    }
    this.#price = value;
  }

  get label() {
    return `${this.title}, $${this.#price.toFixed(2)}`;
  }

  static cheaper(a, b) {
    return a.price <= b.price ? a : b;
  }
}

const dune = new Book("Dune", 12.99);
const frankenstein = new Book("Frankenstein", 8.75);

console.log(dune.label);
dune.price = 10;
console.log(dune.label);
dune.price = -5;
console.log(dune.price);

console.log(Book.shop);
console.log(Book.cheaper(dune, frankenstein).title);
console.log(dune.shop);
```

**What the code does**

- **Line 2**: Declare a private field. It has to be listed here before it can be used.
- **Line 3**: A static property. It is stored on the class, once.
- **Lines 5-8**: The constructor assigns to this.price, and that assignment already goes through the setter.
- **Lines 10-12**: The getter. Reading dune.price runs this and returns the private value.
- **Lines 14-20**: The setter. Assigning to dune.price runs this with the new value. A negative number is refused with a note; anything else is stored.
- **Lines 22-24**: A second getter, with no setter. label can be read and cannot be assigned.
- **Lines 26-28**: A static method. It compares two books and returns the cheaper one. It uses no this, because it is not about one book.
- **Lines 33-35**: Read the label, set a new price, read the label again. No parentheses anywhere.
- **Lines 36-37**: Try a negative price, then read the price back.
- **Lines 39-41**: Static members are reached through the class name. The last line asks an instance for one.
- **Output**: The label follows the price from 12.99 to 10.00. The negative price is refused and the price is still 10. The shop name and the cheaper book come from the class, and the last line is undefined because an instance does not carry static members.

**Output**

```text
Dune, $12.99
Dune, $10.00
Refused: -5 is not a price
10
Harbor Books
Frankenstein
undefined
```

Now inheritance. `Audiobook` extends `Book`, adds a length in minutes, and replaces `label` with a version that builds on the parent's.

```javascript
// audiobook.js
class Book {
  constructor(title, author, price) {
    this.title = title;
    this.author = author;
    this.price = price;
  }

  label() {
    return `${this.title} by ${this.author}, $${this.price.toFixed(2)}`;
  }

  isBargain() {
    return this.price < 10;
  }
}

class Audiobook extends Book {
  constructor(title, author, price, minutes) {
    super(title, author, price);
    this.minutes = minutes;
  }

  label() {
    return `${super.label()} (audio, ${this.minutes} min)`;
  }
}

const paper = new Book("Dune", "Frank Herbert", 12.99);
const audio = new Audiobook("Frankenstein", "Mary Shelley", 8.75, 520);

console.log(paper.label());
console.log(audio.label());
console.log(audio.isBargain());
console.log(audio instanceof Audiobook, audio instanceof Book);
console.log(paper instanceof Audiobook);
```

**What the code does**

- **Lines 1-15**: The parent class: the constructor, label, and a second method, isBargain.
- **Line 17**: extends names the parent. Audiobook starts with everything Book has.
- **Lines 18-21**: The child's constructor takes one more value. super with parentheses runs the parent's constructor, and it has to come before any use of this. Then the child stores its own property.
- **Lines 23-25**: A method with the same name as the parent's replaces it for audiobooks. super.label() calls the parent's version, and the child adds to the result.
- **Lines 28-29**: One instance of each class.
- **Lines 31-32**: Call label on both.
- **Line 33**: Audiobook never defined isBargain.
- **Lines 34-35**: Ask instanceof in both directions.
- **Output**: The audiobook's label is the parent's sentence with the audio part added. isBargain works on the audiobook because it is inherited. An audiobook is an instance of both classes, and a plain book is not an audiobook.

**Output**

```text
Dune by Frank Herbert, $12.99
Frankenstein by Mary Shelley, $8.75 (audio, 520 min)
true
true true
false
```

Last, a look underneath. These five questions ask JavaScript where things are really stored.

```javascript
// prototype.js
class Book {
  constructor(title) {
    this.title = title;
  }

  label() {
    return this.title;
  }
}

class Audiobook extends Book {}

const dune = new Book("Dune");
const frankenstein = new Book("Frankenstein");

console.log(typeof Book);
console.log(Object.hasOwn(dune, "title"), Object.hasOwn(dune, "label"));
console.log(dune.label === frankenstein.label);
console.log(Object.getPrototypeOf(dune) === Book.prototype);
console.log(Object.getPrototypeOf(Audiobook.prototype) === Book.prototype);
```

**What the code does**

- **Lines 1-11**: A small Book, and an Audiobook that adds nothing.
- **Lines 13-14**: Two books.
- **Line 16**: What kind of value is a class?
- **Line 17**: Object.hasOwn asks whether a property is stored on the object itself. Ask about title, then about label.
- **Line 18**: Do the two books have the same label function, or one each?
- **Line 19**: Object.getPrototypeOf follows the hidden link from an object. Does it lead to Book.prototype?
- **Line 20**: And where does the link from Audiobook.prototype lead?
- **Output**: A class is a function. The title is on the instance and the label is not. Both instances share one label function, which lives on Book.prototype, and the audiobook's prototype links on to the book's. That chain is all inheritance is.

**Output**

```text
function
true false
true
true
true
```

## Try it yourself

Write a class `Member` for the bookshop's reading club with a `name` and a list of `borrowed` titles that starts empty. Give it a method `borrow(title)` that adds a title, and a getter `summary` that returns a sentence such as "Sam has 2 books". Then write `StudentMember`, which extends `Member`, takes a `school` as well, and adds the school to the summary by calling `super.summary`.

## Common mistakes

- Calling a class without `new`. `Book("Dune")` stops with "Class constructor Book cannot be invoked without 'new'". The word `new` is what creates the object.
- Passing a method as a callback, such as `button.addEventListener("click", list.add)`. The method arrives without its object and `this` is wrong. Pass `() => list.add()`.
- Using `this` in a child constructor before calling `super(...)`. The parent's constructor is what creates the object, so until it has run there is no `this`, and JavaScript stops with a ReferenceError.

## What's next

- A class describes a kind of object once: the constructor sets up the data, and methods are shared by every instance.
- `this` is the object to the left of the dot at the moment of the call.
- `extends` and `super` build one class on another, and underneath it is a chain of prototypes.

Classes organize the code inside one file. The other half of staying organized is splitting code across several files, so that the `Book` class can live in one place and be used from many. That is what modules are for, and they are next.

---

The code from this lesson is in this folder: [`app.js`](app.js), [`audiobook.js`](audiobook.js), [`book.js`](book.js), [`extras.js`](extras.js), [`index.html`](index.html), [`prototype.js`](prototype.js), [`this.js`](this.js).

← [Portfolio project: making it interactive](../../4-javascript/69-portfolio-interactive) · [Contents](../../README.md) · [Modules](../../4-javascript/71-modules) →
