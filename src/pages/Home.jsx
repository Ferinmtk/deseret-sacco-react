// src/pages/Home.jsx
import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

// Import hero image
import heroImage from "../assets/img/home-hero.jpeg"; // adjust path if image is in /public

export default function Home() {
  return (
    <>


      {/* HERO SECTION */}
      <section
        className="hero d-flex align-items-center text-white text-center"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "90vh",
        }}
      >
        <div className="container">
          <h1 className="display-3 fw-bold">Welcome to Deseret SACCO Limited</h1>
          <p className="lead">Your partner in financial growth and empowerment.</p>
          <Link to="/join" className="btn btn-primary btn-lg mt-3">
            Join Us
          </Link>
        </div>
      </section>

      {/* SCROLL SECTION */}
      <section className="scroll-section bg-light py-5">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-4 fade-in">
              <h3>Save With Confidence</h3>
              <p>We offer flexible savings accounts with competitive returns.</p>
            </div>
            <div className="col-md-4 fade-in">
              <h3>Access Affordable Loans</h3>
              <p>From personal to business loans — we’ve got you covered.</p>
            </div>
            <div className="col-md-4 fade-in">
              <h3>Member Support</h3>
              <p>We walk with you in every financial step you take.</p>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
