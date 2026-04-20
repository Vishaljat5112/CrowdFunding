import React, { useState } from "react";
import contactImg from "../assets/contactus.png"; 
import Navbar from "./Navbar";
import Footer from "./Footer";


const ContactUs = () => {
  const [active, setActive] = useState("india");

  return (
    <div className="bg-gray-100 min-h-screen">
            <Navbar/>
      {/* HERO */}
      <section className="bg-[#8B2C4A] text-white py-16">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-10">

          {/* LEFT */}
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold mb-4">
              Contact us
            </h1>

            <p className="text-lg text-white/90">
              We are here to help you and answer any questions you may have.
              <br />
              Here is how to reach us!
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center md:justify-end">
            <img
              src={contactImg}
              alt="contact"
              className="w-80"
            />
          </div>

        </div>
      </section>

      {/* TABS */}
      <div className="max-w-5xl mx-auto px-6 py-10">

        <div className="flex justify-center gap-10 text-lg font-medium mb-8">

          {["india", "us", "singapore"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`uppercase ${
                active === tab
                  ? "text-[#8B2C4A] border-b-2 border-[#8B2C4A]"
                  : "text-gray-500"
              } pb-2`}
            >
              {tab}
            </button>
          ))}

        </div>

        {/* CONTENT */}
        <div className="text-gray-700 text-center max-w-2xl mx-auto space-y-4">

          {active === "india" && (
            <>
              <p>
                CrowdFunding India Pvt. Ltd. JP Nagar, Bangalore, Karnataka, India
              </p>

              <p>
                📧 Email:{" "}
                <a href="mailto:support@crowdfunding.com" className="text-blue-600">
                  support@crowdfunding.com
                </a>
              </p>

              <p>📞 +91 9876543210</p>
            </>
          )}

          {active === "us" && (
            <p>US Office: New York, USA</p>
          )}

          {active === "singapore" && (
            <p>Singapore Office: Downtown Core, Singapore</p>
          )}

        </div>

      </div>

      {/* SOCIAL SECTION */}
      <section className="bg-gradient-to-r from-[#2e8b7f] to-[#7fc8a9] text-white py-14">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-2xl font-semibold mb-3">
            Join the conversation
          </h2>

          <p className="mb-6">
            Join us on Facebook, Twitter, Instagram and YouTube as we share uplifting stories of successful fundraisers!
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex justify-center gap-6 text-xl">

            <a href="#" className="hover:scale-110 transition">🌐</a>
            <a href="#" className="hover:scale-110 transition">🐦</a>
            <a href="#" className="hover:scale-110 transition">📸</a>
            <a href="#" className="hover:scale-110 transition">▶️</a>

          </div>

        </div>
      </section>
            <Footer/>
    </div>
  );
};

export default ContactUs;