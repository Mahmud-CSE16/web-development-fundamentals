const KEY = "readingList";

export function loadList() {
  return JSON.parse(localStorage.getItem(KEY) || "[]");
}

export function toggleBook(list, id) {
  const next = list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}
