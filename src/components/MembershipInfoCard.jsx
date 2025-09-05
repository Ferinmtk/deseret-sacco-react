import React from "react";

export default function MembershipInfoCard({ title, children, delay }) {
  return (
    <div className="col-md-6" data-aos={delay ? "fade-left" : "fade-right"} data-aos-delay={delay || 0}>
      <h4 className="fw-bold">{title}</h4>
      <ul>{children}</ul>
    </div>
  );
}
