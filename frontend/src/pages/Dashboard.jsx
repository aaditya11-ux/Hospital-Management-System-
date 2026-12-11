import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { api } from "../api.js";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    api("me").then((d) => setUser(d.user)).catch(() => setFailed(true));
  }, []);

  if (failed) return <Navigate to="/login" replace />;
  if (!user) return <p>Loading your account…</p>;

  async function logout() {
    await api("logout", undefined, "POST");
    navigate("/login");
  }

  return (
    <div className="panel">
      <h1>Dashboard</h1>
      <dl>
        <dt>User name</dt><dd>{user.name}</dd>
        <dt>Role</dt><dd>{user.role}</dd>
        <dt>Account created</dt><dd>{new Date(user.created_at).toLocaleString()}</dd>
      </dl>
      <button onClick={logout}>Log out</button>
    </div>
  );
}
