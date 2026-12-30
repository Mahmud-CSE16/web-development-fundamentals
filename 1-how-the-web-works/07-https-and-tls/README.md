# HTTPS and TLS

Lesson 7 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/07-https-and-tls)

[![Watch the video: HTTPS and TLS](figures/video.jpg)](https://www.youtube.com/watch?v=jDJCcOE1vs4)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=jDJCcOE1vs4)** · 14 min · available from 6 January 2027, 00:00 UTC

> In this lesson you'll learn what the padlock really means, how encryption and certificates protect a connection, and what HTTPS does not protect you from.

## What you'll learn

- Explain what plain HTTP exposes to every machine on the road
- Name the three things HTTPS adds: secrecy, integrity, and identity
- Describe what a certificate is and who vouches for it
- Follow the TLS handshake step by step
- Say what the padlock does not protect you from

## Concept

Plain HTTP is a postcard. Your request passes through the Wi-Fi router, your internet provider, and a chain of other routers, and every one of them can read it. If the card carries a password, each of those machines can copy it, and you would never know.

```mermaid
flowchart LR
  A([Your laptop]) --> B[Cafe Wi-Fi]
  B --> C[Internet provider]
  C --> D[Routers on the way]
  D --> E([The server])
```

*With plain HTTP, every stop in the middle can read the message.*

`HTTPS` is the same HTTP conversation placed inside a locked channel. The lock is a separate set of rules called `TLS`, which older texts call `SSL`. The requests, methods, and status codes you learned do not change at all. What changes is what an outsider can do to them.

| Promise   | What it means                          | Without it                    |
|-----------|----------------------------------------|-------------------------------|
| Secrecy   | Nobody on the road can read it         | Passwords can be copied       |
| Integrity | Nobody on the road can change it       | Pages can be altered or have ads added |
| Identity  | The server is the site it claims to be | A fake can pose as your bank  |

Secrecy comes from `encryption`: scrambling a message with a key so that only someone holding the key can turn it back. Without the key, the scrambled text is noise. This part is fast, and it protects every byte once both sides hold the same key.

```mermaid
flowchart LR
  A[Your password] --> B(Lock with key)
  B --> C[Noise on the road]
  C --> D(Unlock with key)
  D --> E[Your password]
```

*The same key locks and unlocks. Whoever lacks it sees noise.*

That leaves a puzzle. Your browser has never met this server, and everything they say crosses a road full of listeners, so how can they agree on a secret key? The answer is a `key pair`: two keys made together. The server publishes one and guards the other, and with them two strangers can work out a shared key that no listener can reconstruct.

| Key         | Who holds it          | What it is for                      |
|-------------|-----------------------|-------------------------------------|
| Public key  | Anyone who asks       | Checking the server's signature     |
| Private key | Only the server       | Signing, to prove it is the server  |
| Session key | Both sides, this visit only | Locking the actual traffic    |

A public key alone proves nothing, because anyone can make a key pair and claim to be your bank. So the server also presents a `certificate`: a small file that says "this public key belongs to this domain", signed by a `certificate authority`. Your browser and operating system ship with a list of authorities they trust, the way a border officer trusts passports from known countries.

```mermaid
flowchart TD
  A[Root authority: already trusted by your browser] -->|signs| B[Intermediate authority]
  B -->|signs| C[Certificate for harborbooks.example]
  C --> D{Name matches, not expired, signature valid?}
  D -- yes --> E([Padlock])
  D -- no --> F([Full-page warning])
```

*A certificate is trusted because of who signed it. This is a diagram of the check, not a screenshot.*

All of this happens in the `handshake`, a short exchange before the first HTTP request. It is not readable text the way HTTP is, so this is a simplified diagram of the current version, TLS 1.3. It costs one round trip, and after it everything is encrypted.

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Server
  B->>S: Hello, here is what I support
  S-->>B: Hello, here is my certificate
  Note over B: checks the certificate
  Note over B,S: both work out the same session key
  B->>S: Ready (encrypted from here on)
  B->>S: GET /books (encrypted)
  S-->>B: 200 OK (encrypted)
```

*The TLS 1.3 handshake, simplified. HTTP starts only after the lock is on.*

In a URL the only visible difference is the scheme, `https`, and the default port, `443` in place of `80`. The padlock in the address bar means those three promises hold for this connection. It is a statement about the road, not about the site at the end of it.


| HTTPS hides                  | HTTPS does not hide or fix          |
|------------------------------|-------------------------------------|
| The path and the query       | Which site you are connecting to    |
| Passwords and form data      | A dishonest site with a valid certificate |
| The pages that come back     | What the site does with your data   |

## Code

To see what plain HTTP exposes, this program plays one machine on the road. It is not a web server. It accepts a connection, collects the raw bytes that arrive for half a second, prints them, and sends back a minimal reply.

```javascript
// tap.js
const net = require("node:net");

const tap = net.createServer((socket) => {
  let seen = "";
  socket.on("data", (bytes) => (seen += bytes));
  setTimeout(() => {
    console.log(seen.replaceAll("\r", "").trim());
    socket.end("HTTP/1.1 200 OK\r\nContent-Length: 0\r\n\r\n");
  }, 500);
});

tap.listen(8907);
```

**What the code does**

- **Line 1**: Borrow Node's tools for raw network connections, one level beneath HTTP.
- **Lines 3-5**: For each connection, keep adding whatever bytes arrive to a piece of text.
- **Lines 6-7**: After half a second, print everything that was collected, exactly as it came in.
- **Line 8**: Send back the shortest valid response, so the client is satisfied.
- **Line 12**: Listen on port 8907.

Now send a login form through it with plain HTTP. The `-d` option attaches the body, as in the earlier lessons, and `-A` only shortens the name `curl` gives for itself.

```bash
# send.sh
node tap.js &
sleep 2
curl -s -A "demo" -d "password=blue-harbor-42" http://localhost:8907/login
kill $!
```

**What the code does**

- **Lines 1-2**: Start the listener and wait for it.
- **Line 3**: Post a password to the path slash login, over plain HTTP.
- **Line 4**: Stop the listener.
- **Output**: Everything is readable: the method and path, the host, every header, and on the last line the password itself. Any machine between you and the server sees exactly this.

**Output**

```text
POST /login HTTP/1.1
Host: localhost:8907
User-Agent: demo
Accept: */*
Content-Length: 23
Content-Type: application/x-www-form-urlencoded

password=blue-harbor-42
```

This is what TLS does to those bytes once both sides hold a session key. The key here is fixed so the output is the same on every run. A real connection makes a fresh random key for every visit.

```javascript
// encrypt.js
const crypto = require("node:crypto");

const message = "password=blue-harbor-42";
const key = Buffer.alloc(32, "k");
const start = Buffer.alloc(16, 0);

const lock = crypto.createCipheriv("aes-256-ctr", key, start);
const locked = lock.update(message, "utf8", "hex") + lock.final("hex");
console.log("typed:        ", message);
console.log("on the road:  ", locked);

const unlock = crypto.createDecipheriv("aes-256-ctr", key, start);
const opened = unlock.update(locked, "hex", "utf8") + unlock.final("utf8");
console.log("at the server:", opened);
```

**What the code does**

- **Line 1**: Borrow Node's encryption tools.
- **Line 3**: The same body the form sent.
- **Lines 4-5**: A session key of 32 bytes, plus a starting value the method needs. Both are fixed here for the demonstration.
- **Lines 7-8**: Lock the message with the key, using AES, the method most HTTPS connections use.
- **Lines 9-10**: Print what was typed, and what would travel.
- **Lines 12-14**: On the other side, unlock with the same key and print the result.
- **Output**: The middle line is all a listener gets: the same 23 bytes, now noise. Only the side holding the key gets the password back.

**Output**

```text
typed:         password=blue-harbor-42
on the road:   aea0331bf2a333738d95c82bcd5de3810fa87f52d3ba2a
at the server: password=blue-harbor-42
```

The list of trusted authorities is real, and you can read it. Node carries its own copy. This program counts the entries and prints one of them, the root that signs certificates for Let's Encrypt, a free authority you will meet again when you put a site online.

```javascript
// trust.js
const tls = require("node:tls");
const crypto = require("node:crypto");

const roots = tls.rootCertificates.map((pem) => new crypto.X509Certificate(pem));
console.log("authorities trusted:", roots.length);

const one = roots.find((cert) => cert.subject.includes("ISRG Root X1"));
console.log(one.subject);
console.log("valid until:", one.validTo);
```

**What the code does**

- **Lines 1-2**: Borrow the TLS tools and the encryption tools.
- **Lines 4-5**: Read every root certificate that ships with this version of Node, and print how many there are.
- **Line 7**: Find the one whose name contains ISRG Root X1.
- **Lines 8-9**: Print who it belongs to and the date it expires.
- **Output**: A little over a hundred authorities, and that short list is what the whole padlock rests on. The entry shows a country, an organization, a name, and an expiry date. Every certificate has an end date.

**Output**

```text
authorities trusted: 118
C=US
O=Internet Security Research Group
CN=ISRG Root X1
valid until: Jun  4 11:04:38 2035 GMT
```

## Try it yourself

Open any site you log in to and click the padlock, or the icon at the left of the address bar. Find who the certificate was issued to, who issued it, and the date it expires. Then run `curl -s -o /dev/null -w "%{http_code}\n" http://github.com` and explain the code you get, using the previous lesson.

## Common mistakes

- Reading the padlock as "this site is safe". It says the connection is private and the domain is the one in the address bar. A scam site can have a valid certificate for its own domain, so read the domain name.
- Thinking HTTPS is only for login and payment pages. Without it any page can be read or altered on the way, and browsers mark plain HTTP pages as not secure.
- Clicking through a certificate warning. The browser is saying it could not confirm who is on the other end, which is the one check you cannot do yourself.

## What's next

- HTTPS is ordinary HTTP inside TLS, which adds secrecy, integrity, and identity.
- A certificate ties a public key to a domain, and it is trusted because an authority your browser already trusts signed it.
- The padlock describes the connection, not the honesty of the site.

Encryption hides the conversation, but the server still forgets you after every request. The next lesson covers the headers that work around that: cookies, which let a site remember who you are, and cache headers, which let a browser skip requests it does not need.

---

The code from this lesson is in this folder: [`encrypt.js`](encrypt.js), [`tap.js`](tap.js), [`trust.js`](trust.js).

← [HTTP status codes](../../1-how-the-web-works/06-http-status-codes) · [Contents](../../README.md) · [Headers, cookies, and caching](../../1-how-the-web-works/08-headers-cookies-and-caching) →
