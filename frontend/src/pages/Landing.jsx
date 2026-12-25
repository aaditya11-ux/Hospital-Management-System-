
import { Link } from "react-router-dom";

const services = [
  { icon: "🩺", title: "General Medicine", desc: "Complete medical consultations and routine health checkups." },
  { icon: "❤️", title: "Cardiology", desc: "Specialized care for heart health and cardiovascular conditions." },
  { icon: "🧪", title: "Laboratory", desc: "Reliable diagnostic testing and accurate medical reports." },
  { icon: "💊", title: "Pharmacy", desc: "Convenient access to prescribed medicines and healthcare." },
  { icon: "🚑", title: "Emergency Care", desc: "Medical support and assistance when you need it most." },
  { icon: "👨‍⚕️", title: "Expert Doctors", desc: "Professional healthcare from experienced specialists." },
];

const css = `
main:has(> .medicare-home) { max-width: none !important; width: 100% !important; margin: 0 !important; padding: 0 !important; }
.medicare-home {
  max-width: none !important;
  width: 100%;
  margin: 0 !important;
  padding: 0 !important;
  color: #19354b;
  background: #fff;
  font-family: Arial, sans-serif;
  overflow: hidden;
}
.medicare-home * { box-sizing: border-box; }
.medicare-home a { text-decoration: none; font-weight: 600; }
.medicare-home .med-nav {
  display: flex; justify-content: space-between; align-items: center;
  padding: 19px 7%; background: white; flex-wrap: wrap; gap: 18px;
}
.medicare-home .logo { color: #087fa8; font-size: 25px; font-weight: 900; }
.medicare-home .nav-links { display: flex; gap: 27px; flex-wrap: wrap; }
.medicare-home .nav-links a { color: #41586b; }
.medicare-home .nav-actions { display: flex; align-items: center; gap: 20px; }
.medicare-home .nav-actions a:first-child { color: #19354b; }
.medicare-home .primary {
  display: inline-block; background: #087fa8; color: white;
  padding: 14px 23px; border-radius: 7px; transition: .2s;
}
.medicare-home .primary:hover { background: #075d7c; transform: translateY(-2px); }
.medicare-home .hero {
  padding: 75px 8%; display: grid; grid-template-columns: 1.05fr .95fr;
  align-items: center; gap: 45px; background: linear-gradient(120deg,#eaf8fc,#f4faff);
}
.medicare-home .eyebrow {
  color: #078bb8; font-size: 12px; letter-spacing: 2px; font-weight: 800;
}
.medicare-home .hero h1 {
  font-size: clamp(40px,5vw,66px); line-height: 1.1;
  margin: 22px 0; color: #173b59;
}
.medicare-home .hero h1 span { color: #078bb8; }
.medicare-home .description { color: #64788a; line-height: 1.9; font-size: 16px; }
.medicare-home .hero-buttons { display: flex; gap: 14px; flex-wrap: wrap; margin-top: 28px; }
.medicare-home .outline {
  display: inline-block; border: 1px solid #078bb8; color: #078bb8;
  padding: 13px 22px; border-radius: 7px;
}
.medicare-home .hero-image { position: relative; }
.medicare-home .hero-image img {
  width: 100%; height: 390px; object-fit: cover; border-radius: 20px;
  box-shadow: 0 18px 45px #173b5925;
}
.medicare-home .image-note {
  position: absolute; bottom: 18px; left: 18px; right: 18px;
  background: white; padding: 17px; border-radius: 10px;
}
.medicare-home .image-note strong { color: #087fa8; }
.medicare-home .trust {
  display: grid; grid-template-columns: repeat(4,1fr);
  padding: 35px 8%; gap: 20px; text-align: center;
}
.medicare-home .trust strong { display: block; font-size: 26px; color: #078bb8; }
.medicare-home .trust span { color: #64788a; font-size: 14px; }
.medicare-home .section { padding: 75px 8%; text-align: center; }
.medicare-home .section h2 { font-size: 35px; margin: 13px 0; color: #173b59; }
.medicare-home .service-grid {
  display: grid; grid-template-columns: repeat(3,1fr);
  gap: 22px; margin-top: 40px; text-align: left;
}
.medicare-home .service-card {
  padding: 28px; background: white; border: 1px solid #e5edf2;
  border-radius: 13px; transition: .25s;
}
.medicare-home .service-card:hover {
  transform: translateY(-5px); box-shadow: 0 15px 35px #173b5915;
}
.medicare-home .service-icon {
  font-size: 32px; background: #eaf8fc; width: 65px; height: 65px;
  display: grid; place-items: center; border-radius: 12px;
}
.medicare-home .service-card h3 { color: #173b59; margin-top: 20px; }
.medicare-home .service-card p { color: #64788a; line-height: 1.7; font-size: 14px; }
.medicare-home .service-card a { color: #078bb8; }
.medicare-home .about {
  padding: 75px 8%; display: grid; grid-template-columns: 1fr 1fr;
  gap: 55px; align-items: center;
}
.medicare-home .about img {
  width: 100%; height: 360px; object-fit: cover; border-radius: 18px;
}
.medicare-home .about h2 { font-size: 36px; line-height: 1.25; color: #173b59; }
.medicare-home .about p, .medicare-home .about li {
  color: #64788a; line-height: 1.9;
}
.medicare-home .about ul { padding-left: 20px; margin-bottom: 28px; }
.medicare-home .cta {
  padding: 65px 8%; background: #087fa8; text-align: center; color: white;
}
.medicare-home .cta h2 { font-size: 36px; }
.medicare-home .cta p { line-height: 1.8; }
.medicare-home .cta a {
  display: inline-block; background: white; color: #087fa8;
  padding: 14px 24px; border-radius: 7px; margin-top: 15px;
}
.medicare-home .footer {
  padding: 45px 8%; background: #102e46; color: white; text-align: center;
}
.medicare-home .footer h2 { color: white; }
.medicare-home .footer a { color: white; margin: 0 12px; }
.medicare-home .footer p { color: #c4d3df; }
.medicare-home .footer small { color: #a8bac9; display: block; margin-top: 25px; }
@media(max-width:850px) {
  .medicare-home .hero, .medicare-home .about { grid-template-columns: 1fr; }
  .medicare-home .service-grid { grid-template-columns: repeat(2,1fr); }
}
@media(max-width:600px) {
  .medicare-home .med-nav { justify-content: center; }
  .medicare-home .nav-links { justify-content: center; gap: 15px; }
  .medicare-home .hero { padding: 50px 6%; }
  .medicare-home .hero-image img { height: 270px; }
  .medicare-home .trust { grid-template-columns: repeat(2,1fr); }
  .medicare-home .service-grid { grid-template-columns: 1fr; }
  .medicare-home .section { padding: 55px 6%; }
  .medicare-home .about { padding: 55px 6%; }
}
`;

