import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api.js";

export default function Register() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      await api("register", Object.fromEntries(new FormData(e.target)));
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="panel" onSubmit={submit}>
      <h1>Create account</h1>
      <label>Full name<input name="name" minLength="2" required /></label>
      <label>Email<input name="email" type="email" required /></label>
      <label>Password (8 characters or more)<input name="password" type="password" minLength="8" maxLength="72" required /></label>
      <label>Role
        <select name="role" defaultValue="doctor">
          <option value="admin">Admin</option>
          <option value="doctor">Doctor</option>
          <option value="receptionist">Receptionist</option>
          <option value="pharmacist">Pharmacist</option>
        </select>
      </label>
      <label><input type="checkbox" required /> I accept the <Link to="/terms" target="_blank">Terms and Conditions</Link></label>
      {error && <p className="error" role="alert">{error}</p>}
      <button>Create account</button>
      <p>Already registered? <Link to="/login">Log in</Link></p>
    </form>
  );
}
