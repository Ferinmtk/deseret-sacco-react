// src/components/Footer.jsx
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Footer() {
  useEffect(() => {
    // Navbar scroll effect
    const navbar = document.querySelector(".custom-navbar");
    const handleScroll = () => {
      if (navbar) {
        navbar.classList.toggle("scrolled", window.scrollY > 50);
      }
    };
    window.addEventListener("scroll", handleScroll);

    // Scroll animations for fade-in and fade-up elements
    const fadeElements = document.querySelectorAll(".fade-in, .fade-up");
    const scrollOptions = { threshold: 0.2, rootMargin: "0px 0px -50px 0px" };
    const scrollObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("appear");
        observer.unobserve(entry.target);
      });
    }, scrollOptions);

    fadeElements.forEach((el) => scrollObserver.observe(el));

    // Initialize AOS
    AOS.init({ duration: 800, offset: 200, once: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <footer className="bg-dark text-white text-center py-3 mt-5">
      <p>&copy; 2025 Deseret SACCO. All rights reserved.</p>
    </footer>
  );
}
