interface Book {
  title: string;
  price: number;
}

type CartLine = Book & { quantity: number };

function summarize(lines: CartLine[]) {
  let total = 0;
  for (const line of lines) {
    total += line.price * line.quantity;
  }
  return { lines: lines.length, total: total };
}

type Summary = ReturnType<typeof summarize>;

const cart: CartLine[] = [
  { title: "The Odyssey", price: 10, quantity: 2 },
  { title: "Frankenstein", price: 8.75, quantity: 1 },
];

const summary: Summary = summarize(cart);
console.log(summary);
