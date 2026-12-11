export async function api(path, body, method = body ? "POST" : "GET") {
  const res = await fetch(`/api/auth/${path}`, {
    method,
    credentials: "include",
    headers: body && { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Cannot reach the server. Check that the backend is running.");
  return data;
}
