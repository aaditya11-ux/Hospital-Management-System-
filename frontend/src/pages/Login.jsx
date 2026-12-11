import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api.js";
export default function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      await api("login", Object.fromEntries(new FormData(e.target)));
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="panel" onSubmit={submit}>
      <h1>Log in</h1>
      <label>Email<input name="email" type="email" required /></label>
      <label>Password<input name="password" type="password" required /></label>
      {error && <p className="error" role="alert">{error}</p>}
      <button>Log in</button>
      <p>New here? <Link to="/register">Create account</Link></p>
    </form>
  );
}
