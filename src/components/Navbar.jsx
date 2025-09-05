import React from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="logo">Back2You</div>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/public-list">Browse</Link>
        <Link to="/submit-form">Report</Link>
        <Link to="/moderator">Moderator</Link>
      </nav>
    </header>
  );
}
