import React from "react";
import whyImg from "../../assets/WhyUs.png";

const WhyUs = () => {
  return (
    <section className="bg-[#8DB7B2] py-20">

      <div className="max-w-7xl mx-auto px-6">

        {/* HEADING */}
        <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
          Why choose <span className="text-[#8B2C4A]">CrowdFunding</span>?
        </h2>

        {/* MAIN LAYOUT */}
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* LEFT IMAGE */}
          <div className="flex justify-center md:justify-start">
            <img
              src={whyImg}
              alt="support"
              className="w-80 md:w-96"
            />
          </div>

          {/* RIGHT CARDS */}
          <div className="grid sm:grid-cols-2 gap-6">

            {[
              {
                title: "Dedicated relationship manager",
                desc: "Dedicated relationship manager to address all your fundraising needs."
              },
              {
                title: "Simple setup",
                desc: "Set up your fundraiser effortlessly in just 3 simple steps."
              },
              {
                title: "Smart dashboard",
                desc: "Manage all your fundraiser details with an interactive dashboard."
              },
              {
                title: "Easy fund withdrawal",
                desc: "Submit documents and withdraw funds safely."
              },
              {
                title: "Safety and security",
                desc: "Advanced encryption technology to keep your funds safe."
              },
              {
                title: "24x7 Expert support",
                desc: "Expert support whenever you need."
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition duration-300"
              >
                <h3 className="font-semibold text-gray-800 mb-2 text-sm">
                  {item.title}
                </h3>

                <p className="text-xs text-gray-600">
                  {item.desc}
                </p>
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default WhyUs;