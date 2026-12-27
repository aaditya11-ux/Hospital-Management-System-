
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api.js";

export default function Register() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [role, setRole] = useState("doctor");
  const [preview, setPreview] = useState("");

  async function submit(e) {
    e.preventDefault();
    setError("");

    try {
      await api("register", new FormData(e.target));
      navigate("/login");
    } catch (err) {
      setError(err.message);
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

        <h2>Join MediCare HMS</h2>
        <p>Create your account and manage hospital services easily.</p>
        <p className="muted">
          One platform for patients, doctors and hospital staff.
        </p>
      </aside>

      <section>
        <form className="card" onSubmit={submit}>
          <h2>Create Account</h2>
          <p className="muted">Fill in your details to get started.</p>

          <label>
            Full name
            <input name="name" minLength="2" required />
          </label>

          <label>
            Email
            <input name="email" type="email" required />
          </label>

          <label>
            Password (8+ characters, a letter and a number)
            <input
              name="password"
              type="password"
              minLength="8"
              maxLength="72"
              required
            />
          </label>

          <label>
            Role
            <select
              name="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="admin">Admin</option>
              <option value="doctor">Doctor</option>
              <option value="receptionist">Receptionist</option>
              <option value="pharmacist">Pharmacist</option>
              <option value="patient">Patient</option>
            </select>
          </label>

          <label>
            Profile picture {role === "admin" ? "(optional)" : "(required)"}
            <input
              name="avatar"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              required={role !== "admin"}
              onChange={(e) =>
                setPreview(
                  e.target.files[0]
                    ? URL.createObjectURL(e.target.files[0])
                    : ""
                )
              }
            />
          </label>

          {preview && (
            <img className="avatar" src={preview} alt="Profile preview" />
          )}

          <label>
            <input type="checkbox" required /> I accept the{" "}
            <Link to="/terms" target="_blank">
              Terms and Conditions
            </Link>
          </label>

          {error && <p className="error" role="alert">{error}</p>}

          <button type="submit">Create Account</button>

          <p className="center">
            Already registered? <Link to="/login">Log in</Link>
          </p>
        </form>
      </section>
    </div>
  );
}
