import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AccordionItem from "../components/AccordionItem";

const faqList = [
  {
    question: "How do I become a member of the Sacco?",
    answer: "The Sacco draws its membership from employees of The Church of Jesus Christ of Latter-day Saints, members' spouses, and children above 18 years of existing members. Willing persons working in the Church Institution are only required to have an introductory letter from their employer stating willingness of the employer to offer check-off facility to the employee. The entrance form will need to be completed and signed by the applicant before submitting it to the Sacco.",
  },
  {
    question: "Is there a Registration Fee?",
    answer: "Yes, a one-time registration fee is required when joining the Sacco. Please check with the office for the current rate.",
  },
  {
    question: "Do I get a return on my Savings in the Sacco?",
    answer: "Yes, members earn dividends and interest rebates on their savings and deposits, distributed annually depending on the Sacco’s performance.",
  },
  {
    question: "When am I eligible for a loan from the Sacco after joining?",
    answer: "Members become eligible for loans after consistently saving and meeting the minimum requirements set out in the Sacco by-laws.",
  },
  {
    question: "What do I need when applying for a loan?",
    answer: "You will need a completed loan application form, proof of deposits, guarantors (if required), and any other documents requested by the Sacco.",
  },
  // Add all other questions similarly
];

export default function FAQ() {
  return (
    <>
      <Header />

      <section className="faq-section py-5">
        <div className="container">
          <h2 className="section-title mb-4">Frequently Asked Questions</h2>
          <div className="accordion">
            {faqList.map((faq, index) => (
              <AccordionItem
                key={index}
                question={faq.question}
                answer={faq.answer}
              />
            ))}
          </div>
        </div>
      </section>


    </>
  );
}
