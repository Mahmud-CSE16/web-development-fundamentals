function findById<T>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}
