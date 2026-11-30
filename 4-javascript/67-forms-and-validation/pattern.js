const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const samples = [
  "sam@example.com",
  "sam@example",
  "sam example.com",
  "sam smith@example.com",
  "@example.com",
];

for (const sample of samples) {
  console.log(emailPattern.test(sample), JSON.stringify(sample));
}
