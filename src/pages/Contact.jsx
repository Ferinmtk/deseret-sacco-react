import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ContactCard from "../components/ContactCard";
import contactHero from "../assets/img/contact-hero.avif"; // ✅ Import hero image

const contactInfo = [
  {
    icon: "bi-geo-alt-fill",
    title: "Our Location",
    text: "Galleria Office & Business Park, Nairobi, Kenya",
  },
  {
    icon: "bi-envelope-fill",
    title: "Email Us",
    text: "DeseretSacco@outlook.com\n deseretsacco@gmail.com",
  },
  {
    icon: "bi-telephone-fill",
    title: "Call Us",
    text: "+254 020 5029300",
  },
];

export default function Contact() {
  return (
    <>
      <Header />

      {/* Contact Hero */}
      <section
        className="contact-hero text-white d-flex align-items-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${contactHero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "70vh",
        }}
      >
        <div className="container text-center">
          <h1 className="display-4 fw-bold">Contact Us</h1>
          <p className="lead">
            We’re here to support your journey in savings, loans, and growth.
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="bg-light py-5 fade-up">
        <div className="container text-center">
          <h4 className="mb-4 fw-bold">Get in Touch</h4>
          <div className="row justify-content-center">
            {contactInfo.map((info, idx) => (
              <div key={idx} className="col-md-4 mb-4">
                <ContactCard icon={info.icon} title={info.title} text={info.text} />
              </div>
            ))}
          </div>
          <p className="mt-3">
            <strong>Office Hours:</strong> Monday – Friday, 8:00am – 5:00pm <br />
            (Closed on weekends & holidays)
          </p>
          <p className="mt-2">
            <strong>Postal Address:</strong> P.O. Box 46162 – 00100 GPO, Nairobi
          </p>
        </div>
      </section>

      {/* Map */}
      <section className="fade-up">
        <div className="container">
          <div className="map-container position-relative mb-5 rounded shadow overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.7582037180745!2d36.7617333!3d-1.3258618!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1a5a6d9bb4d3%3A0x6f0ed36e01937e20!2sGalleria%20Business%20Park!5e0!3m2!1sen!2ske!4v1720123456789"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <a
              href="https://www.google.com/maps/dir//Galleria+Business+Park,+Seminary+Rd,+Nairobi,+Kenya/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-success map-button position-absolute top-50 start-50 translate-middle"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-5 fade-up">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8">
              <h3 className="text-center mb-4 fw-bold">Send Us a Message</h3>
              <form>
                <div className="row mb-3">
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control shadow-sm"
                      placeholder="Full Name"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="email"
                      className="form-control shadow-sm"
                      placeholder="Email Address"
                      required
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control shadow-sm"
                    placeholder="Phone (optional)"
                  />
                </div>
                <div className="mb-3">
                  <textarea
                    className="form-control shadow-sm"
                    rows="5"
                    placeholder="Your Message..."
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-success w-100">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-success text-white text-center py-5 fade-up">
        <div className="container">
          <h2 className="fw-bold mb-3">Become a Member Today</h2>
          <p className="mb-4">
            Join Deseret SACCO Society Limited and secure your financial future
            with trusted savings and loan services.
          </p>
          <a href="/join" className="btn btn-light btn-lg">
            Join Now
          </a>
        </div>
      </section>
    </>
  );
}
