import { useState } from "react";
import { CaretDown } from "@phosphor-icons/react";

const faqs = [
  ["Which course is right for me?", "Book a free consultation and we’ll recommend a pathway based on your exam stage, timeline and learning goals."],
  ["How are the live classes conducted?", "Live classes run online in small, interactive groups. Recordings are available for enrolled students."],
  ["Can I access recordings if I miss a class?", "Yes. Course recordings and learning resources stay available through your student portal."],
  ["How do you help with GMC registration?", "Our mentors guide you through documents, timelines, common application issues and career planning."],
  ["Do you provide career support?", "Yes. Career packages include CV review, NHS application strategy and interview preparation."],
  ["Do you offer mock exams?", "Yes. Our PLAB and UKMLA programmes include realistic timed mocks and individual performance feedback."],
];

export function FaqSection() {
  const [active, setActive] = useState(0);
  return (
    <section className="section faq-section">
      <div className="container">
        <span className="eyebrow">Frequently asked questions</span>
        <div className="faq-grid">
          {faqs.map(([question, answer], index) => (
            <button key={question} className={`faq-item ${active === index ? "is-open" : ""}`} onClick={() => setActive(active === index ? -1 : index)}>
              <span>{question}<CaretDown /></span>
              {active === index && <p>{answer}</p>}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
