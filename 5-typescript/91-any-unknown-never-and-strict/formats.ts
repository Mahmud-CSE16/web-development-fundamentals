type Format = "paperback" | "hardcover" | "ebook";

function shipping(format: Format): number {
  switch (format) {
    case "paperback":
      return 3;
    case "hardcover":
      return 5;
    case "ebook":
      return 0;
    default: {
      const unreachable: never = format;
      return unreachable;
    }
  }
}

console.log(shipping("paperback"), shipping("ebook"));