export default function Landing() {
  return (
    <main className="medicare-home">
      <style>{css}</style>

      <nav className="med-nav">
        <Link to="/" className="logo">✚ MediCare+</Link>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-actions">
          <Link to="/login">Login</Link>
          <Link to="/register" className="primary">Get Started →</Link>
        </div>
      </nav>

      <section className="hero" id="home">
        <div>
          <p className="eyebrow">WELCOME TO MEDICARE+</p>
          <h1>
            Your Health.<br />
            Our <span>Priority.</span>
          </h1>
          <p className="description">
            Modern healthcare management designed around you.
            Connect with healthcare professionals, organize appointments
            and manage your medical journey with confidence.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary">Get Started →</Link>
            <a href="#services" className="outline">Explore Services</a>
          </div>

          <p className="description">✓ Patient-focused &nbsp; ✓ Simple &nbsp; ✓ Secure</p>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=1000"
            alt="Healthcare professionals"
          />
          <div className="image-note">
            <strong>✚ Healthcare made smarter</strong>
            <p>One platform for better healthcare management.</p>
          </div>
        </div>
      </section>

      <section className="trust">
        <div><strong>24/7</strong><span>Healthcare Access</span></div>
        <div><strong>Expert</strong><span>Medical Professionals</span></div>
        <div><strong>Easy</strong><span>Appointment Management</span></div>
        <div><strong>Secure</strong><span>Patient Records</span></div>
      </section>

      <section className="section" id="services" style={{ background: "#f6fafc" }}>
        <p className="eyebrow">WHAT WE OFFER</p>
        <h2>Our Healthcare Services</h2>
        <p className="description">Comprehensive services for your health and well-being.</p>

        <div className="service-grid">
         {services.map(({ icon, title, desc }) => (
            <article className="service-card" key={title}>
              <div className="service-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
              <Link to="/register">Learn More →</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <div>
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900"
            alt="Doctor providing healthcare"
          />
        </div>

        <div>
          <p className="eyebrow">ABOUT MEDICARE+</p>
          <h2>Making Healthcare Better Through Technology</h2>
          <p className="description">
            MediCare+ makes hospital management easier and more organized.
            Our platform connects patients and healthcare professionals
            through convenient digital services.
          </p>
          <ul>
            <li>Organized patient information</li>
            <li>Easy appointment management</li>
            <li>User-friendly management system</li>
            <li>Convenient healthcare access</li>
          </ul>
          <Link to="/register" className="primary">Join MediCare+ →</Link>
        </div>
      </section>

      <section className="cta">
        <h2>Your Health Journey Starts Here.</h2>
        <p>Create your account and experience smarter healthcare management.</p>
        <Link to="/register">Create Your Account →</Link>
      </section>

      <footer className="footer" id="contact">
        <h2>✚ MediCare+</h2>
        <p>Smarter management. Better healthcare.</p>
        <div>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/terms">Terms & Conditions</Link>
        </div>
        <small>© {new Date().getFullYear()} MediCare+. All rights reserved.</small>
      </footer>
    </main>
  );
}
