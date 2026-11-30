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
