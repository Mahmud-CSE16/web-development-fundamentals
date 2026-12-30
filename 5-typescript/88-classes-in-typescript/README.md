# Classes in TypeScript

Lesson 88 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/88-classes-in-typescript)

[![Watch the video: Classes in TypeScript](figures/video.jpg)](https://www.youtube.com/watch?v=bBgPq8y3lVY)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=bBgPq8y3lVY)** · 15 min · available from 1 March 2027, 12:00 UTC

> In this lesson you'll add access modifiers, readonly fields, and interfaces to classes, and learn which syntax Node can run directly.

## What you'll learn

- Declare the fields of a class with their types
- Control who can use a member with `public`, `private`, and `protected`
- Lock a field after the constructor with `readonly`
- Make a class promise to match an interface with `implements`, and share code with an `abstract` class
- Tell apart the class syntax Node can run directly from the syntax it refuses

## Concept

You already know classes from JavaScript: a blueprint that makes objects, with a `constructor` and methods. TypeScript keeps all of that and adds four things on top. Each one is a word you write in the class, and each one gives the compiler something new to check.

| Addition | Looks like | What you get |
|---|---|---|
| Typed fields | `title: string;` | The compiler knows every field |
| Access modifiers | `private count` | Control over who touches what |
| Read-only fields | `readonly id` | A field that never changes |
| Interface promise | `implements Priced` | A class checked against a shape |

An access modifier is a word in front of a field or method that says where it may be used. Think of a shop. Customers walk the shop floor, and only staff go into the back room. `public` is the shop floor and is what you get when you write nothing. `private` is the back room. `protected` is a back room that the branch shops share.

| Modifier | Usable from | In the shop |
|---|---|---|
| `public` | Anywhere | The shop floor |
| `private` | Inside this class only | The back room |
| `protected` | This class and its subclasses | A back room shared with branches |

Hiding a field is not about secrecy. It forces every change to go through a method, and a method can check the change first. A stock count that anyone can set to any number will be wrong one day. A stock count that only changes through `sell` cannot go below zero.

```mermaid
flowchart LR
  A[Code outside the class] -->|"sell(2)"| B(Method checks the amount)
  B --> C[private count]
  A -.->|"count = 500"| D[Compiler error]
```

*The only road to a private field goes through a method.*

`readonly` marks a field that is set once, in the constructor, and never again. An `id` is the usual example: the rest of the program finds the object by it, so changing it later would break every lookup. Reading the field is always allowed. Only a second assignment is an error.

```mermaid
flowchart LR
  A[Constructor sets id] --> B[Read id anywhere: allowed]
  A --> C[Assign id again: compiler error]
```

*A readonly field can be read forever and written once.*

An interface describes a shape, as you saw two lessons ago. `implements` is a class signing that description like a contract. The compiler then checks that the class has every field and method the interface lists. The benefit shows up elsewhere: a function can ask for the interface and accept any class that signed it.

```mermaid
flowchart TD
  A(["interface Priced"]) --- B[class Book]
  A --- C[class GiftCard]
  B --> D[One list of Priced items]
  C --> D
```

*Two different classes, one promise, one list.*

An `abstract` class is a half-finished blueprint. It holds the code its subclasses share, and it lists the methods each subclass has to write for itself. Because it is unfinished, you cannot make an object from it with `new`. You can only extend it.

```mermaid
flowchart TD
  A["abstract class Product"] -->|shares| B[name and price]
  A -->|demands| C["label()"]
  C --> D[Book writes its own]
  C --> E[GiftCard writes its own]
```

*The abstract class shares what is common and demands what differs.*

Every one of these words is a note to the compiler. When Node runs a `.ts` file it erases them, the same way it erases type annotations, and runs what is left. That only works for syntax that can be deleted without changing the program. One popular shortcut, the parameter property, cannot be deleted, so Node refuses it.

| Syntax | Node runs it directly |
|---|---|
| `title: string;` on a field | Yes, erased |
| `private`, `protected`, `readonly` | Yes, erased |
| `implements`, `abstract` | Yes, erased |
| `constructor(private title: string)` | No, it would have to write code |

## Code

A stock item for the bookshop. The fields are declared at the top with their types, the count is private, and the only ways to change it are two methods.

```typescript
// stock.ts
class StockItem {
  readonly id: string;
  title: string;
  private count: number = 0;

  constructor(id: string, title: string) {
    this.id = id;
    this.title = title;
  }

  receive(amount: number): void {
    this.count += amount;
  }

  sell(amount: number): boolean {
    if (amount > this.count) {
      return false;
    }
    this.count -= amount;
    return true;
  }

  inStock(): number {
    return this.count;
  }
}

const dune = new StockItem("dune", "Dune");
dune.receive(5);
console.log(dune.sell(2), dune.inStock());
console.log(dune.sell(9), dune.inStock());
```

**What the code does**

- **Lines 2-4**: The fields are listed first, each with a type. In TypeScript a field has to be declared here before the constructor can assign it. The id is readonly, the title is public because nothing else is written, and the count is private and starts at zero.
- **Lines 6-9**: The constructor fills in the id and the title. This is the one place a readonly field may be assigned.
- **Lines 11-13**: Receiving a delivery adds to the count. The method is inside the class, so it is allowed to touch the private field.
- **Lines 15-21**: Selling checks first. If the shop does not have that many copies, nothing changes and the answer is false.
- **Lines 23-25**: Outside code cannot read the count directly, so the class offers a method that returns it.
- **Lines 28-31**: Five copies arrive, then two sales are attempted: one for two copies, one for nine.
- **Output**: The first sale worked and three copies remain. The second was refused and the count is still three. The private field was never wrong.

**Output**

```text
true 3
false 3
```

Now the mistake. This file skips the methods and writes to the private count and the readonly id from outside the class.

```typescript
// leak.ts
class StockItem {
  readonly id: string;
  private count: number = 0;

  constructor(id: string) {
    this.id = id;
  }
}

const dune = new StockItem("dune");
dune.count = 500;
dune.id = "emma";
console.log(dune);
```

**What the code does**

- **Lines 1-8**: The same class, cut down to the two protected fields.
- **Line 10**: One stock item.
- **Line 11**: A write to the private field from outside the class.
- **Line 12**: A second assignment to the readonly field.
- **Line 13**: Print the whole object.

Ask the compiler to check the file.

```bash
# check.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict leak.ts
```

**Output**

```text
leak.ts(11,6): error TS2341: Property 'count' is private and only accessible within class 'StockItem'.
leak.ts(12,6): error TS2540: Cannot assign to 'id' because it is a read-only property.
```

The compiler found both. Run the same file with Node anyway and see what happens.

```bash
# run.sh
node leak.ts
```

**Output**

```text
StockItem { id: 'emma', count: 500 }
```

Node erased the two words and ran plain JavaScript, so both writes went through. `private` and `readonly` protect you while you write and check the code. They are not a lock at run time.

Next, a contract and a half-finished class. Everything the shop sells has a price and a label, but a book and a gift card build their labels differently.

```typescript
// shelf.ts
interface Priced {
  price: number;
  label(): string;
}

abstract class Product implements Priced {
  readonly price: number;
  protected name: string;

  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }

  abstract label(): string;
}

class Book extends Product {
  private author: string;

  constructor(name: string, author: string, price: number) {
    super(name, price);
    this.author = author;
  }

  label(): string {
    return `${this.name} by ${this.author}`;
  }
}

class GiftCard extends Product {
  label(): string {
    return `Gift card: ${this.name}`;
  }
}

const shelf: Priced[] = [
  new Book("Dune", "Frank Herbert", 12.99),
  new GiftCard("Birthday", 25),
];

for (const item of shelf) {
  console.log(item.label(), "-", item.price);
}
```

**What the code does**

- **Lines 1-4**: The contract. Anything priced has a price and can produce a label.
- **Line 6**: Product signs the contract with implements, and it is abstract, so it is a base to build on and never an object by itself.
- **Lines 7-8**: The price is readonly. The name is protected, which lets subclasses read it and keeps everyone else out.
- **Lines 10-13**: The shared constructor. Every product stores a name and a price the same way.
- **Line 15**: An abstract method has a name and a return type and no body. Each subclass must supply the body.
- **Lines 18-29**: A book adds a private author and writes its label from the name and the author. It can use this.name because protected reaches into subclasses.
- **Lines 31-35**: A gift card needs no extra fields, so it only writes its label.
- **Lines 37-40**: One array typed as Priced holds both kinds of object.
- **Lines 42-44**: The loop only uses what the contract promises: a label and a price.
- **Output**: Two lines, one from each class, each built by that class's own label method.

**Output**

```text
Dune by Frank Herbert - 12.99
Gift card: Birthday - 25
```

Three ways to break those promises in one file: a subclass that forgets the label, a `new` on the abstract class, and a class that signs the contract without a label.

```typescript
// wrong.ts
interface Priced {
  price: number;
  label(): string;
}

abstract class Product implements Priced {
  price: number = 0;
  abstract label(): string;
}

class Bookmark extends Product {}

const mystery = new Product();

class Poster implements Priced {
  price: number = 4;
}
```

**What the code does**

- **Lines 1-4**: The same contract as before.
- **Lines 6-9**: A short abstract class with a price and an abstract label.
- **Line 11**: A subclass with an empty body. It never writes label.
- **Line 13**: An attempt to build an object straight from the abstract class.
- **Lines 15-17**: A class that says implements Priced and has a price, and no label method.

```bash
# check-wrong.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict wrong.ts
```

**Output**

```text
wrong.ts(11,7): error TS2515: Non-abstract class 'Bookmark' does not implement inherited abstract member label from class 'Product'.
wrong.ts(13,17): error TS2511: Cannot create an instance of an abstract class.
wrong.ts(15,7): error TS2420: Class 'Poster' incorrectly implements interface 'Priced'.
  Property 'label' is missing in type 'Poster' but required in type 'Priced'.
```

Last, the shortcut Node cannot run. A parameter property puts the modifier inside the constructor's parentheses, and TypeScript then creates the field and assigns it for you.

```typescript
// short.ts
class Book {
  constructor(private title: string, readonly price: number) {}

  label(): string {
    return `${this.title}: ${this.price}`;
  }
}

console.log(new Book("Dune", 12.99).label());
```

**What the code does**

- **Line 2**: Two parameter properties. The word private in front of title tells TypeScript to declare a field named title and assign the argument to it. The same happens for price. The constructor body is empty.
- **Lines 4-6**: The method uses both fields, although no line in the class declares them.
- **Line 9**: Make a book and print its label.

The compiler accepts this file. Node does not.

```bash
# try-short.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict short.ts && echo "tsc: no errors"
node short.ts 2>&1 | grep SyntaxError
```

**Output**

```text
tsc: no errors
SyntaxError [ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX]: TypeScript parameter property is not supported in strip-only mode
```

Erasing `private` from that constructor would leave a parameter and no field, so the program would change. Node only erases; it never writes code. In files you run with Node, declare the fields and assign them in the constructor, as `stock.ts` does.

A browser cannot run `.ts` files at all, so a page loads JavaScript. This is `shelf.ts` with the types removed by hand, and a loop that writes to the page where the original printed.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <style>
      body { font-family: system-ui, sans-serif; margin: 24px; }
      h1 { color: darkslateblue; }
      li { margin: 8px 0; }
    </style>
  </head>
  <body>
    <h1>On the shelf</h1>
    <ul id="shelf"></ul>
    <script src="app.js"></script>
  </body>
</html>
```

**What the code does**

- **Lines 5-9**: A little CSS so the page is readable.
- **Lines 12-13**: A heading and an empty list with the id shelf.
- **Line 14**: The script the browser can run: a JavaScript file.

```javascript
// app.js
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
}

