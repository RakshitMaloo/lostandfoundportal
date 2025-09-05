import React from "react";
import "../styles/About.css";

export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>About Lost &amp; Found Portal</h1>
          <p>Making it easier to reunite people with their belongings.</p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission">
        <div className="container">
          <h2>Our Mission</h2>
          <p>
            Our Lost &amp; Found Portal is designed to provide a secure,
            reliable, and simple way for individuals to report, track, and claim
            lost or found items. We believe every lost item has a story, and our
            goal is to make sure it finds its way back to the rightful owner.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>What We Offer</h2>
          <div className="feature-grid">
            <div className="feature-card">
              <h3>🔍 Easy Reporting</h3>
              <p>
                Submit details of lost or found items quickly with our simple
                form.
              </p>
            </div>
            <div className="feature-card">
              <h3>✅ Moderator Approval</h3>
              <p>
                Every report is reviewed to ensure authenticity and trust.
              </p>
            </div>
            <div className="feature-card">
              <h3>📢 Claim Notifications</h3>
              <p>
                Get notified when your item is found or claimed by the rightful
                owner.
              </p>
            </div>
            <div className="feature-card">
              <h3>🌍 Community Driven</h3>
              <p>Built to serve campuses, workplaces, and communities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>&copy; 2025 Lost &amp; Found Portal | All Rights Reserved</p>
      </footer>
    </div>
  );
}
