import React from "react";
import "./Landing.css";

function Landing() {
  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="landing-nav">
        <a href="/" className="brand">
          <span className="brand-icon">✚</span>
          MediCare<span>+</span>
        </a>

        <div className="landing-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-actions">
          <a href="/login" className="nav-login">Login</a>
          <a href="/register" className="nav-register">Get Started</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-label">YOUR HEALTH, OUR PRIORITY</span>

          <h1>
            Better Healthcare,
            <br />
            <span>Better Living.</span>
          </h1>

          <p>
            Your health deserves the best care. Manage appointments,
            connect with healthcare professionals and access your
            hospital services with ease.
          </p>

          <div className="hero-buttons">
            <a href="/register" className="primary-btn">
              Book an Appointment <span>→</span>
            </a>
            <a href="#about" className="secondary-btn">
              Learn More
            </a>
          </div>

          <div className="hero-note">
            <span>✓</span> Simple, reliable and accessible healthcare management.
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1000&q=85"
            alt="Healthcare professional"
          />
          <div className="image-card">
            <span className="image-card-icon">✚</span>
            <div>
              <strong>Care that matters</strong>
              <small>Your health comes first</small>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services-section" id="services">
        <div className="section-heading">
          <span>WHAT WE OFFER</span>
          <h2>Healthcare Made Easier</h2>
          <p>
            Everything you need to manage your hospital experience
            in one convenient place.
          </p>
        </div>

        <div className="service-grid">
          <article className="service-card">
            <div className="service-icon blue">▦</div>
            <h3>Online Appointments</h3>
            <p>Request and manage your appointments conveniently.</p>
          </article>

          <article className="service-card">
            <div className="service-icon green">✚</div>
            <h3>Patient Management</h3>
            <p>Keep patient information organized and accessible.</p>
          </article>

          <article className="service-card">
            <div className="service-icon purple">♡</div>
            <h3>Quality Healthcare</h3>
            <p>Access hospital services through a simple platform.</p>
          </article>

          <article className="service-card">
            <div className="service-icon orange">▤</div>
            <h3>Health Records</h3>
            <p>Manage important patient information in one place.</p>
          </article>
        </div>
      </section>

      {/* About */}
      <section className="about-section" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85"
            alt="Healthcare team working together"
          />
        </div>

        <div className="about-content">
          <span className="section-tag">ABOUT MEDICARE</span>
          <h2>Making Hospital Management Simple.</h2>
          <p>
            MediCare is a hospital management platform designed to
            make healthcare administration easier. It helps patients
            and administrators manage essential hospital activities
            through one organized system.
          </p>

          <ul>
            <li>✓ Easy appointment management</li>
            <li>✓ Organized patient information</li>
            <li>✓ Convenient access to services</li>
          </ul>

          <a href="/register" className="primary-btn">
            Join MediCare →
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div>
          <span>START YOUR JOURNEY</span>
          <h2>Your Healthcare, One Click Away.</h2>
          <p>Create your account and explore MediCare today.</p>
        </div>
        <a href="/register" className="cta-btn">Get Started →</a>
      </section>

      {/* Footer */}
      <footer className="landing-footer" id="contact">
        <div className="footer-brand">
          <a href="/" className="brand">
            <span className="brand-icon">✚</span>
            MediCare<span>+</span>
          </a>
          <p>
            Making healthcare management simpler, more organized
            and accessible.
          </p>
        </div>

        <div className="footer-column">
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About Us</a>
        </div>

        <div className="footer-column">
          <h4>Account</h4>
          <a href="/login">Login</a>
          <a href="/register">Register</a>
          <a href="/terms">Terms & Conditions</a>
        </div>

        <div className="footer-column">
          <h4>Contact</h4>
          <p>Healthcare Support</p>
          <p>MediCare Hospital Management System</p>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} MediCare+. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default Landing;