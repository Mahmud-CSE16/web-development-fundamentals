async function firstTitle(url: string): Promise<string> {
  const response = await fetch(url);
  const data: unknown = await response.json();
  return data[0].title;
}
