import React from "react";

export default function BenefitCard({ icon, title, description, delay }) {
  return (
    <div className={`col-md-3 mb-4`} data-aos="flip-left" data-aos-delay={delay}>
      <div className="card shadow h-100 border-0">
        <div className="card-body text-center">
          <i className={`bi ${icon} fs-1 text-success`}></i>
          <h5 className="mt-3">{title}</h5>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
}
