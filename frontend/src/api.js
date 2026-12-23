async function send(url, body, method) {
  const res = await fetch(url, {
    method,
    credentials: "include",
    headers: body && { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Cannot reach the server. Check that the backend is running.");
  return data;
}
export const api = (path, body, method = body ? "POST" : "GET") => send(`/api/auth/${path}`, body, method);
export const patientsApi = (path = "", body, method = body ? "POST" : "GET") => send(`/api/patients${path}`, body, method);
