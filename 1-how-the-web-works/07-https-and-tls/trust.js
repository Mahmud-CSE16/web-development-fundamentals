const tls = require("node:tls");
const crypto = require("node:crypto");

const roots = tls.rootCertificates.map((pem) => new crypto.X509Certificate(pem));
console.log("authorities trusted:", roots.length);

const one = roots.find((cert) => cert.subject.includes("ISRG Root X1"));
console.log(one.subject);
console.log("valid until:", one.validTo);