class Book extends Product {
  constructor(name, author, price) {
    super(name, price);
    this.author = author;
  }

  label() {
    return `${this.name} by ${this.author}`;
  }
}

class GiftCard extends Product {
  label() {
    return `Gift card: ${this.name}`;
  }
}

const shelf = [
  new Book("Dune", "Frank Herbert", 12.99),
  new GiftCard("Birthday", 25),
];

const list = document.querySelector("#shelf");
for (const item of shelf) {
  const li = document.createElement("li");
  li.textContent = `${item.label()} - $${item.price.toFixed(2)}`;
  list.append(li);
}
```

**What the code does**

- **Lines 1-6**: Product without its types. The interface is gone completely, and so are abstract, readonly, protected, and the abstract method line.
- **Lines 8-17**: Book, with private removed from the author.
- **Lines 19-23**: GiftCard is unchanged apart from the return type.
- **Lines 25-28**: The same two objects.
- **Lines 30-35**: The loop makes one list item per product and adds it to the page.

The page, in a real browser. Both lines come from the classes the compiler checked.

![The shelf classes, running in a browser as plain JavaScript.](figures/fig-05.jpg)

*The shelf classes, running in a browser as plain JavaScript.*

## Try it yourself

Add a third class to `shelf.ts`, `Magazine`, that extends `Product` and has a private `issue` number. Leave out its `label` method and run the compiler to read the error. Then write the method so the label reads like "Harbor Monthly, issue 12", add a magazine to the shelf, and run the file.

## Common mistakes

- Trusting `private` to hide data from a running program. It is checked by the compiler and erased before the code runs, so the field is an ordinary property at run time. JavaScript's own `#count` syntax is the one that is enforced while the program runs.
- Assigning a field in the constructor without declaring it in the class body. JavaScript allows that. TypeScript reports that the property does not exist, because the list of fields at the top is how it knows the shape of the class.
- Using parameter properties in a file you run with Node. The compiler is happy and Node stops with a syntax error. Write the fields out, or run the file through a build step that produces JavaScript.

## What's next

- `public`, `private`, and `protected` say who may use a member, and `readonly` allows one assignment in the constructor.
- `implements` checks a class against an interface, and an `abstract` class shares code while forcing subclasses to finish it.
- These words are erased before the code runs. Node runs any syntax it can erase and refuses parameter properties.

A class fixes the types of its fields when you write it. Sometimes you want one piece of code to work for books, projects, and anything else, and still be checked. The next lesson introduces generics, which let a function or a type take a type as an input.

---

The code from this lesson is in this folder: [`app.js`](app.js), [`index.html`](index.html), [`leak.ts`](leak.ts), [`shelf.ts`](shelf.ts), [`short.ts`](short.ts), [`stock.ts`](stock.ts), [`wrong.ts`](wrong.ts).

← [Unions and narrowing](../../5-typescript/87-unions-and-narrowing) · [Contents](../../README.md) · [Generics](../../5-typescript/89-generics) →
