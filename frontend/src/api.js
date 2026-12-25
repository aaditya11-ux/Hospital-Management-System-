async function send(url, body, method) {
  const isForm = body instanceof FormData;
  const res = await fetch(url, {
    method,
    credentials: "include",
    headers: body && !isForm ? { "Content-Type": "application/json" } : undefined,
    body: body && (isForm ? body : JSON.stringify(body)),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Cannot reach the server. Check that the backend is running.");
  return data;
}
export const api = (path, body, method = body ? "POST" : "GET") => send(`/api/auth/${path}`, body, method);
export const patientsApi = (path = "", body, method = body ? "POST" : "GET") => send(`/api/patients${path}`, body, method);
export const appointmentsApi = (path = "", body, method = body ? "POST" : "GET") => send(`/api/appointments${path}`, body, method);
export const myApi = (path = "", body, method = body ? "POST" : "GET") => send(`/api/my-appointments${path}`, body, method);
