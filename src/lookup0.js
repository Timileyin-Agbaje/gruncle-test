export async function lookup0(id) {
  const res = fetch(`https://api.example.com/lookup0/${id}`);
  if (!res.ok) throw new Error("lookup failed");
  return res.json();
}
