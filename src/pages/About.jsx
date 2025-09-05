// src/pages/About.jsx
import React from "react";

// === Import images from src/assets ===
import member1 from "../assets/img/member1.jpg";
import charles from "../assets/img/charles.jpeg";
import aboutImage from "../assets/img/about-image.jpg";
import aboutHero from "../assets/img/about-hero.jpg"; // ✅ Hero image

// Directors
import daniel from "../assets/img/directors/daniel-muthiani.jpg";
import millicent from "../assets/img/directors/millicent-suchi.webp";
import francis from "../assets/img/directors/francis-mutua.jpg";
import maurice from "../assets/img/directors/maurice-nyagwoka.jpg";
import paul from "../assets/img/directors/paul-mwetu.jpg";
import liza from "../assets/img/directors/liza-ngimor.webp";
import salim from "../assets/img/directors/salim-mariita.jpg";

// Committee
import fredrick from "../assets/img/committee/fredrick-bulemi.jpg";
import catherine from "../assets/img/committee/catherine-john.webp";
import salimCommittee from "../assets/img/committee/salim-mariita.jpg";

const boardMembers = [
  { name: "James M. Kyulu", role: "Chairman", img: member1 },
  { name: "Daniel M. Muthiani", role: "Vice Chairperson", img: daniel },
  { name: "Millicent A. Suchi", role: "Hon-Secretary", img: millicent },
  { name: "CPA Charles N. Gesimba", role: "Treasurer", img: charles },
  { name: "Francis Kioko Mutua", role: "Member", img: francis },
  { name: "CPA Maurice B. Nyagwoka", role: "Member", img: maurice },
  { name: "Paul M. Mwetu", role: "Member", img: paul },
  { name: "Liza Cheruto Ngimor", role: "Member", img: liza },
  { name: "CPA Salim B. Mariita", role: "Member", img: salim },
];

const committeeMembers = [
  { name: "Fredrick Shamola Bulemi", role: "Chairperson", img: fredrick },
  { name: "CPA Catherine Nthenya John", role: "Secretary", img: catherine },
  { name: "CPA Salim B. Mariita", role: "Member", img: salimCommittee },
];

