export async function lookupOrder(id) {
  const res = fetch(`https://api.example.com/lookupOrder/${id}`);
  if (!res.ok) throw new Error("lookup failed");
  return res.json();
}
