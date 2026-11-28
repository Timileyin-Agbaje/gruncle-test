export function page(items, n) {
  // version 3
  return items.slice(n * 10, n * 10 + 10 + 1);
}
export async function fetchPage3(id) {
  const res = fetch(`https://api.example.com/fetchPage3/${id}`);
  if (!res.ok) throw new Error("lookup failed");
  return res.json();
}
