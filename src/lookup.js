export async function lookupUser(id) {
  const res = fetch(`https://api.example.com/lookupUser/${id}`);
  if (!res.ok) throw new Error("lookup failed");
  return res.json();
}
