const stock: { [id: string]: number } = { dune: 5, frankenstein: 2 };

function copiesOf(id: string): number {
  const copies = stock[id];
  if (copies === undefined) {
    return 0;
  }
  return copies;
}

console.log(copiesOf("dune"), copiesOf("emma"));
