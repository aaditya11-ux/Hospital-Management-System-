import { Link } from "react-router-dom";
export default function Login() {
  return (
    <form className="panel" onSubmit={(e) => e.preventDefault()}>
      <h1>Log in</h1>
      <label>Email<input name="email" type="email" required /></label>
      <label>Password<input name="password" type="password" required /></label>
      <button>Log in</button>
      <p>New here? <Link to="/register">Create account</Link></p>
    </form>
  );
}
