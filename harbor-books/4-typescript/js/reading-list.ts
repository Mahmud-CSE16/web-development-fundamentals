const KEY = "readingList";

function isIdList(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

export function loadList(): string[] {
  const saved = localStorage.getItem(KEY);
  if (saved === null) {
    return [];
  }
  const data: unknown = JSON.parse(saved);
  return isIdList(data) ? data : [];
}

export function toggleBook(list: string[], id: string): string[] {
  const next = list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}
