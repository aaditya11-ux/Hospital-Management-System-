import { Link } from "react-router-dom";
export default function Register() {
  return (
    <form className="panel" onSubmit={(e) => e.preventDefault()}>
      <h1>Create account</h1>
      <label>Full name<input name="name" minLength="2" required /></label>
      <label>Email<input name="email" type="email" required /></label>
      <label>Password (8 characters or more)<input name="password" type="password" minLength="8" maxLength="72" required /></label>
      <label><input type="checkbox" required /> I accept the <Link to="/terms" target="_blank">Terms and Conditions</Link></label>
      <button>Create account</button>
      <p>Already registered? <Link to="/login">Log in</Link></p>
    </form>
  );
}
