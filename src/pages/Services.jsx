// src/pages/Services.jsx
import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

// Import hero image
import servicesHero from "../assets/img/service-hero.avif"; // adjust path if needed

const servicesData = [
  {
    id: "membership",
    title: "Membership",
    icon: "bi-people-fill text-primary",
    description: "Join as an individual or corporate member to access Sacco benefits.",
    btnClass: "btn-outline-primary",
    modalTarget: "membershipModal",
  },
  {
    id: "savings",
    title: "Savings",
    icon: "bi-piggy-bank-fill text-success",
    description: "Normal, Holiday, Group, and Family savings accounts.",
    btnClass: "btn-outline-success",
    modalTarget: "savingsModal",
  },
  {
    id: "loans",
    title: "Loans & Advances",
    icon: "bi-cash-coin text-warning",
    description: "Emergency, Development, School Fees, Vacation, Salary Advance, and more.",
    btnClass: "btn-outline-warning",
    modalTarget: "loansModal",
  },
  {
    id: "resources",
    title: "Resources",
    icon: "bi-folder-fill text-danger",
    description: "Forms, downloads, circulars, news, and more.",
    btnClass: "btn-outline-danger",
    link: "/resources",
  },
  {
    id: "faqs",
    title: "FAQs",
    icon: "bi-question-circle-fill text-secondary",
    description: "Common questions about membership, loans, and savings.",
    btnClass: "btn-outline-secondary",
    link: "/faqs",
  },
];

function ServiceCard({ service }) {
  const cardContent = (
    <div className="card service-card h-100 shadow-sm border-0">
      <div className="card-body py-5">
        <i className={`bi ${service.icon} mb-4`} style={{ fontSize: "4rem" }}></i>
        <h4 className="fw-bold">{service.title}</h4>
        <p>{service.description}</p>
        <span className={`btn ${service.btnClass} mt-3`}>
          {service.link ? "Explore" : "Learn More"}
        </span>
      </div>
    </div>
  );

  return service.link ? (
    <a href={service.link} className="text-decoration-none">
      {cardContent}
    </a>
  ) : (
    <div data-bs-toggle="modal" data-bs-target={`#${service.modalTarget}`}>
      {cardContent}
    </div>
  );
}

export default function Services() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section
        className="services-hero d-flex align-items-center text-white text-center"
        style={{
          backgroundImage: `url(${servicesHero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "70vh",
        }}
      >
        <div className="container">
          <h1 className="display-4 fw-bold">Our Products & Services</h1>
          <p className="lead">
            Explore our membership options, savings plans, and loan products designed for you.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row text-center g-4">
            {servicesData.map((service, index) => (
              <div
                key={index}
                className="col-md-6 col-lg-4"
                data-aos="fade-up"
                data-aos-delay={100 * (index + 1)}
              >
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modals */}
      <div className="modal fade" id="membershipModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Membership Options</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <h6>Individual Membership</h6>
              <ul>
                <li>Registration fee: Kshs. 1,000</li>
                <li>Share Capital: Kshs. 6,500 (non-refundable, earns dividends)</li>
                <li>Monthly deposits: Minimum Kshs. 1,000</li>
              </ul>
              <h6>Corporate Membership</h6>
              <ul>
                <li>Registration fee: Kshs. 5,000</li>
                <li>Share Capital: Kshs. 30,000</li>
                <li>Introductory letter/minutes & recommendation required</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="modal fade" id="savingsModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Savings Accounts</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <ul>
                <li><strong>Normal Savings</strong>: Standard monthly deposits.</li>
                <li><strong>Holiday Savings</strong>: Targeted for festive season needs.</li>
                <li><strong>Group Savings</strong>: For Chamas and community groups.</li>
                <li><strong>Family Savings</strong>: Designed for family goals.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="modal fade" id="loansModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Loan Products</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <ul>
                <li>Normal Loans</li>
                <li>Emergency Loans</li>
                <li>Development Loans</li>
                <li>Top Up Loans</li>
                <li>School Fees Loans</li>
                <li>Vacation Loans</li>
                <li>Salary Advance Loan</li>
              </ul>
              <p>Affordable interest rates with flexible repayment periods up to 6 years.</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
