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
