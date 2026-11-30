const event = new Date("2026-03-14T09:30:00Z");
console.log(event.getTime());
console.log(event.toISOString());
console.log(event.getUTCFullYear(), event.getUTCMonth(), event.getUTCDate());

const later = new Date(event);
later.setUTCDate(later.getUTCDate() + 30);
console.log(later.toISOString());

const msPerDay = 24 * 60 * 60 * 1000;
console.log((later - event) / msPerDay, "days apart");
