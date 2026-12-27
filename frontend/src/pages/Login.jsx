
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api.js";

export default function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      await api("login", Object.fromEntries(new FormData(e.target)));
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <div className="split">
      <aside>
        <div className="medicare-brand">
          <div className="medicare-logo">✚</div>
          <div>
            <h1>MediCare</h1>
            <span>HOSPITAL MANAGEMENT SYSTEM</span>
          </div>
        </div>

        <p className="muted">Hospital Management System</p>
        <p>
          Manage patients, appointments, prescriptions and medicine stock
          in one place.
        </p>
      </aside>

      <section>
        <form className="card" onSubmit={submit}>
          <h2>Welcome Back</h2>
          <p className="muted">Log in to continue to your account.</p>

          <label>
            Username or Email
            <input name="email" type="email" required />
          </label>

          <label>
            Password
            <input name="password" type="password" required />
          </label>

          <label>
            Login As
            <select name="role" defaultValue="doctor">
              <option value="admin">Admin</option>
              <option value="doctor">Doctor</option>
              <option value="receptionist">Receptionist</option>
              <option value="pharmacist">Pharmacist</option>
              <option value="patient">Patient</option>
            </select>
          </label>

          {error && <p className="error" role="alert">{error}</p>}

          <button disabled={busy}>
            {busy ? "Logging in…" : "Login"}
          </button>

          <p className="center">
            New here? <Link to="/register">Create account</Link>
          </p>
        </form>
      </section>
    </div>
  );
}
