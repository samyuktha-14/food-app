import { useState } from "react";
import "./Help.css";

function Help() {
  const [open, setOpen] = useState(null);

  const faqData = [
    {
      id: 1,
      question: "I want to partner my restaurant with Food",
      answer: "Register your restaurant through our partner onboarding portal.",
    },
    {
      id: 2,
      question: "What are the mandatory documents needed to list my restaurant on Food?",
      answer: "FSSAI License, GST Certificate, PAN Card and Bank Details are required.",
    },
    {
      id: 3,
      question: "I want to opt-out from Google reserve",
      answer: "Contact support and submit an opt-out request.",
    },
    {
      id: 4,
      question: "After I submit all documents, how long will it take for my restaurant to go live on Food?",
      answer: "Document verification takes 2-3 business days. Once approved, your restaurant will be live within 24-48 hours.",
    },
    {
      id: 5,
      question: "What is this one time Onboarding fees? Do I have to pay for it while registering?",
      answer: "The one-time onboarding fee covers account setup and integration. Payment is due after document approval.",
    },
  ];

  return (
    <div className="help-page">
      <div className="help-header">
        <h1>Help & Support</h1>
        <p>Let's take a step ahead and help you better.</p>
      </div>

      <div className="help-container">
        <h2>Partner Onboarding</h2>

        {faqData.map((item) => (
          <div key={item.id} className="faq-item">
            <div
              className="question"
              onClick={() => setOpen(open === item.id ? null : item.id)}
            >
              <span>{item.question}</span>
              <span>{open === item.id ? "⌃" : "⌄"}</span>
            </div>

            {open === item.id && (
              <div className="answer">{item.answer}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Help;