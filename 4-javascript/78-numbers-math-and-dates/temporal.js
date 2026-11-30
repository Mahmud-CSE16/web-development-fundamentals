if (typeof Temporal === "undefined") {
  console.log("Temporal is not available here. Use Date.");
} else {
  const event = Temporal.PlainDate.from("2026-03-14");
  console.log("month:", event.month);
  console.log("30 days later:", event.add({ days: 30 }).toString());
  console.log("event is still:", event.toString());
}
