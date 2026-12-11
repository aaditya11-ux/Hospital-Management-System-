import { Link } from "react-router-dom";
export default function Landing() {
  return (<>
    <h1>Your hospital account, in one place</h1>
    <p>Register as a patient, sign in securely and see your account details.</p>
    <Link className="button" to="/register">Create account</Link>
    <p><Link to="/terms">Terms and Conditions</Link></p>
  </>);
}
