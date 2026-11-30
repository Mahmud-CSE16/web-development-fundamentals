const price = 1234.5;
const event = new Date("2026-03-14T09:30:00Z");

for (const locale of ["en-US", "en-GB", "de-DE"]) {
  const money = new Intl.NumberFormat(locale, { style: "currency", currency: "EUR" });
  const day = new Intl.DateTimeFormat(locale, { dateStyle: "full", timeZone: "UTC" });
  console.log(locale, "|", money.format(price), "|", day.format(event));
}

const tokyo = new Intl.DateTimeFormat("en-GB", { timeStyle: "short", timeZone: "Asia/Tokyo" });
console.log("Clock in Tokyo:", tokyo.format(event));
