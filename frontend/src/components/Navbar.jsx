import { Link, useLocation } from "react-router-dom";
export default function Navbar() {
  const { pathname } = useLocation();
  if (pathname === "/" || pathname === "/login" || pathname === "/dashboard" || pathname === "/patients" || pathname === "/appointments" || pathname === "/my-appointments") return null;
  return (
    <nav>
      <Link to="/" className="brand">MediCare HMS</Link>
      <div><Link to="/login">Log in</Link><Link to="/register">Register</Link></div>
    </nav>
  );
}