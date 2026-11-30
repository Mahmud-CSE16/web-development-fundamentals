const response = await fetch("http://localhost:8976/api/bestsellers");
console.log("Status:", response.status);
console.log("OK:", response.ok);
console.log("Body:", await response.json());

async function getJson(path) {
  const response = await fetch(`http://localhost:8976${path}`);
  if (!response.ok) {
    throw new Error(`Request for ${path} failed with status ${response.status}`);
  }
  return response.json();
}

try {
  const books = await getJson("/api/bestsellers");
  console.log("Books:", books.length);
} catch (error) {
  console.log("Caught:", error.message);
}
