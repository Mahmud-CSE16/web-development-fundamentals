function showTitle(book) {
  try {
    console.log("Start");
    console.log(book.title.toUpperCase());
  } catch (error) {
    console.log("Could not show it:", error.message);
  } finally {
    console.log("End");
  }
}

showTitle({ title: "Dune" });
showTitle({ price: 9.99 });
