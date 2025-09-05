import React, { useState, useRef } from "react";

export default function AccordionItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef(null);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="accordion-item mb-2">
      <button
        className={`accordion-header ${isOpen ? "active" : ""}`}
        onClick={toggleAccordion}
      >
        {question}
      </button>
      <div
        ref={contentRef}
        className="accordion-body"
        style={{ maxHeight: isOpen ? contentRef.current.scrollHeight : 0 }}
      >
        <p>{answer}</p>
      </div>
    </div>
  );
}
