import React from "react";

export default function ContactCard({ icon, title, text }) {
  return (
    <div className="card shadow-sm h-100 p-4 border-0">
      <i className={`bi ${icon} fs-1 text-success mb-3`}></i>
      <h5 className="fw-bold">{title}</h5>
      <p>{text.split("\n").map((line, idx) => (<span key={idx}>{line}<br /></span>))}</p>
    </div>
  );
}
