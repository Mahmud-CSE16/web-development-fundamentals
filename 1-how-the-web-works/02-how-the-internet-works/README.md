# How the internet works

Lesson 2 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/02-how-the-internet-works)

[![Watch the video: How the internet works](figures/video.jpg)](https://www.youtube.com/watch?v=5aPYuLgD-xQ)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=5aPYuLgD-xQ)** · 11 min · available from 3 January 2027, 12:00 UTC

> In this lesson you'll follow a message from your device to a computer on the other side of the world, and learn what clients, servers, IP addresses, and packets are, because every website you build travels this road.

## What you'll learn

- Explain the difference between a client and a server
- Describe what an IP address is and why every device needs one
- Follow a message as it is split into packets, routed, and rebuilt
- Tell apart the internet and the web

## Concept

The internet is not a cloud. It is a very large number of computers joined by cables, with radio only for the last few meters to your phone or laptop. When you open a website, a message leaves your device, crosses several of those cables, and reaches a computer that may be on another continent.

```mermaid
flowchart LR
  A([Your phone]) --> B[Wi-Fi router]
  B --> C[Your internet provider]
  C --> D[Long-distance cables]
  D --> E[Data center]
  E --> F([The website's computer])
```

*The road a message travels. Only the first step is wireless.*

Two words describe the two ends of that road. The `client` is the device that asks for something, usually your browser. The `server` is the computer that answers. A server is an ordinary computer whose job is to wait for requests and reply to them, all day.

```mermaid
sequenceDiagram
  participant C as Client (your browser)
  participant S as Server
  C->>S: Please send me the home page
  Note over S: finds the page
  S-->>C: Here it is
```

*The client always speaks first. The server only answers.*

The two roles are easy to mix up, so here they are side by side. The same machine can play both roles at different moments, but in any single exchange one side asks and the other answers.

| Role   | What it does            | Examples                         |
|--------|-------------------------|----------------------------------|
| Client | Starts the conversation | Browser, phone app, smart TV     |
| Server | Waits and answers       | Computers in a data center       |

To deliver a message, the network needs to know where it is going. Every device on the internet has an `IP address`, a number that works like a postal address. Your message carries two of them: where it is going, and where the reply should be sent.

| Kind             | Looks like      | Notes                             |
|------------------|-----------------|-----------------------------------|
| IPv4             | `192.0.2.10`    | Four numbers, each 0 to 255       |
| IPv6             | `2001:db8::1`   | Longer, because IPv4 ran out      |
| Your own machine | `127.0.0.1`     | Always means "this computer"      |

A message does not travel in one piece. It is cut into small chunks called `packets`. Each packet is labeled with the two addresses and its position in the message, then sent on its own.

```mermaid
flowchart LR
  A[One message] --> B(Split)
  B --> C[Packet 1]
  B --> D[Packet 2]
  B --> E[Packet 3]
  C --> F(Rebuild)
  D --> F
  E --> F
  F --> G[One message]
```

*Split at the sender, rebuilt at the receiver.*

Between the two ends sit `routers`. A router does one small thing: it reads the destination address on a packet and passes the packet to the next router that is closer. No router knows the whole route. Each one only knows the next step, and that is enough.

```mermaid
flowchart LR
  A[Packet arrives] --> B{Is the destination on my network?}
  B -- yes --> C([Deliver it])
  B -- no --> D[Pass it to a closer router]
  D --> A
```

*Every router makes the same decision for every packet.*

Packets can take different routes, arrive out of order, or get lost. A set of rules called `TCP` fixes that. The receiver confirms each packet, the sender resends anything that was not confirmed, and the receiver puts the packets back in order.

```mermaid
sequenceDiagram
  participant A as Sender
  participant B as Receiver
  A->>B: Packet 1
  B-->>A: Got 1
  A->>B: Packet 2 (lost on the way)
  A->>B: Packet 3
  B-->>A: Got 3, missing 2
  A->>B: Packet 2 again
  B-->>A: Got 2
```

*Nothing is lost, because every packet is confirmed.*

These jobs are stacked in layers, and each layer trusts the one beneath it. This is why you will be able to build websites without thinking about cables or packets: the lower layers handle them.

| Layer | Its job                          | Like                    |
|-------|----------------------------------|-------------------------|
| HTTP  | The conversation about web pages | The letter you wrote    |
| TCP   | Complete, ordered delivery       | Registered mail         |
| IP    | Addressing and routing           | Addresses and sorting   |
| Links | Cables and radio                 | Roads and trucks        |

Distance still matters, because signals in a cable travel at about two thirds of the speed of light. The chart shows the shortest possible round trip for a signal over different distances. Real trips are slower, since routers add time at every step.

![Calculated from the speed of light in fiber, about 200,000 km per second.](figures/fig-06.jpg)

*Calculated from the speed of light in fiber, about 200,000 km per second.*

One last distinction. The internet is the network itself: the cables, routers, and rules for moving packets. The `web` is one of the things that runs on it, alongside email, video calls, and games. This course is about the web, and the web depends on everything in this lesson.

```mermaid
flowchart TD
  I((The internet)) --> A[The web]
  I --> B[Email]
  I --> C[Video calls]
  I --> D[Online games]
```

*The web is one passenger on the network, not the network.*

## Code

You are not expected to write this yet. It is a small simulation of what the network does to a message: cut it into numbered packets, let them arrive in the wrong order, and rebuild it by the numbers.

```javascript
// packets.js
const message = "Hello from far away";

const packets = [];
for (let i = 0; i < message.length; i += 5) {
  packets.push({ number: packets.length + 1, data: message.slice(i, i + 5) });
}
console.log("sent:", packets.map((p) => p.number).join(" "));

const arrived = [packets[2], packets[0], packets[3], packets[1]];
console.log("arrived:", arrived.map((p) => p.number).join(" "));

arrived.sort((a, b) => a.number - b.number);
console.log("rebuilt:", arrived.map((p) => p.data).join(""));
```

**What the code does**

- **Line 1**: The message to send, nineteen characters long.
- **Lines 3-6**: Cut the message into pieces of five characters. Each piece becomes a packet with a number and its piece of the text.
- **Line 7**: Print the packet numbers in the order they were sent.
- **Lines 9-10**: Pretend the network delivered them in a different order, and print that order.
- **Lines 12-13**: Sort the packets by their numbers and join the pieces back together.
- **Output**: Sent one two three four, arrived three one four two, and the message still comes out whole. The numbers on the packets are what make that possible.

**Output**

```text
sent: 1 2 3 4
arrived: 3 1 4 2
rebuilt: Hello from far away
```

## Try it yourself

Think of the last thing you did online, such as sending a message or opening a video. Write down which device was the client and what the server was. Then list every step from this lesson that the message went through, from your device to the server and back.

## Common mistakes

- Treating the internet and the web as the same thing. The internet is the network; the web is one service on it. Email and video calls use the internet without using the web.
- Picturing a server as something exotic. It is a computer running a program that waits for requests. Later in this course your own laptop will be a server.
- Assuming a message travels as one piece along one route. It is split into packets, and each packet finds its own way.

## What's next

- A client asks and a server answers; every web page starts with a client's request.
- Every device has an IP address, and messages travel as numbered packets passed from router to router.
- TCP makes delivery complete and ordered, so the layers above it never deal with lost packets.

IP addresses are numbers, and nobody types numbers into a browser. The next lesson is about the system that turns a name like example.com into the address the network needs.

---

The code from this lesson is in this folder: [`packets.js`](packets.js).

← [Welcome and course overview](../../1-how-the-web-works/01-welcome) · [Contents](../../README.md) · [DNS and domain names](../../1-how-the-web-works/03-dns-and-domain-names) →
