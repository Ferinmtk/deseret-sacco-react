import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BenefitCard from "../components/BenefitCard";
import MembershipInfoCard from "../components/MembershipInfoCard";

// Import the hero image
import joinHero from "../assets/img/join-hero.jpg";

export default function Join() {
  return (
    <>
      <Header />

      {/* HERO SECTION */}
      <section
        className="join-hero d-flex align-items-center text-white text-center"
        data-aos="fade-down"
        style={{
          backgroundImage: `url(${joinHero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "70vh",
        }}
      >
        <div className="container">
          <h1 className="display-4 fw-bold">Join Deseret Sacco</h1>
          <p className="lead">Become part of a trusted LDS financial family in Kenya.</p>
        </div>
      </section>

      {/* WHY JOIN */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="fw-bold mb-4">Why Join?</h2>
          <div className="row">
            <div className="col-md-4" data-aos="zoom-in">
              <h5>Faith-Aligned Finance</h5>
              <p>We operate by gospel principles of stewardship and service.</p>
            </div>
            <div className="col-md-4" data-aos="zoom-in" data-aos-delay="100">
              <h5>Affordable Loans</h5>
              <p>Access fair and flexible credit solutions for real needs.</p>
            </div>
            <div className="col-md-4" data-aos="zoom-in" data-aos-delay="200">
              <h5>Uplift Together</h5>
              <p>We grow as a united Church workforce and member community.</p>
            </div>
          </div>
        </div>
      </section>

      {/* MEMBERSHIP INFO */}
      <section className="py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-4">Membership</h2>
          <p className="text-center">
            Deseret Sacco draws its membership from employees of the Church of Jesus Christ of Latter-day Saints in Kenya, members of the Church, their spouses and children, Corporate Institutions, and Groups/Chamas.
          </p>

          <div className="row mt-4">
            <MembershipInfoCard title="How to Join">
              <li>Introduction letter from the institution (employer)</li>
              <li>Duly signed application form</li>
              <li>Registration fee: <strong>Kshs. 1,000</strong> (one-time, non-refundable)</li>
              <li>Share Capital: <strong>Kshs. 6,500</strong> (non-refundable, earns dividends, transferable upon withdrawal)</li>
              <li>Minimum monthly deposit contribution: <strong>Kshs. 1,000</strong></li>
            </MembershipInfoCard>

            <MembershipInfoCard title="Corporate Membership" delay={0}>
              <li>Registration fee: <strong>Kshs. 5,000</strong> (non-refundable)</li>
              <li>Share capital: <strong>Kshs. 30,000</strong> (non-refundable but transferable)</li>
              <li>Introduction letter or minutes with resolution to open account</li>
              <li>Recommendation letter from Bishop/congregation head (where applicable)</li>
              <li>Duly filled form with authorized signatories’ details</li>
            </MembershipInfoCard>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="fw-bold text-center mb-4">Benefits of Joining</h2>
          <div className="row text-center">
            <BenefitCard icon="bi-cash-coin" title="Quick Loan Processing" description="Fast and reliable loan approval and disbursement process." delay={0} />
            <BenefitCard icon="bi-graph-up" title="Affordable Interest Rates" description="Competitive rates that work in favor of our members." delay={100} />
            <BenefitCard icon="bi-hourglass-split" title="Flexible Repayment" description="Enjoy a repayment period of up to 6 years." delay={200} />
            <BenefitCard icon="bi-piggy-bank" title="Savings Growth" description="Minimum 6 months savings period to build your capital." delay={300} />
          </div>
        </div>
      </section>

      {/* SECURITIES */}
      <section className="py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-4">Securities/Collateral for Institution Loans</h2>
          <div className="row justify-content-center">
            <div className="col-md-8">
              <ul>
                <li>Institution savings in Sacco</li>
                <li>Share certificates at Nairobi Stock Exchange or Government Bonds</li>
                <li>Vehicle logbooks</li>
                <li>Land Title deeds</li>
                <li>Fixed deposits guaranteed by the Institution</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-5 bg-success text-white" data-aos="zoom-in">
        <div className="container">
          <h2 className="fw-bold mb-3">Ready to Become a Member?</h2>
          <a href="/contact" className="btn btn-light btn-lg px-5">Apply Today</a>
        </div>
      </section>


    </>
  );
}
