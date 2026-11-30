try {
  const response = await fetch("http://localhost:8976/api/featured");
  console.log("Status:", response.status);
} catch (error) {
  console.log("No response arrived");
  console.log(error.name + ":", error.message);
}
