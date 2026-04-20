import React from "react";

const Guideline = () => {
  return (
    <section className="bg-gray-100 py-16">

      <div className="max-w-5xl mx-auto px-6 text-center">

        {/* HEADING */}
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">
          Guidelines for Charitable Donations
        </h2>

        <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
          Access comprehensive guidelines that govern advertising for charitable donations,
          ensuring transparency, ethical practices, and donor protection.
        </p>

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">

          {/* ASCI */}
          <a
            href="YOUR_ASCI_PDF_LINK_HERE"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#8B2C4A] text-white px-6 py-3 rounded-lg font-medium 
            flex items-center justify-center gap-2 hover:bg-[#6e1f3a] transition"
          >
            📄 VIEW ASCI GUIDELINES DOCUMENT ↗
          </a>

          {/* NCPCR */}
          <a
            href="YOUR_NCPCR_PDF_LINK_HERE"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#8B2C4A] text-white px-6 py-3 rounded-lg font-medium 
            flex items-center justify-center gap-2 hover:bg-[#6e1f3a] transition"
          >
            📄 VIEW NCPCR GUIDELINES DOCUMENT ↗
          </a>

        </div>

      </div>
    </section>
  );
};

export default Guideline;