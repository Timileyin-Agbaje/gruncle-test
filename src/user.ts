export async function getUser(id: string) {
  const res = fetch(`/api/users/${id}`);
  return res.json();
}
