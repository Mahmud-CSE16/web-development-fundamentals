# DNS and domain names

Lesson 3 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/03-dns-and-domain-names)

[![Watch the video: DNS and domain names](figures/video.jpg)](https://www.youtube.com/watch?v=Q7DWCDuuKSE)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=Q7DWCDuuKSE)** · 11 min · available from 4 January 2027, 00:00 UTC

> In this lesson you'll learn how a name like example.com becomes a numeric address, step by step, so that what happens when you type a URL stops being a mystery.

## What you'll learn

- Explain why the internet needs names as well as addresses
- Read a domain name part by part
- Follow the steps of a DNS lookup
- Describe what DNS caching is and why it matters
- Recognize `localhost` and what it points to

## Concept

The network delivers packets to numbers, but people remember names. `DNS`, the Domain Name System, is the service that translates one into the other. It works like the contacts list on your phone: you tap a name, and the phone dials the number behind it.

| You type        | The network needs | Like                    |
|-----------------|-------------------|-------------------------|
| `example.com`   | `192.0.2.10`      | A contact's name        |
| The name        | The IP address    | The phone number        |

A domain name is read from right to left, from the most general part to the most specific. Each dot separates one level from the next.

| Part      | Called               | What it is                          |
|-----------|----------------------|-------------------------------------|
| `com`     | Top-level domain     | The broad group the name belongs to |
| `example` | Domain               | The name someone registered         |
| `shop`    | Subdomain            | A section the owner created         |

Those levels form a tree. At the top is the root, under it the top-level domains, under each of those the registered names, and under each name whatever subdomains its owner sets up.

```mermaid
flowchart TD
  R((Root)) --> C[com]
  R --> O[org]
  C --> E[example]
  E --> W[www]
  E --> S[shop]
```

*shop.example.com, read from the root down.*

No single computer knows every name. The lookup is done by asking a chain of servers, each of which knows who to ask next. A helper called a `resolver`, usually run by your internet provider, does the asking for you.

```mermaid
sequenceDiagram
  participant B as Browser
  participant R as Resolver
  participant T as Root server
  participant C as .com server
  participant E as example.com server
  B->>R: Where is shop.example.com?
  R->>T: Who handles .com?
  T-->>R: Ask the .com server
  R->>C: Who handles example.com?
  C-->>R: Ask the example.com server
  R->>E: Where is shop.example.com?
  E-->>R: 192.0.2.25
  R-->>B: 192.0.2.25
```

*Three questions, each one closer to the answer.*

Doing that for every page would be slow, so the answer is remembered. This is `caching`. Your browser, your operating system, and the resolver each keep recent answers and reuse them.

```mermaid
flowchart TD
  A[Need the address] --> B{Browser remembers it?}
  B -- yes --> Z([Use it])
  B -- no --> C{Operating system remembers it?}
  C -- yes --> Z
  C -- no --> D{Resolver remembers it?}
  D -- yes --> Z
  D -- no --> E[Full lookup]
  E --> Z
```

*A full lookup happens only when nobody remembers the answer.*

A cached answer does not last forever. Each answer comes with a `TTL`, a time to live, measured in seconds. When it runs out, the answer is thrown away and looked up again. This is why a change to a website's address can take minutes or hours to reach everyone.

```mermaid
flowchart LR
  A[Answer arrives with a TTL] --> B[Kept in the cache]
  B --> C{TTL run out?}
  C -- no --> D([Reuse the answer])
  C -- yes --> E[Look it up again]
```

*Every cached answer has an expiry time.*

The information DNS stores is kept in `records`. There are several kinds, and you will meet these four when you put your own site online.

| Record  | What it stores                  | Example                   |
|---------|---------------------------------|---------------------------|
| `A`     | The IPv4 address for a name     | `192.0.2.10`              |
| `AAAA`  | The IPv6 address for a name     | `2001:db8::1`             |
| `CNAME` | Another name to look up instead | `www` points to the main name |
| `MX`    | Where email for the name goes   | The mail server's name    |

You do not buy a domain name outright. You rent it by the year from a company called a `registrar`, which records your name with the organization that runs the top-level domain. As long as you renew it, the name is yours to point at any server you like.

```mermaid
flowchart LR
  A([You]) --> B[Registrar]
  B --> C[Registry for .com]
  C --> D[Your name is in DNS]
```

*You rent the name through a registrar, one year at a time.*

One name is built into every computer: `localhost`. It always points to `127.0.0.1`, which means "this machine". When you run a website on your own computer later in this course, `localhost` is the name you will type to see it.

## Code

This asks your own computer the simplest DNS question there is: what address does `localhost` have? You are not expected to write this yet; watch what comes back.

```javascript
// lookup.js
const dns = require("node:dns");

dns.lookup("localhost", { family: 4 }, (error, address) => {
  console.log("localhost is at", address);
});
```

**What the code does**

- **Line 1**: Borrow the DNS tools that come with Node, the program running this file.
- **Line 3**: Ask for the address of localhost, in the four-number form.
- **Line 4**: When the answer arrives, print it.
- **Output**: One twenty-seven, zero, zero, one. That is the address that always means this computer.

**Output**

```text
localhost is at 127.0.0.1
```

Caching is easier to believe when you watch it. This is a small simulation with two known names and an empty cache. The first time a name is asked for, it is looked up and remembered; the second time, the cache answers.

```javascript
// cache.js
const records = { "example.com": "192.0.2.10", "shop.example.com": "192.0.2.25" };
const cache = {};

function lookup(name) {
  if (cache[name]) {
    return `${name} -> ${cache[name]} (from cache)`;
  }
  cache[name] = records[name];
  return `${name} -> ${cache[name]} (asked the name servers)`;
}

console.log(lookup("example.com"));
console.log(lookup("shop.example.com"));
console.log(lookup("example.com"));
```

**What the code does**

- **Line 1**: The records stand in for the name servers: two names and their addresses.
- **Line 2**: The cache starts empty.
- **Lines 4-10**: To look a name up, first check the cache. If the name is there, answer from it. If not, get the address from the records, remember it, and say where it came from.
- **Lines 12-14**: Ask for example.com, then the shop, then example.com a second time.
- **Output**: The first two answers came from the name servers. The third is the same name as the first, and this time the cache answered. That is the difference between a slow first visit and a fast second one.

**Output**

```text
example.com -> 192.0.2.10 (asked the name servers)
shop.example.com -> 192.0.2.25 (asked the name servers)
example.com -> 192.0.2.10 (from cache)
```

## Try it yourself

Pick three websites you visit and write each name down. For each one, label the top-level domain, the domain, and any subdomain. Then find one whose address starts with something other than `www`, and say what you think that subdomain is for.

## Common mistakes

- Reading a domain name left to right. The most important part is on the right. In `example.com.fake-site.net`, the real domain is `fake-site.net`, which is how many scam links work.
- Thinking a domain name and a website are the same thing. The name is only a pointer. The site lives on a server, and the name can be pointed at a different server at any time.
- Expecting a DNS change to appear instantly. Old answers stay in caches until their TTL runs out.

## What's next

- DNS turns a name into an IP address by asking a chain of servers, from the root down to the one that knows.
- Answers are cached at several levels and expire after their TTL.
- `localhost` always means your own computer, at `127.0.0.1`.

A domain name is only one piece of what you type into a browser. The next lesson takes a full web address apart, piece by piece.

---

The code from this lesson is in this folder: [`cache.js`](cache.js), [`lookup.js`](lookup.js).

← [How the internet works](../../1-how-the-web-works/02-how-the-internet-works) · [Contents](../../README.md) · [URLs: the anatomy of a web address](../../1-how-the-web-works/04-urls) →
