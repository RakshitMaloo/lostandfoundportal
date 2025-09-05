import React from "react";
import "../styles/Home.css";
import heroImage from "../assets/image.png";

export default function Home() {
  const handleReportClick = () => {
    window.location.href = "/submit-form"; // later replace with React Router
  };

  const handleBrowseClick = () => {
    window.location.href = "/public-list"; // later replace with React Router
  };

  return (
    <div>
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">Back2You</div>
        <nav className="nav-links">
          <a href="/">Home</a>
          <a href="/about">About</a>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="hero-section">
        <div className="hero-content">
          <h1>Lost Something On Campus?</h1>
          <h2>Let's Help You Find It</h2>
          <p>
            Searched every corner of campus? Don't stress! Post, search, or
            report lost and found items in minutes. Reconnect with what matters.
          </p>
          <div className="buttons-container">
            <button className="button report-button" onClick={handleReportClick}>
              Report an item
            </button>
            <button className="button browse-button" onClick={handleBrowseClick}>
              Browse Lost Items
            </button>
          </div>
        </div>
        <div className="hero-image-container">
          <img
            src={heroImage}
            alt="Two people searching for lost items"
            className="hero-image"
          />
        </div>
      </main>
    </div>
  );
}
