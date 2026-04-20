import React, { useState } from "react";

const Faq = () => {
  const [open, setOpen] = useState(0);

  const faqs = [
    {
      q: "How much does CrowdFunding charge?",
      a: "CrowdFunding charges NO platform fees on donations. We have a 0% platform fee and rely on user generosity."
    },
    {
      q: "What are payment gateway charges and why is it charged?",
      a: "Payment gateways charge a small fee for processing transactions securely."
    },
    {
      q: "Is free fundraising applicable for organizations and NGOs?",
      a: "Yes, organizations and NGOs can also raise funds using our platform."
    },
    {
      q: "Does CrowdFunding help in outreach of campaigns?",
      a: "Yes, we provide tools and guidance to help campaigns reach more donors."
    }
  ];

  return (
    <section className="bg-[#F8F4F6] py-16">

      <div className="max-w-4xl mx-auto px-6">

        {/* TITLE */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-8">
          Related FAQs
        </h2>

        {/* FAQ LIST */}
        <div className="space-y-6">

          {faqs.map((item, i) => (
            <div key={i}>

              {/* QUESTION */}
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="text-left w-full text-lg text-gray-800 font-medium hover:text-[#8B2C4A] transition"
              >
                {item.q}
              </button>

              {/* ANSWER */}
              {open === i && (
                <div className="mt-3 text-gray-600 text-sm leading-6">
                  {item.a}
                </div>
              )}

              {/* LINE */}
              <div className="border-b border-gray-200 mt-4"></div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Faq;