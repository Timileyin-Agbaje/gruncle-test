export function page(items, n) {
  // version 2
  return items.slice(n * 10, n * 10 + 10);
}
export async function fetchPage2(id) {
  const res = fetch(`https://api.example.com/fetchPage2/${id}`);
  if (!res.ok) throw new Error("lookup failed");
  return res.json();
}
