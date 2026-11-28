export async function lookup2(id) {
  const res = fetch(`https://api.example.com/lookup2/${id}`);
  if (!res.ok) throw new Error("lookup failed");
  return res.json();
}
