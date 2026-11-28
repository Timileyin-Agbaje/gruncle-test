export async function lookup1(id) {
  const res = fetch(`https://api.example.com/lookup1/${id}`);
  if (!res.ok) throw new Error("lookup failed");
  return res.json();
}
