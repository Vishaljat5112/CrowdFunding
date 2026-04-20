import React from "react";
import CommitmentSection from "./sections/CommitmentSection";
import Commit from "./sections/Commit";
import Guideline from "./sections/Guideline";
import Footer from "./Footer";
import Navbar from "./Navbar";

const CodeOfPractice = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
        <Navbar/>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-[#8B2C4A] to-[#6e1f3a] text-white py-20 text-center">

        <div className="max-w-3xl mx-auto px-6">

          {/* ICON */}
          <div className="flex justify-center mb-6">
            <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-2xl">
              🛡️
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold">
            Ethical Giving & Responsible Storytelling
          </h1>

          <p className="mt-4 text-white/90 text-lg leading-relaxed">
            With the vision of making online giving the most trusted way of helping someone in need,
            here’s how we ensure that we do it ethically and responsibly.
          </p>

        </div>
      </section>

      {/* CONTENT SECTION */}
      <div className="max-w-5xl mx-auto px-6 py-16 space-y-12">

        {/* SECTION */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Transparency First
          </h2>
          <p className="text-gray-600">
            All fundraisers must provide accurate and complete information. Misleading or false
            campaigns are strictly prohibited.
          </p>
        </div>

        {/* SECTION */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            No Fraud Policy
          </h2>
          <p className="text-gray-600">
            Any attempt to misuse funds or create fake campaigns will result in immediate removal
            and legal action if necessary.
          </p>
        </div>

        {/* SECTION */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            User Responsibility
          </h2>
          <p className="text-gray-600">
            Fundraisers are responsible for using the funds for the intended purpose and keeping
            donors informed through updates.
          </p>
        </div>

        {/* SECTION */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Platform Rights
          </h2>
          <p className="text-gray-600">
            We reserve the right to review, suspend, or remove any campaign that violates our
            policies or raises suspicion.
          </p>
        </div>

        {/* SECTION */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Safe Transactions
          </h2>
          <p className="text-gray-600">
            All payments are processed through secure payment gateways to ensure safety and
            reliability for donors and fundraisers.
          </p>
        </div>

      </div>
      <CommitmentSection/>
      <Commit/>
      <Guideline/>
      <Footer/>
    </div>
  );
};

export default CodeOfPractice;