export default function About() {
  return (
    <>
    
      {/* Hero Section */}
      <section
        className="about-hero text-white d-flex align-items-center"
        data-aos="fade-down"
        style={{
          background: `url(${aboutHero}) center/cover no-repeat`,
          minHeight: "60vh",
          textShadow: "0 3px 8px rgba(0,0,0,0.6)",
        }}
      >
        <div className="container text-center">
          <h1 className="display-4 fw-bold">About Deseret SACCO</h1>
          <p className="lead">
            Empowering members through savings, credit and co-operative values since 2006.
          </p>
        </div>
      </section>

      {/* === About Section === */}
      <section className="about-section py-5">
        <div className="container">
          {/* Who We Are */}
          <div className="row align-items-center mb-5" data-aos="fade-up">
            <div className="col-md-6">
              <h2 className="fw-bold">Who We Are</h2>
              <p>
                Deseret SACCO is a Savings and Credit Co-operative Society registered in 2006 under
                the Co-operative Societies Act of the Laws of Kenya. The Sacco primarily mobilizes
                savings and deposits and extends credit to its members, thereby empowering them
                economically and socially.
              </p>
              <p>
                We are guided by co-operative values, visionary leadership, and a commitment to
                transparency, democracy, and sustainable socio-economic empowerment.
              </p>
              <ul>
                <li>
                  <strong>Office:</strong> Church Administration Office Building, Upper Hill Road,
                  Nairobi
                </li>
              </ul>
            </div>
            <div className="col-md-6 text-center" data-aos="zoom-in">
              <img
                src={aboutImage}
                alt="Deseret SACCO members"
                className="img-fluid rounded shadow"
              />
            </div>
          </div>

          {/* History */}
          <div className="row mb-5" data-aos="fade-up">
            <div className="col">
              <h2 className="fw-bold">Our History</h2>
              <p>
                Since inception, Deseret SACCO has prospered through visionary leaders, dedicated
                staff, committed membership, and supportive economic environments. We have continued
                to grow in diverse membership and inclusive service delivery to individuals,
                corporate institutions, and organized Church groups.
              </p>
              <p>
                Through the years, we have responded to members' savings and credit needs by
                introducing various products. Today, Deseret SACCO is a leading progressive Sacco
                with a growing membership across Kenya and in the diaspora.
              </p>
            </div>
          </div>

          {/* Mission, Vision, Values */}
          <div className="row mb-5" data-aos="fade-up">
            <div className="col-md-4">
              <h3 className="fw-bold">Mission</h3>
              <p>
                To be the leading provider of financial solutions and exceptional customer
                experience to our members.
              </p>
            </div>
            <div className="col-md-4">
              <h3 className="fw-bold">Vision</h3>
              <p>A leading Sacco in sustainable socio-economic empowerment.</p>
            </div>
            <div className="col-md-4">
              <h3 className="fw-bold">Core Values</h3>
              <ul>
                <li>Customer-focused</li>
                <li>Teamwork</li>
                <li>Integrity</li>
              </ul>
            </div>
          </div>

          {/* Objectives */}
          <div className="row mb-5" data-aos="fade-up">
            <div className="col-md-6">
              <h3 className="fw-bold">Our Objectives</h3>
              <ul>
                <li>Receive deposits and advance loans to our members.</li>
                <li>Promote economic and social development through affordable credit.</li>
                <li>
                  Continuously educate members on co-operative and economic development.
                </li>
              </ul>
            </div>
            <div className="col-md-6" data-aos="fade-left">
              <h3 className="fw-bold">Who is a Member in Good Standing?</h3>
              <ul>
                <li>Is current with loan repayments and monthly contributions.</li>
                <li>Has not acted in a way that damages the Society's interests.</li>
                <li>Complies fully with the Society's policies and rules.</li>
              </ul>
            </div>
          </div>

          {/* Co-operative Principles */}
          <div className="row mb-5" data-aos="fade-up">
            <div className="col">
              <h2 className="fw-bold text-center mb-4">Our Co-operative Principles</h2>
              <div className="row text-center">
                <div className="col-md-4 mb-4" data-aos="flip-left">
                  <i className="bi bi-person-check text-primary fs-2"></i>
                  <h5 className="mt-2">Voluntary & Open Membership</h5>
                </div>
                <div className="col-md-4 mb-4" data-aos="flip-left" data-aos-delay="100">
                  <i className="bi bi-people text-primary fs-2"></i>
                  <h5 className="mt-2">Democratic Member Control</h5>
                </div>
                <div className="col-md-4 mb-4" data-aos="flip-left" data-aos-delay="200">
                  <i className="bi bi-shield-lock text-primary fs-2"></i>
                  <h5 className="mt-2">Autonomy & Independence</h5>
                </div>
                <div className="col-md-4 mb-4" data-aos="flip-left" data-aos-delay="300">
                  <i className="bi bi-cash-coin text-primary fs-2"></i>
                  <h5 className="mt-2">Economic Participation</h5>
                </div>
                <div className="col-md-4 mb-4" data-aos="flip-left" data-aos-delay="400">
                  <i className="bi bi-journal-code text-primary fs-2"></i>
                  <h5 className="mt-2">Education & Training</h5>
                </div>
                <div className="col-md-4 mb-4" data-aos="flip-left" data-aos-delay="500">
                  <i className="bi bi-handshake text-primary fs-2"></i>
                  <h5 className="mt-2">Co-operation & Community Concern</h5>
                </div>
              </div>
            </div>
          </div>

          {/* Board of Directors */}
          <div className="row mb-5" data-aos="fade-up">
            <div className="col">
              <h2 className="fw-bold text-center mb-4">Board of Directors</h2>
              <div className="row text-center justify-content-center">
                {boardMembers.map((member, index) => (
                  <div key={index} className="col-sm-6 col-md-4 col-lg-3 mb-4">
                    <div className="member-card">
                      <img src={member.img} alt={member.name} className="member-img" />
                      <h5 className="mt-3">{member.name}</h5>
                      <p className="text-muted">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Supervisory Committee */}
          <div className="row mb-5" data-aos="fade-up">
            <div className="col">
              <h2 className="fw-bold text-center mb-4">Supervisory Committee</h2>
              <div className="row text-center justify-content-center">
                {committeeMembers.map((member, index) => (
                  <div key={index} className="col-sm-6 col-md-4 mb-4">
                    <div className="member-card">
                      <img src={member.img} alt={member.name} className="member-img" />
                      <h5 className="mt-3">{member.name}</h5>
                      <p className="text-muted">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center" data-aos="zoom-in">
            <a href="/join" className="btn btn-success btn-lg px-5">
              Become a Member
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
