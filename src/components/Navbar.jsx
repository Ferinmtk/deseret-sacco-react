// src/components/Navbar.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/img/logo.jpg"; // adjust path

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top custom-navbar shadow-sm">
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
          <img src={logo} alt="Deseret SACCO Logo" height="35" className="me-2" />
          Deseret Sacco Limited
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
          aria-controls="navMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto">
            {[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
              { name: "Services & Products", path: "/services" },
              { name: "Join Us", path: "/join" },
              { name: "Contact Us", path: "/contact" },
            ].map((link) => (
              <li className="nav-item" key={link.path}>
                <Link
                  className={`nav-link ${location.pathname === link.path ? "active" : ""}`}
                  to={link.path}
                >
                  {link.name}
                </Link>
              </li>
            ))}

            {/* Member Portal */}
            <li className="nav-item">
              <Link
                className={`btn btn-light btn-sm ms-lg-3 portal-link ${
                  location.pathname === "/portal/login" ? "active" : ""
                }`}
                to="/portal/login"
              >
                Member Portal
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
