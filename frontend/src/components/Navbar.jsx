import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <nav>
      <Link to="/" className="brand">✚ Hospital Management</Link>
      <div><Link to="/login">Log in</Link><Link to="/register">Register</Link></div>
    </nav>
  );
}
